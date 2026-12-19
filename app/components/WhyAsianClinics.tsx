import Image from "next/image";
import BookButton from "./BookButton";

type WhyAsianClinicsProps = {
  doctorPhotoSrc?: string;
  verifiedCredentials?: string[];
  introduction?: string;
  verifiedExperience?: string[];
};

const approach = [
  {
    title: "Donor area assessment",
    text: "We check the density and quality of the hair at the back and sides of your head. This decides how much coverage is safely possible.",
  },
  {
    title: "Realistic expectations",
    text: "We explain what coverage may be possible for your hair type and donor area, and what the limits are.",
  },
  {
    title: "A clear treatment plan",
    text: "You get your recommended plan, its cost and the care included, explained clearly before you decide.",
  },
];

export default function WhyAsianClinics({
  doctorPhotoSrc = "/images/Sheik-Arifa.jpeg",
  verifiedCredentials = [],
  introduction,
  verifiedExperience = [],
}: WhyAsianClinicsProps) {
  return (
    <section
      id="why-asian-clinics"
      aria-labelledby="why-asian-heading"
      className="scroll-mt-16 overflow-x-clip border-t border-white/10 bg-black px-4 py-12 text-white sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div
          className="
            rounded-3xl bg-[linear-gradient(120deg,#facc15_0%,#73571c_22%,#27272a_45%,#52525b_65%,#eab308_100%)]
            bg-[length:180%_100%] bg-left p-px
            motion-safe:transition-[background-position] motion-safe:duration-500
            motion-safe:hover:bg-right motion-safe:focus-within:bg-right
          "
        >
          <div className="grid overflow-hidden rounded-[23px] bg-zinc-950 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <figure className="relative aspect-square sm:aspect-[4/3] lg:aspect-auto lg:min-h-[30rem]">
              {doctorPhotoSrc && (
                <Image
                  src={doctorPhotoSrc}
                  alt="Dr. S. I. P. Sheik Arifa"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-[50%_20%]"
                />
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 text-center sm:p-6 sm:text-left">
                <span className="inline-flex items-center rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-yellow-300 ring-1 ring-yellow-400/40 backdrop-blur">
                  Meet your doctor
                </span>
                <p className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                  Dr. S. I. P. Sheik Arifa
                </p>
                <p className="mt-0.5 text-sm text-zinc-300">
                  Asian Laser Clinics, Chennai
                </p>
              </figcaption>
            </figure>

            <div className="flex min-w-0 flex-col justify-center p-5 min-[360px]:p-6 sm:p-10 lg:p-12">
              <h2
                id="why-asian-heading"
                className="text-balance text-center text-[1.75rem] font-semibold leading-tight tracking-tight min-[360px]:text-3xl sm:text-left sm:text-4xl lg:text-5xl"
              >
                Why{" "}
                <span className="text-yellow-400">Asian Laser Clinics?</span>
              </h2>

              {introduction && (
                <p className="mt-4 max-w-prose text-pretty text-center text-[0.9375rem] leading-[1.7] text-zinc-100 sm:mt-5 sm:text-left sm:text-base sm:leading-7 lg:text-lg lg:leading-8">
                  {introduction}
                </p>
              )}

              {verifiedExperience.length > 0 && (
                <ul className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                  {verifiedExperience.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-yellow-400/40 bg-yellow-400/10 px-3 py-1 text-sm font-medium text-yellow-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              <p className="mt-4 max-w-prose text-pretty text-center text-[0.9375rem] leading-[1.7] text-zinc-300 sm:mt-5 sm:text-left sm:text-base sm:leading-7 lg:text-lg lg:leading-8">
                If your main concern is your hairline, say so. If you’re more
                worried about thinning at the crown or the result of a previous
                transplant, start there. Your consultation with Dr. Sheik Arifa
                begins with what matters to you.
              </p>

              <p className="mt-4 max-w-prose border-l-2 border-yellow-400 pl-4 text-pretty text-left text-[0.9375rem] font-medium leading-[1.6] text-white sm:text-base lg:text-lg">
                Your complete treatment is planned and headed by Dr. S. I. P.
                Sheik Arifa.
              </p>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                <h3 className="text-sm font-semibold text-yellow-400 sm:text-base">
                  Our approach
                </h3>
                <ul className="mt-3 space-y-3">
                  {approach.map((item) => (
                    <li
                      key={item.title}
                      className="flex items-start gap-3 text-[0.9375rem] leading-snug text-zinc-200 sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-yellow-400 text-black"
                      >
                        <svg
                          viewBox="0 0 20 20"
                          className="size-3"
                          fill="currentColor"
                        >
                          <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" />
                        </svg>
                      </span>
                      <span>
                        <span className="font-semibold text-white">
                          {item.title}:
                        </span>{" "}
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {verifiedCredentials.length > 0 && (
                <div className="mt-6">
                  <div
                    aria-hidden="true"
                    className="mb-5 h-px bg-linear-to-r from-yellow-400/60 via-yellow-400/15 to-transparent"
                  />

                  <h3 className="text-sm font-semibold text-yellow-400 sm:text-base">
                    Qualifications and training
                  </h3>

                  <ul className="mt-3 grid gap-2 sm:flex sm:flex-wrap">
                    {verifiedCredentials.map((credential) => (
                      <li
                        key={credential}
                        className="flex min-h-12 w-full items-center gap-3 rounded-xl border border-yellow-400/25 bg-yellow-400/[0.06] px-3 py-2 text-[0.9375rem] font-medium leading-snug text-zinc-100 sm:inline-flex sm:min-h-0 sm:w-auto sm:max-w-full sm:gap-2 sm:rounded-full sm:py-1.5 sm:pl-1.5 sm:pr-3.5 sm:text-sm"
                      >
                        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-yellow-400 text-black">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 20 20"
                            className="size-3.5"
                            fill="currentColor"
                          >
                            <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" />
                          </svg>
                        </span>
                        <span className="min-w-0 break-words">
                          {credential}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <BookButton className="mt-7 w-full sm:mt-8 sm:w-auto sm:self-start" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
