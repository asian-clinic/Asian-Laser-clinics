export const BOOK_CTA = "Book My ₹299 Consultation";

export type Branch = {
  name: string;
  phone: string;
  mapUrl: string;
  address?: string;
  open: boolean;
};

export const BRANCHES: Branch[] = [
  {
    name: "Choolaimedu",
    phone: "7550023030",
    mapUrl: "https://share.google/GFBd31H2JFJHb70lX",
    open: true,
  },
  {
    name: "Perungudi",
    phone: "7708567457",
    mapUrl: "https://share.google/cPgmeU9x4IMGEdat0",
    open: true,
  },
  {
    name: "Anna Nagar",
    phone: "9150923030",
    mapUrl: "https://share.google/xCoaEIHF0gMEyAIr7",
    open: false,
  },
];

export const OPEN_BRANCHES = BRANCHES.filter((b) => b.open);

export const WHATSAPP_MESSAGE =
  "Hi Asian Laser Clinics! I have a question about hair treatment and the ₹299 consultation. Could you help me?";

export const whatsappUrl = (phone: string) =>
  `https://wa.me/91${phone}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const MAIN_WHATSAPP_PHONE = "9840050023";
