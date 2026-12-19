"use client";

import { useCallback, useRef, useState } from "react";

type PatientJourney = {
  id: string;
  title: string;
  concern?: string;
  plan?: string;
  result?: string;
};

const journeys: PatientJourney[] = [
  { id: "qVA_wf26UpE", title: "A patient’s hair restoration journey" },
  { id: "IPuYe-ChuEk", title: "Confidence before and after treatment" },
  { id: "ME50-JTp3Tw", title: "One patient’s hairline experience" },
  { id: "iKbjIowzdMc", title: "New hair and renewed confidence" },
  { id: "h1M8fVlUuQI", title: "The decision to invest in hair restoration" },
];

function thumbnail(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

function scrollBehavior(): ScrollBehavior {
  if (typeof window === "undefined") return "auto";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

export default function PatientJourneys() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const playerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selected = journeys[selectedIndex];
  const total = journeys.length;

  const caseDetails = [
    { label: "Patient’s concern", text: selected.concern },
    { label: "Treatment plan", text: selected.plan },
    { label: "Follow-up result", text: selected.result },
  ].filter((detail) => detail.text);

  const choose = useCallback((index: number) => {
    const next = (index + journeys.length) % journeys.length;
    setSelectedIndex(next);
    setIsPlaying(true);

    requestAnimationFrame(() => {
      const behavior = scrollBehavior();
      playerRef.current?.scrollIntoView({ behavior, block: "nearest" });
      itemRefs.current[next]?.scrollIntoView({
        behavior,
        block: "nearest",
        inline: "center",
      });
    });
  }, []);

  const onListKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      choose(selectedIndex + 1);
      itemRefs.current[(selectedIndex + 1) % total]?.focus();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      choose(selectedIndex - 1);
      itemRefs.current[(selectedIndex - 1 + total) % total]?.focus();
    }
  };

  return (
    <section
      id="patient-journeys"
      aria-labelledby="patient-journeys-heading"
      className="overflow-x-clip border-t border-white/10 bg-zinc-950 px-4 py-12 text-white sm:px-6 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="patient-journeys-heading"
          className="text-balance text-center text-[1.75rem] font-semibold leading-tight tracking-tight min-[360px]:text-3xl sm:text-left sm:text-5xl lg:text-6xl"
        >
          Real patient <span className="text-yellow-400">journeys</span>
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-pretty text-center text-[0.9375rem] leading-7 text-zinc-300 sm:mx-0 sm:text-left sm:text-base lg:text-lg">
          Watch individual experiences of hair restoration. Each patient’s
          circumstances and results can differ.
        </p>

        <div className="mt-6 grid items-start gap-4 sm:mt-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-7">
          <article
            ref={playerRef}
            className="min-w-0 scroll-mt-20 overflow-hidden rounded-2xl border border-yellow-400/25 bg-zinc-900"
          >
            <div className="relative aspect-video w-full bg-black">
              {isPlaying ? (
                <iframe
                  key={selected.id}
                  src={`https://www.youtube-nocookie.com/embed/${selected.id}?autoplay=1&playsinline=1&rel=0`}
                  title={selected.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="absolute inset-0 h-full w-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label={`Play ${selected.title}`}
                  className="group absolute inset-0 grid w-full cursor-pointer place-items-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-yellow-400"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumbnail(selected.id)}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    decoding="async"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/10"
                  />
                  <span
                    aria-hidden="true"
                    className="relative grid size-16 place-items-center rounded-full bg-yellow-400 text-black shadow-xl ring-4 ring-black/30 transition-transform group-active:scale-95 sm:size-20"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="ml-0.5 size-7 sm:size-9"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </button>
              )}
            </div>

            <div className="p-4 sm:p-6">
              <h3 className="text-balance px-4 py-4 text-center text-base font-medium leading-snug sm:px-6 sm:py-5 sm:text-left sm:text-lg lg:text-xl">
                {selected.title}
              </h3>

              {caseDetails.length > 0 && (
                <dl className="mt-3 divide-y divide-white/10">
                  {caseDetails.map(({ label, text }) => (
                    <div key={label} className="py-3">
                      <dt className="text-sm font-medium text-yellow-300">
                        {label}
                      </dt>
                      <dd className="mt-1 text-[0.9375rem] leading-7 text-zinc-300">
                        {text}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => choose(selectedIndex - 1)}
                  aria-label="Previous journey"
                  className="grid size-12 shrink-0 place-items-center rounded-full border border-white/15 text-lg transition-colors hover:border-yellow-400/60 active:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
                >
                  <span aria-hidden="true">←</span>
                </button>

                <p className="text-sm text-zinc-400" aria-live="polite">
                  Journey{" "}
                  <span className="font-semibold text-white">
                    {selectedIndex + 1}
                  </span>{" "}
                  of {total}
                </p>

                <button
                  type="button"
                  onClick={() => choose(selectedIndex + 1)}
                  aria-label="Next journey"
                  className="grid size-12 shrink-0 place-items-center rounded-full border border-white/15 text-lg transition-colors hover:border-yellow-400/60 active:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
                >
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </article>

          <div className="min-w-0">
            <p className="mb-2 text-sm text-zinc-400 lg:hidden">
              Swipe to browse more
            </p>

            <ul
              aria-label="Choose a patient journey"
              onKeyDown={onListKeyDown}
              className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-4 pb-2 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:snap-none lg:gap-2 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {journeys.map((journey, index) => {
                const isSelected = index === selectedIndex;

                return (
                  <li
                    key={journey.id}
                    className="w-[68%] min-w-[210px] max-w-[300px] shrink-0 snap-start scroll-ml-4 lg:w-auto lg:min-w-0 lg:max-w-none"
                  >
                    <button
                      ref={(el) => {
                        itemRefs.current[index] = el;
                      }}
                      type="button"
                      aria-pressed={isSelected}
                      aria-label={`Play ${journey.title}`}
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => choose(index)}
                      className={`flex h-full w-full cursor-pointer flex-col gap-2.5 rounded-xl border p-2.5 text-left transition-colors active:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 lg:flex-row lg:items-center lg:gap-3 ${
                        isSelected
                          ? "border-yellow-400/70 bg-yellow-400/10"
                          : "border-white/10 bg-zinc-900 hover:border-white/30"
                      }`}
                    >
                      <span className="relative block aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-zinc-800 lg:w-28">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={thumbnail(journey.id)}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                        {isSelected && (
                          <span className="absolute left-1.5 top-1.5 rounded-full bg-yellow-400 px-2 py-0.5 text-xs font-semibold text-black">
                            Now playing
                          </span>
                        )}
                      </span>

                      <span className="line-clamp-2 flex-1 px-0.5 text-sm font-medium leading-snug sm:text-base lg:px-0">
                        {journey.title}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`hidden pr-1 lg:block ${
                          isSelected ? "text-yellow-400" : "text-zinc-400"
                        }`}
                      >
                        ▶
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div
              aria-hidden="true"
              className="mt-2 flex justify-center gap-1.5 lg:hidden"
            >
              {journeys.map((journey, index) => (
                <span
                  key={journey.id}
                  className={`h-1.5 rounded-full transition-all ${
                    index === selectedIndex
                      ? "w-5 bg-yellow-400"
                      : "w-1.5 bg-white/25"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <a
          href="#consultation"
          className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-base font-semibold text-black transition-colors hover:bg-yellow-300 active:bg-yellow-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400 sm:w-auto sm:min-h-12 sm:text-sm"
        >
          Request my consultation <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
