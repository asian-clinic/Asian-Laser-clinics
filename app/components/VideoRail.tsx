"use client";

import { useRef, useState } from "react";

export type RailVideo = {
  id: string;
  title: string;
  blurred?: boolean;
};

type VideoRailProps = {
  id: string;
  heading: React.ReactNode;
  intro?: string;
  videos: RailVideo[];
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400";

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

function ArrowButton({
  dir,
  onClick,
  label,
}: {
  dir: "prev" | "next";
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`grid size-12 shrink-0 cursor-pointer place-items-center rounded-full border border-white/20 text-white hover:border-yellow-400/60 hover:text-yellow-300 active:bg-white/10 ${focusRing}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={dir === "prev" ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"} />
      </svg>
    </button>
  );
}

export default function VideoRail({
  id,
  heading,
  intro,
  videos,
}: VideoRailProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const targetLeft = useRef<number | null>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ordered = [
    ...videos.filter((v) => !v.blurred),
    ...videos.filter((v) => v.blurred),
  ];

  if (ordered.length === 0) return null;

  const total = ordered.length;

  function step(dir: 1 | -1) {
    const list = listRef.current;
    const first = itemRefs.current[0];
    if (!list || !first) return;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    const cardStep = first.getBoundingClientRect().width + gap;
    const max = list.scrollWidth - list.clientWidth;
    const from = targetLeft.current ?? list.scrollLeft;
    const atEnd = from >= max - 4;
    const atStart = from <= 4;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let left: number;
    if (dir === 1 && atEnd) left = 0;
    else if (dir === -1 && atStart) left = max;
    else {
      const pos = from / cardStep;
      const index =
        dir === 1 ? Math.floor(pos + 0.05) + 1 : Math.ceil(pos - 0.05) - 1;
      left = Math.min(max, Math.max(0, index * cardStep));
    }

    targetLeft.current = left;
    list.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
    if (settleTimer.current) clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      targetLeft.current = null;
    }, 700);
  }

  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-16 overflow-x-clip border-t border-white/10 bg-zinc-950 px-4 py-12 text-white sm:px-6 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <h2
              id={headingId}
              className="text-balance text-[1.75rem] font-semibold leading-tight tracking-tight min-[360px]:text-3xl sm:text-4xl lg:text-5xl"
            >
              {heading}
            </h2>
            {intro && (
              <p className="mt-3 max-w-2xl text-pretty text-[0.9375rem] leading-7 text-zinc-300 sm:text-base">
                {intro}
              </p>
            )}
          </div>
          {total > 1 && (
            <div className="hidden shrink-0 gap-2 sm:flex">
              <ArrowButton
                dir="prev"
                label="Previous video"
                onClick={() => step(-1)}
              />
              <ArrowButton
                dir="next"
                label="Next video"
                onClick={() => step(1)}
              />
            </div>
          )}
        </div>

        <ul
          ref={listRef}
          aria-label={typeof heading === "string" ? heading : undefined}
          className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-4 px-4 pb-3 [scrollbar-width:none] sm:-mx-6 sm:mt-8 sm:scroll-px-6 sm:px-6 [&::-webkit-scrollbar]:hidden"
        >
          {ordered.map((video, i) => {
            const playing = playingId === video.id;
            return (
              <li
                key={video.id}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className="w-[70%] max-w-70 shrink-0 snap-start min-[480px]:w-[45%] sm:w-65"
              >
                <div className="relative aspect-9/16 w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
                  {playing ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
                      title={video.title}
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setPlayingId(video.id);
                      }}
                      aria-label={`Play video: ${video.title}`}
                      className="group absolute inset-0 grid w-full cursor-pointer place-items-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-yellow-400"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={thumb(video.id)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/5"
                      />
                      <span
                        aria-hidden="true"
                        className="relative grid size-14 place-items-center rounded-full bg-yellow-400 text-black shadow-xl ring-4 ring-black/30 transition-transform group-hover:scale-105 group-active:scale-95"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="ml-0.5 size-7"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </button>
                  )}
                </div>
                <h3 className="mt-3 line-clamp-2 text-balance text-sm font-medium leading-snug text-zinc-100 sm:text-base">
                  {video.title}
                </h3>
              </li>
            );
          })}
        </ul>

        {total > 1 && (
          <div className="mt-4 flex items-center justify-center gap-3 sm:hidden">
            <span>
              <ArrowButton
                dir="prev"
                label="Previous video"
                onClick={() => step(-1)}
              />
            </span>
            <span>
              <ArrowButton
                dir="next"
                label="Next video"
                onClick={() => step(1)}
              />
            </span>
          </div>
        )}
        <p className="mt-6 text-center text-sm text-zinc-400">
          Results vary. Shared with patient consent.
        </p>
      </div>
    </section>
  );
}
