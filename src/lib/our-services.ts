import type { L } from "@/i18n/config";

/**
 * "Our Services" text, word for word from the company profile (brochure page 3).
 * Only the known brochure errors are corrected: Arabic words printed without
 * spaces (e.g. "التصميماتالداخلية", "شبكاتالبيانات") are separated.
 * Must still be checked by a native Arabic reader before launch.
 */
export const ourServicesIntro: { en: string[]; ar: string[] } = {
  en: [
    "With a commitment to excellence and a passion for craftsmanship, we offer a diverse range of services tailored to meet all your design and construction needs.",
    "At Al Saif, we understand that every space is unique, and that's why we provide a wide array of services to transform your vision into reality. From conceptualization to execution, our team of skilled professionals is dedicated to delivering top-notch results that exceed your expectations.",
  ],
  ar: [
    "بالتزامنا بالتميز وشغفنا بالحرفية، نقدم مجموعة متنوعة من الخدمات المصممة لتلبية جميع احتياجاتكم في التصميم والبناء.",
    "في شركة السيف، ندرك أن كل مساحة فريدة من نوعها، ولهذا السبب نوفر مجموعة واسعة من الخدمات لتحويل رؤيتكم إلى واقع. من التخطيط إلى التنفيذ، يكرس فريقنا من المهنيين المهرة جهوده لتقديم نتائج عالية الجودة تتجاوز توقعاتكم.",
  ],
};

export const undertakeHeading: L = { en: "We undertake all kinds", ar: "نتعهد بجميع أنواع" };

/** The brochure's list, in its order, each linked to its service page. */
export const undertakeList: { slug: string; label: L }[] = [
  { slug: "interior-designs", label: { en: "Interior designs", ar: "التصميمات الداخلية" } },
  { slug: "gypsum-work", label: { en: "Gypsum work", ar: "أعمال الجبس" } },
  { slug: "false-ceiling", label: { en: "False ceiling", ar: "سقف معلق" } },
  { slug: "glass-partition", label: { en: "Partition", ar: "التقسيم" } },
  { slug: "carpentry-work", label: { en: "Carpentry work", ar: "أعمال النجارة" } },
  { slug: "flooring", label: { en: "Flooring", ar: "الأرضيات" } },
  { slug: "window-curtains-and-folds", label: { en: "Window curtains & Folds", ar: "ستائر النافذة والطيات" } },
  { slug: "toughened-glass", label: { en: "Toughened glass", ar: "زجاج مقوى" } },
  { slug: "steel-and-aluminium-fabrication", label: { en: "Steel & Aluminum fabrication", ar: "تصنيع الحديد والألمنيوم" } },
  { slug: "electrical", label: { en: "Electrical", ar: "الكهرباء" } },
  { slug: "data-networking", label: { en: "Data networking", ar: "شبكات البيانات" } },
  { slug: "civil-and-maintenance", label: { en: "Civil & maintenance work", ar: "الأعمال المدنية وأعمال الصيانة" } },
];
