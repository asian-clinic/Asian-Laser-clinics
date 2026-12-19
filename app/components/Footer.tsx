import type { CSSProperties } from "react";
import { cacheLife } from "next/cache";
import { BRANCHES, OPEN_BRANCHES, whatsappUrl } from "../lib/clinic";
import { WhatsAppIcon } from "./WhatsApp";
import BookButton from "./BookButton";

const formatPhone = (p: string) => `+91 ${p.slice(0, 5)} ${p.slice(5)}`;

function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-5 shrink-0"
      fill="currentColor"
    >
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2Z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-5 shrink-0"
      fill="currentColor"
    >
      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400";

export default function Footer() {
  return (
    <footer
      aria-labelledby="footer-heading"
      className="overflow-x-clip border-t border-yellow-400/30 bg-black px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:pb-[max(2rem,env(safe-area-inset-bottom))] pt-14 text-white sm:px-6 lg:pt-20"
    >
      <style>{`
        @keyframes footer-card-in {
          from { opacity: 0; transform: translateY(28px) scale(0.97); }
          to   { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: no-preference) {
          @supports (animation-timeline: view()) {
            .footer-card {
              animation: footer-card-in linear both;
              animation-timeline: view();
              animation-range: entry calc(var(--i) * 8%) entry calc(55% + var(--i) * 8%);
            }
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center sm:mx-0 sm:text-left">
          <p className="text-2xl font-semibold text-yellow-400">
            Asian Laser{" "}
            <span className="block pl-[0.3em] text-sm font-medium tracking-[0.3em] text-white sm:pl-0">
              CLINICS
            </span>
          </p>

          <h2
            id="footer-heading"
            className="mt-6 text-balance text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Visit us at one of our {OPEN_BRANCHES.length} Chennai clinics
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-pretty text-base leading-7 text-zinc-300 sm:mx-0">
            Call or message the clinic nearest to you. The same number works for
            WhatsApp.
          </p>
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {BRANCHES.map((b, i) => (
            <li
              key={b.name}
              style={{ "--i": i } as CSSProperties}
              className="footer-card"
            >
              <div className="group h-full rounded-[1.125rem] bg-[linear-gradient(135deg,#facc15_0%,#73571c_30%,#27272a_55%,#52525b_75%,#eab308_100%)] bg-[length:220%_220%] bg-left-top p-px shadow-[0_10px_40px_-20px_rgba(250,204,21,0.35)] hover:-translate-y-1.5 hover:bg-right-bottom hover:shadow-[0_24px_60px_-20px_rgba(250,204,21,0.55)] focus-within:-translate-y-1.5 focus-within:bg-right-bottom focus-within:shadow-[0_24px_60px_-20px_rgba(250,204,21,0.55)] motion-safe:transition-all motion-safe:duration-500">
                <div className="relative flex h-full flex-col overflow-hidden rounded-[1.0625rem] bg-zinc-950 p-5 sm:p-6">
                  <div className="relative flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-yellow-400/15 text-yellow-400 ring-1 ring-yellow-400/40 group-hover:bg-yellow-400 group-hover:text-black motion-safe:transition-colors">
                      <PinIcon />
                    </span>
                    <h3 className="text-xl font-semibold">{b.name}</h3>
                  </div>
                  {!b.open ? (
                    <>
                      <p className="relative mt-3 inline-flex w-fit items-center rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-zinc-200">
                        Opening soon
                      </p>
                      <p className="relative mt-3 text-sm leading-6 text-zinc-400">
                        Bookings for this clinic open once it is ready. Until
                        then, please choose another clinic.
                      </p>
                    </>
                  ) : (
                    <>
                      {b.address && (
                        <p className="relative mt-3 text-sm leading-6 text-zinc-300">
                          {b.address}
                        </p>
                      )}
                      <p className="relative mt-3 text-lg font-medium text-yellow-300">
                        {formatPhone(b.phone)}
                      </p>

                      <div className="relative mt-5 grid gap-2.5">
                        <a
                          href={`tel:+91${b.phone}`}
                          aria-label={`Call ${b.name} clinic on ${formatPhone(b.phone)}`}
                          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-yellow-400 px-5 text-sm font-semibold text-black hover:bg-yellow-300 active:bg-yellow-500 motion-safe:transition-colors ${focus}`}
                        >
                          <PhoneIcon />
                          Call now
                        </a>

                        <a
                          href={whatsappUrl(b.phone)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Message ${b.name} clinic on WhatsApp (opens in a new tab)`}
                          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-yellow-400/60 px-5 text-sm font-semibold text-yellow-300 hover:bg-yellow-400/10 active:bg-yellow-400/20 motion-safe:transition-colors ${focus}`}
                        >
                          <WhatsAppIcon />
                          WhatsApp
                        </a>

                        <a
                          href={b.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Get directions to ${b.name} clinic (opens in a new tab)`}
                          className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-5 text-sm font-semibold text-zinc-200 hover:border-yellow-400/60 hover:text-white active:bg-white/10 motion-safe:transition-colors ${focus}`}
                        >
                          <PinIcon />
                          Get directions
                        </a>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <BookButton className="w-full sm:w-auto" />
        </div>

        <div className="mt-12 flex flex-col items-center gap-2 border-t border-white/10 pt-6 text-center text-sm text-zinc-400 sm:flex-row sm:justify-between sm:text-left">
          <p className="text-balance">
            © <CopyrightYear /> Asian Laser Clinics. All rights reserved.
          </p>
          <p className="text-balance">Results vary from person to person.</p>
        </div>
      </div>
    </footer>
  );
}
