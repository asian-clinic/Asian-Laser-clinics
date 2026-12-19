"use client";

import { useEffect, useState } from "react";
import { BOOK_CTA, MAIN_WHATSAPP_PHONE, whatsappUrl } from "../lib/clinic";
import { WhatsAppIcon } from "./WhatsApp";

export default function MobileBookingBar() {
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const form = document.getElementById("consultation");
    if (!form) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFormVisible(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden={formVisible}
      inert={formVisible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-yellow-400/25 bg-black/90 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-md motion-safe:transition-transform motion-safe:duration-300 sm:hidden ${
        formVisible ? "translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex items-center gap-3">
        <a
          href={whatsappUrl(MAIN_WHATSAPP_PHONE)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp (opens in a new tab)"
          className="grid size-13 shrink-0 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_-6px_rgba(37,211,102,0.7)] active:bg-[#1ebe5b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <WhatsAppIcon className="size-7" />
        </a>
        <a
          href="#consultation"
          className="inline-flex min-h-13 min-w-0 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-yellow-400 px-4 text-[0.9375rem] font-semibold text-black shadow-[0_6px_24px_-8px_rgba(250,204,21,0.7)] active:bg-yellow-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[380px]:text-base"
        >
          {BOOK_CTA}
        </a>
      </div>
    </div>
  );
}
