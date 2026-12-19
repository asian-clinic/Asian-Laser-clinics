import { BOOK_CTA } from "../lib/clinic";

export default function BookButton({
  className = "",
  arrow = true,
}: {
  className?: string;
  arrow?: boolean;
}) {
  return (
    <a
      href="#consultation"
      className={`group inline-flex min-h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-yellow-400 px-5 py-3 text-[0.9375rem] font-semibold text-black shadow-[0_0_40px_-10px_rgba(250,204,21,0.6)] hover:bg-yellow-300 active:bg-yellow-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400 motion-safe:transition-colors min-[360px]:text-base sm:px-8 ${className}`}
    >
      {BOOK_CTA}
      {arrow && (
        <span
          aria-hidden="true"
          className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
        >
          →
        </span>
      )}
    </a>
  );
}
