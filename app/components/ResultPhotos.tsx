"use client";

import Image from "next/image";
import { useState } from "react";
import BookButton from "./BookButton";

export type PatientResult = {
  id: string;
  area: string;
  monthsAfter?: number;
  beforeSrc: string;
  afterSrc: string;
};

type ResultPhotosProps = {
  results?: PatientResult[];
};

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400";

export function resultLabel(r: PatientResult) {
  return r.monthsAfter ? `${r.area}, ${r.monthsAfter} months after` : r.area;
}

function Compare({ result }: { result: PatientResult }) {
  const [pos, setPos] = useState(50);
  const label = resultLabel(result);

  return (
    <div
      className="relative mx-auto aspect-4/5 w-full select-none overflow-hidden rounded-2xl bg-zinc-900"
      style={{ maxWidth: "min(100%, calc(62dvh * 0.8))" }}
    >
      <Image
        src={result.beforeSrc}
        alt={`Before treatment: ${label}`}
        fill
        sizes="(min-width: 640px) 32rem, 100vw"
        className="object-cover object-top"
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={result.afterSrc}
          alt={`After treatment: ${label}`}
          fill
          sizes="(min-width: 640px) 32rem, 100vw"
          className="object-cover object-top"
        />
      </div>

      <span className="absolute left-2 top-2 rounded-full bg-yellow-400 px-2.5 py-1 text-xs font-medium text-black">
        After
      </span>
      <span className="absolute right-2 top-2 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-zinc-100 ring-1 ring-white/20 backdrop-blur">
        Before
      </span>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-yellow-400"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-yellow-400 text-black shadow-lg ring-4 ring-black/40">
          <svg viewBox="0 0 24 24" className="size-6" fill="currentColor">
            <path d="M8.5 7 3 12l5.5 5v-3.5h7V17L21 12l-5.5-5v3.5h-7z" />
          </svg>
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compare ${label}: left for before, right for after`}
        aria-valuetext={
          pos <= 5 ? "Before" : pos >= 95 ? "After" : `${pos}% after`
        }
        className={`absolute inset-0 size-full cursor-ew-resize opacity-0 touch-pan-y ${focusRing}`}
      />
    </div>
  );
}

function ArrowButton({
  dir,
  onClick,
}: {
  dir: "prev" | "next";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous patient" : "Next patient"}
      className={`grid size-12 shrink-0 place-items-center rounded-full border border-white/20 text-white hover:border-yellow-400/60 hover:text-yellow-300 active:bg-white/10 ${focusRing}`}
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

export default function ResultPhotos({ results = [] }: ResultPhotosProps) {
  const [index, setIndex] = useState(0);

  if (results.length === 0) return null;

  const current = results[index];
  const go = (delta: number) =>
    setIndex((i) => (i + delta + results.length) % results.length);

  return (
    <section
      id="results"
      aria-labelledby="results-heading"
      className="scroll-mt-16 overflow-x-clip border-t border-white/10 bg-black px-4 py-12 text-white sm:px-6 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <h2
            id="results-heading"
            className="text-balance text-[1.75rem] font-semibold leading-tight tracking-tight min-[360px]:text-3xl sm:text-4xl lg:text-5xl"
          >
            Real patients.{" "}
            <span className="block text-yellow-400 sm:inline">
              Real results.
            </span>
          </h2>
          <p className="mt-4 text-pretty text-base leading-7 text-zinc-300">
            Drag the handle left for before, right for after. Use the arrows to
            see the next patient.
          </p>
        </header>

        <div className="mx-auto mt-8 max-w-xl">
          <Compare key={current.id} result={current} />

          <div className="mt-4 flex items-center justify-between gap-3">
            {results.length > 1 && (
              <ArrowButton dir="prev" onClick={() => go(-1)} />
            )}
            <div className="min-w-0 flex-1 text-center" aria-live="polite">
              <p className="text-base font-semibold text-balance">
                {resultLabel(current)}
              </p>
              {results.length > 1 && (
                <p className="mt-0.5 text-sm text-zinc-400">
                  Patient {index + 1} of {results.length}
                </p>
              )}
            </div>
            {results.length > 1 && (
              <ArrowButton dir="next" onClick={() => go(1)} />
            )}
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <BookButton className="w-full sm:w-auto" />
        </div>

        <p className="mt-8 text-center text-sm text-zinc-400">
          Results vary. Shared with patient consent.
        </p>
      </div>
    </section>
  );
}
