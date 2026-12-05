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
    /** Team members with a direct mobile number (Contact page). */
    get keyContacts() {
      return team.flatMap((p) => (p.mobileE164 ? [{ ...p, mobileE164: p.mobileE164, mobileDisplay: p.mobileDisplay! }] : []));
    },
    /** Google Maps embed, pinned to Ghala Industrial Area, Muscat. */
    mapEmbedUrl: process.env.NEXT_PUBLIC_MAP_EMBED_URL ?? "https://www.google.com/maps?q=23.5728853,58.3670599&z=16&output=embed",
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
/** Our team (About page), in the order the client listed them. Photos: public/images/team/. */
export const team: { name: L; role: L; photo: string; mobileDisplay?: string; mobileE164?: string }[] = [
  { name: { en: "Saif Sultan Al Batashi", ar: "سيف سلطان البطاشي" }, role: { en: "Sponsor", ar: "الكفيل" }, photo: "/images/team/saif-sultan-al-batashi.jpg" },
  { name: { en: "Kazal Dey", ar: "Kazal Dey" }, role: { en: "Manager", ar: "المدير" }, photo: "/images/team/kazal-dey.jpg", mobileDisplay: "+968 9938 9032", mobileE164: "+96899389032" },
  { name: { en: "Rohith.M.S", ar: "Rohith.M.S" }, role: { en: "Marketing Executive & Project Coordinator", ar: "تنفيذي تسويق ومنسق مشاريع" }, photo: "/images/team/rohith-ms.jpg", mobileDisplay: "+968 9330 7686", mobileE164: "+96893307686" },
  { name: { en: "Shayan Dey", ar: "Shayan Dey" }, role: { en: "Marketing Executive & Accounts", ar: "تنفيذي تسويق والحسابات" }, photo: "/images/team/shayan-dey.jpg", mobileDisplay: "+968 9406 5856", mobileE164: "+96894065856" },
  { name: { en: "Shubho.M", ar: "Shubho.M" }, role: { en: "Marketing Executive & Purchasing", ar: "تنفيذي تسويق والمشتريات" }, photo: "/images/team/shubho-m.jpg", mobileDisplay: "+968 7723 0902", mobileE164: "+96877230902" },
  { name: { en: "Amal Dey", ar: "Amal Dey" }, role: { en: "Site Supervisor", ar: "مشرف موقع" }, photo: "/images/team/amal-dey.jpg", mobileDisplay: "+968 9955 8049", mobileE164: "+96899558049" },
];

/** About-page capabilities (brochure page 2). */
export const capabilities: { label: L; icon: IconName }[] = [
  { label: { en: "Wood works", ar: "الأعمال الخشبية" }, icon: "tools" },
  { label: { en: "Aluminium composite paneling", ar: "تكسية الألمنيوم المركّب" }, icon: "layers" },
  { label: { en: "Turnkey interiors", ar: "التشطيبات الداخلية المتكاملة" }, icon: "check" },
];

/** "Why choose Al Saif" points, from the client's "Website Content" document (Nov 2026). */
export const strengths: { title: L; text: L; icon: IconName }[] = [
  {
    title: { en: "In-house manufacturing", ar: "التصنيع الداخلي" },
    text: { en: "Doors, cabinets, furniture, glass partitions and CNC work are produced in our own factory, so we control quality and schedules.", ar: "تُنتج الأبواب والخزائن والأثاث والقواطع الزجاجية وأعمال CNC في مصنعنا الخاص، لنتحكم في الجودة والمواعيد." },
    icon: "factory",
  },
  {
    title: { en: "One partner, start to finish", ar: "شريك واحد من البداية إلى النهاية" },
    text: { en: "Design, manufacturing, fit-out, electrical, networking and civil works under one roof.", ar: "التصميم والتصنيع والتشطيبات والكهرباء والشبكات والأعمال المدنية تحت سقف واحد." },
    icon: "layers",
  },
  {
    title: { en: "Skilled, experienced team", ar: "فريق ماهر وذو خبرة" },
    text: { en: "Technicians and craftsmen with deep experience in specialised and large-scale projects.", ar: "فنيون وحرفيون ذوو خبرة عميقة في المشاريع المتخصصة والكبيرة." },
    icon: "users",
  },
  {
    title: { en: "Fire-rated wooden doors", ar: "أبواب خشبية مقاومة للحريق" },
    text: { en: "Our doors are supplied with a fire resistance certificate sticker.", ar: "تُورَّد أبوابنا مع ملصق شهادة مقاومة الحريق." },
    icon: "shield",
  },
  {
    title: { en: "Proven in Oman", ar: "خبرة مثبتة في عُمان" },
    text: { en: "A track record of completed projects for commercial, office and residential clients.", ar: "سجل حافل من المشاريع المنجزة للعملاء التجاريين وأصحاب المكاتب والمساكن." },
    icon: "badge",
  },
  {
    title: { en: "Quality commitment", ar: "الالتزام بالجودة" },
    text: { en: "We aim to meet the highest standards on every project, for lasting customer satisfaction.", ar: "نسعى لتحقيق أعلى المعايير في كل مشروع، من أجل رضا دائم لعملائنا." },
    icon: "check",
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
