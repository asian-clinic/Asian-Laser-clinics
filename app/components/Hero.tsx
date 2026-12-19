import HeroVideo from "./HeroVideo";
import { WhatsAppEnquiry } from "./WhatsApp";
import BookButton from "./BookButton";

type HeroProps = {
  videoSrc?: string;
  posterSrc?: string;
  captionsSrc?: string;
  availabilityNote?: string;
};

const proof = [
  { value: "13+", label: "years" },
  { value: "4000+", label: "cases" },
  { value: "4.9★", label: "Google · 1000+ reviews" },
  { value: "Turkey", label: "trained team" },
];

const included = [
  "Approximately 30 minutes",
  "In-person consultation in Chennai",
  "Hair loss and donor area assessment",
  "Consultation complimentary",
];

export default function Hero({
  videoSrc,
  posterSrc,
  captionsSrc,
  availabilityNote,
}: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-black bg-[radial-gradient(ellipse_at_top_right,rgba(250,204,21,0.09),transparent_55%)] px-4 py-8 text-zinc-50 sm:px-6 sm:py-10 lg:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl text-center">
          <p
            lang="ta-Latn"
            className="text-balance text-xl font-semibold text-yellow-400 min-[360px]:text-2xl sm:text-3xl lg:text-4xl"
          >
            Unga hair-ku enna result possible?
          </p>

          <h1
            id="hero-heading"
            className="mt-2 text-balance text-[1.625rem] font-semibold leading-[1.2] tracking-tight min-[360px]:text-[1.75rem] min-[400px]:text-3xl sm:text-5xl lg:text-6xl"
          >
            Thinking about a hair transplant?
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-pretty text-[15px] leading-6 text-zinc-300 sm:mt-5 sm:text-lg sm:leading-7">
            Find out what may be possible for your hair. Discuss your hair loss,
            donor area and treatment options with Dr. Sheik Arifa before you
            decide.
          </p>

          <BookButton className="mt-5 w-full max-w-sm sm:mt-6 sm:w-auto" />

          <ul
            aria-label="Credentials"
            className="mx-auto mt-5 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:mt-6 sm:grid-cols-4"
          >
            {proof.map((item) => (
              <li
                key={item.value}
                className="bg-zinc-950 px-2 py-2.5 text-center sm:px-3 sm:py-3"
              >
                <span className="block text-base font-bold leading-tight text-yellow-400 sm:text-lg">
                  {item.value}
                </span>
                <span className="mt-0.5 block text-[11px] leading-tight text-zinc-300 sm:text-sm">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 grid items-center justify-items-center gap-5 sm:mt-8 lg:mt-12 lg:grid-cols-2 lg:gap-12">
          <div className="w-full max-w-[280px] min-[400px]:max-w-[300px] sm:max-w-[340px] lg:justify-self-end">
            <HeroVideo
              videoSrc={videoSrc}
              posterSrc={posterSrc}
              captionsSrc={captionsSrc}
            />
            <p className="mt-2 text-center text-xs text-zinc-400 sm:text-sm">
              Dr. Sheik Arifa explains the consultation · English subtitles
            </p>
          </div>

          <section
            id="consultation-card"
            aria-labelledby="fee-heading"
            className="w-full min-w-0 max-w-md scroll-mt-20 rounded-3xl bg-[linear-gradient(135deg,#facc15_0%,#73571c_30%,#27272a_60%,#eab308_100%)] p-px shadow-[0_20px_60px_-30px_rgba(250,204,21,0.45)] lg:justify-self-start"
          >
            <div className="rounded-[calc(1.5rem-1px)] bg-zinc-950 p-4 min-[380px]:p-5 sm:p-8">
              <h2
                id="fee-heading"
                className="text-lg font-semibold min-[380px]:text-xl sm:text-2xl"
              >
                Consultation with Dr. Sheik Arifa
              </h2>

              <ul className="mt-3 space-y-2 text-sm text-zinc-200 sm:text-base">
                {included.map((text) => (
                  <li key={text} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-yellow-400/15 text-xs font-bold text-yellow-400"
                    >
                      ✓
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 border-t border-white/10 pt-3.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium sm:text-base">
                    Registration fee
                  </span>
                  <span className="text-3xl font-bold tabular-nums text-yellow-400 sm:text-4xl">
                    ₹299
                  </span>
                </div>
                <p className="mt-2 text-sm text-zinc-300">
                  ₹299 will be adjusted against treatment if you proceed.
                </p>
                <p className="mt-3 rounded-xl bg-white/[0.04] px-3 py-2.5 text-sm leading-snug text-zinc-300">
                  Your recommended plan, cost and included care are explained
                  during the consultation.
                </p>
              </div>

              <BookButton className="mt-4 w-full" />

              <WhatsAppEnquiry className="mt-3" />

              {availabilityNote && (
                <p className="mt-3.5 flex items-center justify-center gap-2 text-center text-xs text-zinc-300 sm:text-sm">
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 rounded-full bg-yellow-400 motion-safe:animate-pulse"
                  />
                  <span className="text-balance">{availabilityNote}</span>
                </p>
              )}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
