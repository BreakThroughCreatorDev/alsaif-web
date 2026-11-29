import type { L } from "@/i18n/config";

/**
 * Services page introduction, from the client's "Website Content" document (Nov 2026).
 * Arabic must still be checked by a native Arabic reader before launch.
 */
export const ourServicesIntro: { en: string[]; ar: string[] } = {
  en: [
    "With a commitment to excellence and a passion for craftsmanship, we offer a wide range of services for every design and construction need. Every space is unique, so we tailor each solution to your vision, budget and timeline. From concept to execution, our skilled team delivers results that exceed expectations.",
  ],
  ar: [
    "بالتزامنا بالتميز وشغفنا بالحرفية، نقدم مجموعة واسعة من الخدمات لكل احتياجات التصميم والبناء. لكل مساحة طابعها الخاص، لذلك نصمم كل حل وفق رؤيتكم وميزانيتكم وجدولكم الزمني. ومن الفكرة إلى التنفيذ، يقدم فريقنا الماهر نتائج تفوق التوقعات.",
  ],
};

export const undertakeHeading: L = { en: "We take on all kinds of", ar: "نتولى جميع أنواع" };

/** The document's list, in its order, each linked to its service page. */
export const undertakeList: { slug: string; label: L }[] = [
  { slug: "interior-design-and-turnkey", label: { en: "Interior design", ar: "التصميم الداخلي" } },
  { slug: "gypsum-and-false-ceilings", label: { en: "Gypsum work", ar: "أعمال الجبس" } },
  { slug: "gypsum-and-false-ceilings", label: { en: "False ceilings", ar: "الأسقف المستعارة" } },
  { slug: "glass-partitions", label: { en: "Partitions", ar: "القواطع" } },
  { slug: "carpentry-works", label: { en: "Carpentry", ar: "النجارة" } },
  { slug: "flooring", label: { en: "Flooring", ar: "الأرضيات" } },
  { slug: "curtains-and-blinds", label: { en: "Curtains and blinds", ar: "الستائر والبرادي" } },
  { slug: "toughened-glass", label: { en: "Toughened glass", ar: "الزجاج المقسّى" } },
  { slug: "steel-and-aluminium-fabrication", label: { en: "Steel and aluminium fabrication", ar: "تصنيع الحديد والألمنيوم" } },
  { slug: "electrical", label: { en: "Electrical", ar: "الأعمال الكهربائية" } },
  { slug: "data-networking", label: { en: "Data networking", ar: "شبكات البيانات" } },
  { slug: "civil-and-maintenance", label: { en: "Civil and maintenance work", ar: "الأعمال المدنية والصيانة" } },
];
