"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BOOK_CTA, OPEN_BRANCHES } from "../lib/clinic";
import { WhatsAppEnquiry } from "./WhatsApp";

type FinalInvitationProps = {
  availabilityNote?: string;
  endpoint?: string;
  visitHours?: { start: number; end: number };
  daysAhead?: number;
  closedDays?: number[];
};

const CONCERNS = [
  "Hairline",
  "Crown",
  "Overall density",
  "Previous transplant",
  "Not sure yet",
] as const;

const STEPS = [
  { key: "concern", title: "What is your main hair concern?" },
  { key: "branch", title: "Which branch would you like to visit?" },
  { key: "date", title: "Which day suits you?" },
  { key: "time", title: "What time suits you?" },
  { key: "details", title: "Where can we reach you?" },
] as const;

type Errors = Partial<Record<"name" | "phone" | "consent" | "form", string>>;

type Slot = { value: string; label: string };
type SlotGroup = { title: string; slots: Slot[] };

function hourLabel(h: number) {
  const suffix = h >= 12 && h < 24 ? "PM" : "AM";
  const twelve = h % 12 === 0 ? 12 : h % 12;
  return `${twelve} ${suffix}`;
}

function buildSlotGroups(start: number, end: number): SlotGroup[] {
  const groups: SlotGroup[] = [
    { title: "Morning", slots: [] },
    { title: "Afternoon", slots: [] },
    { title: "Evening", slots: [] },
  ];
  for (let h = start; h < end; h++) {
    const slot = {
      value: hourLabel(h),
      label: `${hourLabel(h)} to ${hourLabel(h + 1)}`,
    };
    if (h < 12) groups[0].slots.push(slot);
    else if (h < 17) groups[1].slots.push(slot);
    else groups[2].slots.push(slot);
  }
  return groups.filter((g) => g.slots.length > 0);
}

type DayOption = { value: string; label: string; sub: string };

function buildDays(count: number, closed: number[]): DayOption[] {
  const days: DayOption[] = [];
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    if (closed.includes(d.getDay())) continue;
    const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    days.push({
      value,
      label: d.toLocaleDateString("en-IN", { weekday: "short" }),
      sub: d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
    });
  }
  return days;
}

function normalisePhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400";

const inputBase = `block min-h-14 w-full rounded-xl border bg-black/60 px-4 text-base text-white placeholder:text-zinc-500 motion-safe:transition-colors ${focusRing}`;

const chip =
  "flex min-h-12 w-full cursor-pointer select-none flex-col items-center justify-center rounded-2xl border border-white/15 px-3 py-2 text-center text-sm font-medium text-zinc-300 hover:border-yellow-400/60 hover:text-white active:bg-white/10 peer-checked:border-yellow-400 peer-checked:bg-yellow-400 peer-checked:text-black peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-yellow-400 motion-safe:transition-colors";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-sm leading-snug text-red-400">
      {message}
    </p>
  );
}

function Choice({
  name,
  value,
  checked,
  onPick,
  children,
}: {
  name: string;
  value: string;
  checked: boolean;
  onPick: () => void;
  children: React.ReactNode;
}) {
  return (
    <label className="relative">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onPick}
        onClick={() => checked && onPick()}
        className="peer sr-only"
      />
      <span className={chip}>{children}</span>
    </label>
  );
}

