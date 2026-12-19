import Image from "next/image";
import Link from "next/link";
import { BOOK_CTA } from "../lib/clinic";

type HeaderProps = {
  logoSrc?: string;
  logoBoxClassName?: string;
  logoPosition?: string;
};

const Header = ({
  logoSrc = "/images/logo-header.jpg",
  logoBoxClassName = "h-12 w-48 sm:h-14 sm:w-60",
  logoPosition = "50% 50%",
}: HeaderProps) => {
  return (
    <header className="sticky top-0 z-50 border-b border-yellow-400/30 bg-black pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6">
        <Link
          href="/"
          aria-label="Asian Laser Clinics home"
          className="flex min-w-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400"
        >
          {logoSrc ? (
            <span className={`relative block shrink ${logoBoxClassName}`}>
              <Image
                src={logoSrc}
                alt=""
                fill
                priority
                unoptimized
                sizes="(min-width: 640px) 240px, 192px"
                style={{ objectPosition: logoPosition }}
                className="object-cover"
              />
            </span>
          ) : (
            <span className="flex flex-col">
              <span className="text-lg font-bold leading-none tracking-tight text-yellow-400 min-[360px]:text-xl sm:text-2xl">
                Asian Laser
              </span>
              <span className="mt-1 text-[0.625rem] font-semibold leading-none tracking-[0.28em] text-zinc-200 sm:text-xs">
                CLINICS
              </span>
            </span>
          )}
        </Link>

        <a
          href="#consultation"
          className="hidden min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-yellow-400 px-6 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-yellow-300 active:bg-yellow-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-yellow-400 sm:inline-flex"
        >
          {BOOK_CTA}
        </a>
      </div>
    </header>
  );
};

export default Header;
