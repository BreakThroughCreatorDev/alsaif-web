import type { L } from "@/i18n/config";

/**
 * Company-wide settings and contact details.
 *
 * Contact details are from the client's "Website Content" document (Nov 2026).
 * The WhatsApp number is not in that document: it defaults to the manager's
 * mobile until Al Saif confirms which number should receive WhatsApp messages.
 */
export const site = {
  name: { en: "Al Saif", ar: "السيف" } satisfies L,
  legalName: { en: "Al Saif Interior", ar: "شركة السيف" } satisfies L,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  country: { en: "Sultanate of Oman", ar: "سلطنة عُمان" } satisfies L,

  contact: {
    phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "+968 24 507003",
    phoneE164: process.env.NEXT_PUBLIC_PHONE_E164 ?? "+96824507003",
    faxDisplay: "+968 24 507003",
    /** Digits only. To confirm with Al Saif (currently the manager's mobile). */
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "96899389032",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "info@alsaifinteriors.com",
    altEmail: "saifsultantrading@gmail.com",
    address: { en: "Al Saif 3999B, Way No. 5251, Ghala Industrial Area, Muscat, Sultanate of Oman", ar: "السيف 3999B، طريق رقم 5251، منطقة غلا الصناعية، مسقط، سلطنة عُمان" } satisfies L,
    poBox: { en: "P.O. Box 1002, Postal Code 131", ar: "ص.ب 1002، الرمز البريدي 131" } satisfies L,
    keyContacts: [
      { name: "Kajal Dey", role: { en: "Manager", ar: "المدير" } satisfies L, mobileDisplay: "+968 9938 9032", mobileE164: "+96899389032" },
      { name: "Rohit M. Shanmughan", role: { en: "Interior Designer & Coordinator", ar: "مصمم داخلي ومنسق مشاريع" } satisfies L, mobileDisplay: "+968 9330 7686", mobileE164: "+96893307686" },
    ],
    /** Google Maps embed, pinned to Ghala Industrial Area, Muscat. */
    mapEmbedUrl: process.env.NEXT_PUBLIC_MAP_EMBED_URL ?? "https://www.google.com/maps?q=Ghala+Industrial+Area,+Muscat,+Oman&output=embed",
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
  { title: { en: "15 Services", ar: "١٥ خدمة" }, text: { en: "Products, fit-out & site works", ar: "منتجات وتشطيبات وأعمال ميدانية" }, icon: "layers" },
  { title: { en: "In-house", ar: "إنتاج داخلي" }, text: { en: "Production facility", ar: "مصنعنا الخاص" }, icon: "factory" },
  { title: { en: "Fire-rated", ar: "مقاومة للحريق" }, text: { en: "Wooden doors with certificate", ar: "أبواب خشبية مع شهادة" }, icon: "shield" },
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
    title: { en: "Wood & aluminium works", ar: "أعمال الخشب والألمنيوم" },
    text: { en: "Wood works and aluminium composite paneling.", ar: "أعمال خشبية وتكسية الألمنيوم المركّب." },
    icon: "tools",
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