export default function FinalInvitation({
  availabilityNote,
  endpoint = "/api/consultation",
  visitHours = { start: 10, end: 19 },
  daysAhead = 10,
  closedDays = [],
}: FinalInvitationProps) {
  const [step, setStep] = useState(0);
  const [concern, setConcern] = useState("");
  const [branch, setBranch] = useState("");
  const [date, setDate] = useState<DayOption | null>(null);
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const movedByUser = useRef(false);

  const slotGroups = useMemo(
    () => buildSlotGroups(visitHours.start, visitHours.end),
    [visitHours.start, visitHours.end],
  );
  const timeLabel =
    slotGroups.flatMap((g) => g.slots).find((s) => s.value === time)?.label ??
    time;

  const days =
    STEPS[step].key === "date" ? buildDays(daysAhead, closedDays) : [];

  useEffect(() => {
    if (movedByUser.current) headingRef.current?.focus();
  }, [step]);

  function goTo(next: number) {
    movedByUser.current = true;
    setErrors({});
    setStep(next);
  }

  const answers = [
    { label: "Concern", value: concern, step: 0 },
    { label: "Branch", value: branch, step: 1 },
    { label: "Day", value: date ? `${date.label}, ${date.sub}` : "", step: 2 },
    { label: "Time", value: timeLabel, step: 3 },
  ].filter((a) => a.value && a.step < step);

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (STEPS[step].key !== "details" || status === "sending") return;

    const e: Errors = {};
    if (name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(normalisePhone(phone)))
      e.phone = "Enter a 10-digit mobile number, for example 98765 43210.";
    if (!consent) e.consent = "Please tick this so we can contact you.";
    setErrors(e);
    if (Object.keys(e).length > 0) {
      const first = (["name", "phone", "consent"] as const).find((k) => e[k]);
      document.getElementById(`fi-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const form = new FormData(ev.currentTarget);
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: normalisePhone(phone),
          concern,
          branch,
          preferredDate: date?.value,
          preferredTime: timeLabel,
          consent: true,
          website: form.get("website"),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("done");
      requestAnimationFrame(() => successRef.current?.focus());
    } catch {
      setStatus("idle");
      setErrors({
        form: "We could not send your request. Please try again, or message us on WhatsApp.",
      });
    }
  }

  const facts = [
    { label: "Consultation", value: "Complimentary, with Dr. Sheik Arifa" },
    {
      label: "Registration fee",
      value: "₹299, adjusted against treatment if you proceed",
    },
    { label: "Duration", value: "Approximately 30 minutes" },
    { label: "Where", value: "In person, at your chosen Chennai branch" },
  ];

  const current = STEPS[step];

  return (
    <section
      id="consultation"
      aria-labelledby="final-heading"
      className="scroll-mt-4 overflow-x-clip border-t border-white/10 bg-black px-4 py-12 text-white sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl bg-[linear-gradient(120deg,#facc15_0%,#73571c_22%,#27272a_45%,#52525b_65%,#eab308_100%)] p-px sm:rounded-[2rem]">
          <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-zinc-950 px-4 py-10 min-[360px]:px-5 sm:rounded-[calc(2rem-1px)] sm:px-10 sm:py-16 lg:px-16">
            <div className="relative mx-auto max-w-2xl text-center">
              <h2
                id="final-heading"
                className="text-balance text-[1.875rem] font-semibold leading-[1.12] tracking-tight min-[360px]:text-4xl sm:text-5xl lg:text-6xl"
              >
                Book your{" "}
                <span className="text-yellow-400">₹299 consultation</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[0.9375rem] leading-[1.7] text-zinc-300 sm:mt-5 sm:text-lg sm:leading-7">
                Five quick questions. Our team will contact you to confirm your
                appointment.
              </p>
            </div>

            <div className="relative mx-auto mt-8 max-w-xl sm:mt-10">
              {status === "done" ? (
                <div
                  role="status"
                  className="rounded-2xl border border-yellow-400/40 bg-yellow-400/[0.06] p-6 text-center sm:p-8"
                >
                  <span className="mx-auto grid size-14 place-items-center rounded-full bg-yellow-400 text-black">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      className="size-7"
                      fill="currentColor"
                    >
                      <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" />
                    </svg>
                  </span>
                  <h3
                    ref={successRef}
                    tabIndex={-1}
                    className="mt-5 text-2xl font-semibold outline-none"
                  >
                    Request received
                  </h3>
                  <p className="mt-2 text-base leading-7 text-zinc-300">
                    Our team will contact you to confirm your appointment at{" "}
                    {branch} on{" "}
                    {date ? `${date.label}, ${date.sub}` : "your chosen day"},{" "}
                    {timeLabel}.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={onSubmit}
                  noValidate
                  aria-busy={status === "sending"}
                >
                  <div className="hidden" aria-hidden="true">
                    <label>
                      Website
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </label>
                  </div>

                  <div className="flex items-center justify-between gap-3 text-sm text-zinc-400">
                    <span aria-live="polite">
                      Step {step + 1} of {STEPS.length}
                    </span>
                    {step > 0 && (
                      <button
                        type="button"
                        onClick={() => goTo(step - 1)}
                        className={`inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-full px-3 font-medium text-zinc-200 hover:text-yellow-300 ${focusRing}`}
                      >
                        <span aria-hidden="true">←</span> Back
                      </button>
                    )}
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"
                  >
                    <div
                      className="h-full rounded-full bg-yellow-400 motion-safe:transition-[width] motion-safe:duration-300"
                      style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                    />
                  </div>

                  {answers.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {answers.map((a) => (
                        <li key={a.label}>
                          <button
                            type="button"
                            onClick={() => goTo(a.step)}
                            aria-label={`Change ${a.label.toLowerCase()}: ${a.value}`}
                            className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 text-xs text-zinc-300 hover:border-yellow-400/60 ${focusRing}`}
                          >
                            <span className="text-zinc-500">{a.label}:</span>
                            <span className="font-medium text-white">
                              {a.value}
                            </span>
                            <span
                              aria-hidden="true"
                              className="text-yellow-400"
                            >
                              ✎
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}

                  <fieldset className="mt-6">
                    <legend className="w-full">
                      <h3
                        ref={headingRef}
                        tabIndex={-1}
                        className="text-xl font-semibold outline-none sm:text-2xl"
                      >
                        {current.title}
                      </h3>
                    </legend>

                    <div className="mt-4">
                      {current.key === "concern" && (
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                          {CONCERNS.map((c) => (
                            <Choice
                              key={c}
                              name="concern"
                              value={c}
                              checked={concern === c}
                              onPick={() => {
                                setConcern(c);
                                goTo(1);
                              }}
                            >
                              {c}
                            </Choice>
                          ))}
                        </div>
                      )}

                      {current.key === "branch" && (
                        <div className="grid gap-2 sm:grid-cols-2">
                          {OPEN_BRANCHES.map((b) => (
                            <Choice
                              key={b.name}
                              name="branch"
                              value={b.name}
                              checked={branch === b.name}
                              onPick={() => {
                                setBranch(b.name);
                                goTo(2);
                              }}
                            >
                              <span className="text-base">{b.name}</span>
                            </Choice>
                          ))}
                        </div>
                      )}

                      {current.key === "date" && (
                        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                          {days.map((d) => (
                            <Choice
                              key={d.value}
                              name="date"
                              value={d.value}
                              checked={date?.value === d.value}
                              onPick={() => {
                                setDate(d);
                                goTo(3);
                              }}
                            >
                              <span className="text-xs opacity-80">
                                {d.label}
                              </span>
                              <span className="text-base font-semibold">
                                {d.sub}
                              </span>
                            </Choice>
                          ))}
                        </div>
                      )}

                      {current.key === "time" && (
                        <div className="grid gap-4">
                          {slotGroups.map((group) => (
                            <div
                              key={group.title}
                              role="group"
                              aria-label={group.title}
                            >
                              <p className="mb-2 text-xs font-medium text-zinc-400">
                                {group.title}
                              </p>
                              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                                {group.slots.map((slot) => (
                                  <Choice
                                    key={slot.value}
                                    name="time"
                                    value={slot.value}
                                    checked={time === slot.value}
                                    onPick={() => {
                                      setTime(slot.value);
                                      goTo(4);
                                    }}
                                  >
                                    <span aria-label={slot.label}>
                                      {slot.value}
                                    </span>
                                  </Choice>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {current.key === "details" && (
                        <div className="grid gap-5">
                          <div>
                            <label
                              htmlFor="fi-name"
                              className="mb-2 block text-sm font-medium"
                            >
                              Your name
                            </label>
                            <input
                              id="fi-name"
                              name="name"
                              type="text"
                              autoComplete="name"
                              enterKeyHint="next"
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              aria-invalid={!!errors.name}
                              aria-describedby={
                                errors.name ? "fi-name-err" : undefined
                              }
                              className={`${inputBase} ${errors.name ? "border-red-400" : "border-white/15"}`}
                              placeholder="Full name"
                            />
                            <FieldError
                              id="fi-name-err"
                              message={errors.name}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="fi-phone"
                              className="mb-2 block text-sm font-medium"
                            >
                              Mobile number
                            </label>
                            <div className="flex">
                              <span
                                aria-hidden="true"
                                className={`inline-flex min-h-14 items-center rounded-l-xl border border-r-0 bg-white/[0.04] px-3.5 text-base text-zinc-300 ${errors.phone ? "border-red-400" : "border-white/15"}`}
                              >
                                +91
                              </span>
                              <input
                                id="fi-phone"
                                name="phone"
                                type="tel"
                                inputMode="numeric"
                                autoComplete="tel-national"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                aria-invalid={!!errors.phone}
                                aria-describedby={
                                  errors.phone ? "fi-phone-err" : undefined
                                }
                                className={`${inputBase} min-w-0 rounded-l-none ${errors.phone ? "border-red-400" : "border-white/15"}`}
                                placeholder="98765 43210"
                              />
                            </div>
                            <FieldError
                              id="fi-phone-err"
                              message={errors.phone}
                            />
                          </div>

                          <div>
                            <label className="flex min-h-12 cursor-pointer items-start gap-3 text-sm leading-6 text-zinc-300">
                              <input
                                id="fi-consent"
                                type="checkbox"
                                checked={consent}
                                onChange={(e) => setConsent(e.target.checked)}
                                aria-invalid={!!errors.consent}
                                aria-describedby={
                                  errors.consent ? "fi-consent-err" : undefined
                                }
                                className="mt-0.5 size-6 shrink-0 accent-yellow-400"
                              />
                              <span>
                                I agree that the Asian Laser Clinics team may
                                call or message me on this number about my
                                consultation.
                              </span>
                            </label>
                            <FieldError
                              id="fi-consent-err"
                              message={errors.consent}
                            />
                          </div>

                          {errors.form && (
                            <p
                              role="alert"
                              className="rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-300"
                            >
                              {errors.form}
                            </p>
                          )}

                          <button
                            type="submit"
                            disabled={status === "sending"}
                            className="group inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-yellow-400 px-4 py-3 text-center text-[0.9375rem] font-semibold leading-tight text-black shadow-[0_0_40px_-8px_rgba(250,204,21,0.6)] hover:bg-yellow-300 active:bg-yellow-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400 disabled:cursor-wait disabled:opacity-70 motion-safe:transition-colors min-[360px]:px-6 min-[360px]:text-base"
                          >
                            {status === "sending" ? (
                              "Sending…"
                            ) : (
                              <>
                                <span>{BOOK_CTA}</span>
                                <span
                                  aria-hidden="true"
                                  className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                                >
                                  →
                                </span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </fieldset>

                  <WhatsAppEnquiry className="mt-6" />
                </form>
              )}

              <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 text-sm sm:grid-cols-2">
                {facts.map(({ label, value }) => (
                  <div key={label} className="bg-zinc-950 p-3.5">
                    <dt className="text-xs text-zinc-400">{label}</dt>
                    <dd className="mt-0.5 font-medium leading-snug text-zinc-100">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              {availabilityNote && (
                <p className="mt-4 text-center text-sm leading-6 text-yellow-300">
                  {availabilityNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
