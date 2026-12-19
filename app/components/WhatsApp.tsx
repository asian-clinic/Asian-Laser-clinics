import { MAIN_WHATSAPP_PHONE, whatsappUrl } from "../lib/clinic";

export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`shrink-0 ${className}`}
      fill="currentColor"
    >
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2Zm0 18.1c-1.5 0-2.9-.4-4.1-1.1l-.3-.17-3.1.82.83-3.03-.2-.31a8.1 8.1 0 1 1 6.87 3.79Zm4.45-6.06c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06a6.6 6.6 0 0 1-3.28-2.87c-.25-.43.25-.4.71-1.32.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.1 3.65.57.25 1.02.4 1.37.5.58.18 1.1.16 1.5.1.46-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400";

export function WhatsAppEnquiry({ className = "" }: { className?: string }) {
  return (
    <a
      href={whatsappUrl(MAIN_WHATSAPP_PHONE)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#25D366]/60 px-4 text-[0.9375rem] font-semibold text-[#25D366] hover:bg-[#25D366]/10 active:bg-[#25D366]/20 motion-safe:transition-colors sm:text-base ${focusRing} ${className}`}
    >
      <WhatsAppIcon />
      <span className="hidden min-[400px]:inline">Have a question?</span>
      Chat on WhatsApp
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl(MAIN_WHATSAPP_PHONE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      title="Chat with us on WhatsApp"
      className={`fixed bottom-6 right-6 z-40 hidden aspect-square size-14 shrink-0 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)] hover:scale-105 hover:bg-[#1ebe5b] motion-safe:transition-transform sm:grid ${focusRing}`}
    >
      <WhatsAppIcon className="size-8" />
    </a>
  );
}
