"use client";

import { useId, useState } from "react";
import BookButton from "./BookButton";

export type FaqCategory =
  "Cost" | "Doctor" | "Suitability" | "Treatment" | "Booking";

export type FaqItem = {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
};

type FaqProps = {
  items?: FaqItem[];
};

const CATEGORY_LABELS: Record<FaqCategory, string> = {
  Cost: "Cost",
  Doctor: "Doctor",
  Suitability: "Am I suitable?",
  Treatment: "Treatment decision",
  Booking: "Booking",
};

const DEFAULT_ITEMS: FaqItem[] = [
  {
    id: "fee",
    category: "Cost",
    question: "How much does the consultation cost?",
    answer:
      "The consultation itself is complimentary. There is a registration fee of ₹299 when you book.",
  },
  {
    id: "adjustment",
    category: "Cost",
    question: "What happens to the ₹299 if I go ahead with treatment?",
    answer:
      "The ₹299 registration fee is adjusted against your treatment if you decide to proceed.",
  },
  {
    id: "treatment-cost",
    category: "Cost",
    question: "When will the treatment cost be explained?",
    answer:
      "During your consultation. After examining your hair and donor area, the doctor explains your recommended plan, its cost and the care that is included, before you decide anything.",
  },
  {
    id: "who",
    category: "Doctor",
    question: "Who will I meet at the consultation?",
    answer:
      "You meet Dr. S. I. P. Sheik Arifa in person at the Chennai clinic. She looks at your hair and donor area herself and discusses your options with you directly.",
  },
  {
    id: "no-pressure",
    category: "Doctor",
    question: "Do I have to book a treatment on the day?",
    answer:
      "No. The consultation is for understanding your hair and your options. You can take your plan home and decide in your own time.",
  },
  {
    id: "suitable",
    category: "Suitability",
    question: "How do I know if I am suitable for a hair transplant?",
    answer:
      "It depends on your hair loss pattern, your donor area and what you want to improve. The doctor examines both during your visit and tells you honestly what may be possible and what the limits are.",
  },
  {
    id: "previous",
    category: "Suitability",
    question: "Can I come if I have already had a transplant?",
    answer:
      "Yes. Tell us what you are unhappy with, for example density, hairline or coverage. The doctor reviews your current result and your remaining donor area, then discusses what could help.",
  },
  {
    id: "other-options",
    category: "Treatment",
    question: "What if a transplant is not right for me?",
    answer:
      "Then you will be told. The doctor discusses whether a transplant or another treatment may suit you, so you are not pushed into something that does not fit.",
  },
  {
    id: "results-vary",
    category: "Treatment",
    question: "Will my result look like the patient photos?",
    answer:
      "Not necessarily. Patient examples help you understand what is possible, but results vary with hair type, donor area and aftercare. The doctor explains what coverage may be realistic for you.",
  },
  {
    id: "book",
    category: "Booking",
    question: "How do I book my consultation?",
    answer:
      "Answer the five short questions on this page: your concern, preferred branch, day and time, and your contact details. Our team will contact you to confirm your appointment.",
  },
  {
    id: "reschedule",
    category: "Booking",
    question: "Can I change or reschedule my appointment?",
    answer:
      "Yes. Message us on WhatsApp or call your branch, and the team will help you choose another day or time.",
  },
  {
    id: "duration",
    category: "Booking",
    question: "How long does the consultation take, and what should I bring?",
    answer:
      "Plan for about 30 minutes. If you have photos of your hair from earlier years, or records from a previous treatment, bring them along. They help the doctor see how your hair loss has progressed.",
  },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-8 shrink-0 place-items-center rounded-full border transition-colors ${
        open
          ? "border-yellow-400 bg-yellow-400 text-black"
          : "border-white/15 text-yellow-400 group-hover:border-yellow-400/60"
      }`}
    >
      <svg
        viewBox="0 0 20 20"
        className={`size-4 motion-safe:transition-transform motion-safe:duration-300 ${
          open ? "rotate-180" : ""
        }`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m5 7.5 5 5 5-5" />
      </svg>
    </span>
  );
}

export default function Faq({ items = DEFAULT_ITEMS }: FaqProps) {
  const baseId = useId();
  const [active, setActive] = useState<FaqCategory | "all">("all");
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  if (items.length === 0) return null;

  const categories = Array.from(new Set(items.map((i) => i.category)));
  const visible =
    active === "all" ? items : items.filter((i) => i.category === active);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: { "@type": "Answer", text: i.answer },
    })),
  };

  const pill = (selected: boolean) =>
    `inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 motion-safe:transition-colors ${
      selected
        ? "border-yellow-400 bg-yellow-400 text-black"
        : "border-white/15 text-zinc-300 hover:border-yellow-400/60 hover:text-white"
    }`;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-white/10 bg-black px-4 py-14 text-white sm:px-6 lg:py-20"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <div className="text-center sm:text-left lg:sticky lg:top-24 lg:self-start">
          <h2
            id="faq-heading"
            className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
          >
            Questions before you <span className="text-yellow-400">book?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-prose text-pretty text-base leading-7 text-zinc-300 sm:mx-0">
            Cost, the doctor, whether you are suitable, and what happens after.
            Straight answers, so you know what to expect.
          </p>

          <div className="mt-8 hidden rounded-2xl border border-white/10 bg-zinc-950 p-5 lg:block">
            <p className="font-semibold">Your question is not here?</p>
            <p className="mt-1 text-sm leading-6 text-zinc-400">
              Ask the doctor directly during your consultation. Nothing is off
              limits.
            </p>
            <BookButton className="mt-4" />
          </div>
        </div>

        <div className="min-w-0">
          <div className="-mx-4 sm:mx-0">
            <div
              role="group"
              aria-label="Filter questions by topic"
              className="flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
            >
              <button
                type="button"
                aria-pressed={active === "all"}
                onClick={() => setActive("all")}
                className={pill(active === "all")}
              >
                All
              </button>
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={active === c}
                  onClick={() => {
                    setActive(c);
                    setOpenId(null);
                  }}
                  className={pill(active === c)}
                >
                  {CATEGORY_LABELS[c]}
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-6 grid gap-3">
            {visible.map((item) => {
              const open = openId === item.id;
              const buttonId = `${baseId}-${item.id}-q`;
              const panelId = `${baseId}-${item.id}-a`;

              return (
                <li
                  key={item.id}
                  className={`rounded-2xl border bg-zinc-950 motion-safe:transition-colors ${
                    open ? "border-yellow-400/50" : "border-white/10"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenId(open ? null : item.id)}
                      className="group flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl px-4 py-4 text-left text-base font-semibold leading-snug focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 sm:px-6"
                    >
                      <span className="text-pretty">{item.question}</span>
                      <Chevron open={open} />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 ${
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-5 text-base leading-7 text-zinc-300 sm:px-6">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 rounded-2xl border border-yellow-400/25 bg-yellow-400/[0.06] p-5 lg:hidden">
            <p className="font-semibold">Your question is not here?</p>
            <p className="mt-1 text-sm leading-6 text-zinc-300">
              Ask the doctor directly during your consultation.
            </p>
            <BookButton className="mt-4 w-full sm:w-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
