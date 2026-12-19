export type ReviewShot = {
  src: string;
  name: string;
  stars: number;
  date: string;
  text?: string;
};

const reviews: ReviewShot[] = [];

export type Award = {
  title: string;
  issuer: string;
  year: string;
  imageSrc?: string;
};

const awards: Award[] = [];

const GOOGLE_REVIEWS_URL = "https://share.google/cPgmeU9x4IMGEdat0";

export default function GoogleReviews() {
  if (reviews.length === 0 && awards.length === 0) return null;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-16 overflow-x-clip border-t border-white/10 bg-black px-4 py-12 text-white sm:px-6 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="reviews-heading"
          className="text-balance text-[1.75rem] font-semibold leading-tight tracking-tight min-[360px]:text-3xl sm:text-4xl lg:text-5xl"
        >
          {reviews.length > 0 ? (
            <>
              What patients say{" "}
              <span className="text-yellow-400">on Google</span>
            </>
          ) : (
            <span className="text-yellow-400">Awards</span>
          )}
        </h2>

        {reviews.length > 0 && (
          <>
            <ul className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-3 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
              {reviews.map((r) => (
                <li
                  key={r.src}
                  className="w-[85%] shrink-0 snap-start sm:w-auto"
                >
                  <figure className="h-full overflow-hidden rounded-2xl border border-white/10 bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={r.src}
                      alt={`Google review by ${r.name}, ${r.stars} out of 5 stars, ${r.date}${r.text ? `: ${r.text}` : ""}`}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full"
                    />
                  </figure>
                </li>
              ))}
            </ul>

            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full border border-yellow-400/50 px-6 py-3 text-base font-semibold text-yellow-300 hover:bg-yellow-400/10 active:bg-yellow-400/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
            >
              Read all reviews on Google
              <span aria-hidden="true">→</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </>
        )}

        {awards.length > 0 && (
          <div className={reviews.length > 0 ? "mt-14" : "mt-8"}>
            {reviews.length > 0 && (
              <h3 className="text-2xl font-semibold sm:text-3xl">Awards</h3>
            )}
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {awards.map((a) => (
                <li
                  key={`${a.title}-${a.year}`}
                  className="flex gap-4 rounded-2xl border border-yellow-400/30 bg-zinc-950 p-5"
                >
                  {a.imageSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={a.imageSrc}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="size-16 shrink-0 rounded-xl object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="grid size-12 shrink-0 place-items-center rounded-full bg-yellow-400/15 text-2xl text-yellow-400"
                    >
                      ★
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="font-semibold leading-snug">{a.title}</p>
                    <p className="mt-1 text-sm text-zinc-400">
                      {a.issuer} · {a.year}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
