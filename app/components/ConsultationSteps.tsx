import BookButton from "./BookButton";

const consultationSteps = [
  {
    title: "Tell us what bothers you",
    description:
      "Tell us what you’d like to improve, whether it’s your hairline, crown, overall density, or the result of a previous transplant.",
  },
  {
    title: "Understand your hair and donor area",
    description:
      "Dr. Sheik Arifa examines your scalp and donor area and discusses what may be causing your hair loss.",
  },
  {
    title: "Explore your options",
    description:
      "Talk through whether a hair transplant or another treatment may suit you, and ask questions about each option.",
  },
  {
    title: "See relevant patient examples",
    description:
      "Where available, see examples from patients with a similar hair loss pattern, hair type, or donor area. Individual results vary.",
  },
  {
    title: "Get your personalised plan",
    description:
      "Discuss your priorities, expected coverage, possible limitations, treatment costs, and next steps before you decide.",
  },
];

export default function ConsultationSteps() {
  return (
    <section
      id="consultation-steps"
      aria-labelledby="consultation-steps-heading"
      className="border-t border-white/10 bg-black px-4 py-14 text-white sm:px-6 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl gap-y-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-x-16 lg:gap-y-6">
        <h2
          id="consultation-steps-heading"
          className="mx-auto max-w-md text-balance text-center text-3xl font-semibold leading-tight tracking-tight sm:mx-0 sm:text-left sm:text-4xl lg:self-end lg:text-5xl"
        >
          What happens during{" "}
          <span className="text-yellow-400">your consultation?</span>
        </h2>

        <ol className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {consultationSteps.map(({ title, description }, index) => (
            <li
              key={title}
              className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 pb-8 last:pb-0 sm:gap-x-5"
            >
              {index < consultationSteps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute top-10 bottom-0 left-5 w-px bg-linear-to-b from-yellow-400/50 to-yellow-400/15"
                />
              )}

              <span
                aria-hidden="true"
                className="grid size-10 place-items-center rounded-full border border-yellow-400/35 bg-zinc-950 text-sm font-semibold tabular-nums text-yellow-400"
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="pt-1">
                <h3 className="text-lg font-semibold leading-7 tracking-tight sm:text-xl">
                  {title}
                </h3>
                <p className="mt-1.5 max-w-prose text-base leading-7 text-zinc-300">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <BookButton className="w-full self-start sm:w-fit lg:col-start-1 lg:row-start-2" />
      </div>
    </section>
  );
}
