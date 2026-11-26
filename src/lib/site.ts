import type { L } from "@/i18n/config";

/**
 * Company-wide settings and contact details.
 *
 * Contact details are NOT in the company profile: the requirements document
 * lists "address, phones, WhatsApp number, email, working hours, map pin" as
 * content still to collect from Al Saif. Every value marked PLACEHOLDER must
 * be replaced before launch (or set through the environment variables below).
 */
export const site = {
  name: { en: "Al Saif", ar: "السيف" } satisfies L,
  legalName: { en: "Al Saif Interior", ar: "شركة السيف" } satisfies L,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  country: { en: "Sultanate of Oman", ar: "سلطنة عُمان" } satisfies L,

  contact: {
    phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "+968 0000 0000", // PLACEHOLDER
    phoneE164: process.env.NEXT_PUBLIC_PHONE_E164 ?? "+96800000000", // PLACEHOLDER
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "96800000000", // PLACEHOLDER, digits only
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "info@alsaif.example", // PLACEHOLDER
    address: { en: "Sultanate of Oman", ar: "سلطنة عُمان" } satisfies L, // PLACEHOLDER: full address
    hours: { en: "Sunday – Thursday", ar: "الأحد – الخميس" } satisfies L, // PLACEHOLDER: add times
    /** Google Maps embed URL. The map block shows a placeholder while this is empty. */
    mapEmbedUrl: process.env.NEXT_PUBLIC_MAP_EMBED_URL ?? "",
  },

  /**
   * Company profile PDF for download (requirements: "Brochure download").
   * The brochure is bilingual, so one file serves both languages. Set
   * NEXT_PUBLIC_BROCHURE_URL to use a compressed copy hosted elsewhere.
   */
  brochure: {
    href: process.env.NEXT_PUBLIC_BROCHURE_URL ?? "/brochure/al-saif-company-profile.pdf",
    fileName: "Al-Saif-Company-Profile.pdf",
  },
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export type IconName =
  | "layers" | "factory" | "badge" | "clock" | "shield" | "users" | "tools" | "check"
  | "phone" | "chat" | "mail" | "pin" | "arrow" | "down" | "menu" | "close" | "globe" | "expand" | "download" | "upload";

/** Key facts, from the company profile (brochure pages 2–3). */
export const companyFacts: { title: L; text: L; icon: IconName }[] = [
  { title: { en: "17 Services", ar: "١٧ خدمة" }, text: { en: "Products, fit-out & site works", ar: "منتجات وتشطيبات وأعمال ميدانية" }, icon: "layers" },
  { title: { en: "In-house", ar: "إنتاج داخلي" }, text: { en: "Production facility", ar: "مصنعنا الخاص" }, icon: "factory" },
  { title: { en: "Made in Oman", ar: "صُنع في عُمان" }, text: { en: "Wooden doors & glass partitions", ar: "الأبواب الخشبية والقواطع الزجاجية" }, icon: "badge" },
  { title: { en: "On-time", ar: "في الموعد" }, text: { en: "Delivery on major projects", ar: "تسليم المشاريع الكبرى" }, icon: "clock" },
];

/** About-page capabilities (brochure page 2). */
export const capabilities: { label: L; icon: IconName }[] = [
  { label: { en: "Wood works", ar: "الأعمال الخشبية" }, icon: "tools" },
  { label: { en: "Aluminium composite paneling", ar: "تكسية الألمنيوم المركّب" }, icon: "layers" },
  { label: { en: "Turnkey interiors", ar: "التشطيبات الداخلية المتكاملة" }, icon: "check" },
];

/** "Why choose us" points, all drawn from the brochure's about page. */
export const strengths: { title: L; text: L; icon: IconName }[] = [
  {
    title: { en: "In-house production facility", ar: "مصنع إنتاج خاص" },
    text: { en: "Our own manufacturing facility for joinery, wooden doors and glass partitions.", ar: "مصنعنا الخاص لإنتاج النجارة والأبواب الخشبية والقواطع الزجاجية." },
    icon: "factory",
  },
  {
    title: { en: "Fire resistance capability", ar: "القدرة على مقاومة الحريق" },
    text: { en: "Fire-rated wooden doors, supplied with a certificate sticker.", ar: "أبواب خشبية مقاومة للحريق تُورَّد مع ملصق الشهادة." },
    icon: "shield",
  },
  {
    title: { en: "Made in Oman", ar: "صُنع في عُمان" },
    text: { en: "Wooden doors and glass partitions manufactured locally in the Sultanate.", ar: "أبواب خشبية وقواطع زجاجية تُصنع محلياً في السلطنة." },
    icon: "badge",
  },
  {
    title: { en: "Skilled technicians", ar: "فنيون مهرة" },
    text: { en: "Experienced craftsmen and installers for projects of every size.", ar: "حرفيون وفنيو تركيب ذوو خبرة لمشاريع بمختلف الأحجام." },
    icon: "users",
  },
  {
    title: { en: "On-time delivery", ar: "التسليم في الموعد" },
    text: { en: "Planned production and installation that keeps your project on schedule.", ar: "إنتاج وتركيب مخطط له يحافظ على الجدول الزمني لمشروعك." },
    icon: "clock",
  },
  {
    title: { en: "Turnkey interiors", ar: "تشطيبات داخلية متكاملة" },
    text: { en: "One partner from design and manufacture to installation and handover.", ar: "شريك واحد من التصميم والتصنيع حتى التركيب والتسليم." },
    icon: "layers",
  },
];

/** Reference clients named in the brochure. Publish only with written permission. */
export const referenceClients: L[] = [
  { en: "PDO", ar: "PDO" },
  { en: "Oman Air · Opera House", ar: "الطيران العُماني · دار الأوبرا" },
  { en: "ROP", ar: "شرطة عُمان السلطانية" },
  { en: "MDO", ar: "MDO" },
  { en: "Nesto", ar: "نستو" },
];
