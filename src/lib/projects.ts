import type { L } from "@/i18n/config";

/**
 * Recent projects for the Projects page, using the real project photos and
 * captions from the company profile (brochure pages 7–9 and 16–18).
 * Photos: public/images/projects/<slug>-<n>.jpg (n = 1..photos).
 *
 * Categories follow the client's "Website Content" document (Nov 2026):
 * Offices, Villa / House, Mall, Shop, Auditorium, PDO Sites.
 *
 * Names, locations and clients come from the brochure captions. DRAFT: the
 * descriptions were written from what the photos show, and locations marked
 * "Sultanate of Oman" were not captioned; Al Saif should check and complete them.
 */
export type ProjectCategory = "offices" | "villa" | "mall" | "shop" | "auditorium" | "pdo";

export type Project = {
  slug: string;
  name: L;
  location: L;
  /** Client, where the brochure names one. */
  client?: L;
  category: ProjectCategory;
  /** Related service slugs (src/lib/services.ts). */
  services: string[];
  description: L;
  /** Number of photos: public/images/projects/<slug>-1.jpg … -<photos>.jpg */
  photos: number;
};

export const projectCategories: { id: ProjectCategory; label: L }[] = [
  { id: "offices", label: { en: "Offices", ar: "المكاتب" } },
  { id: "villa", label: { en: "Villa / House", ar: "الفلل والمنازل" } },
  { id: "mall", label: { en: "Mall", ar: "مراكز التسوق" } },
  { id: "shop", label: { en: "Shop", ar: "المحلات" } },
  { id: "auditorium", label: { en: "Auditorium", ar: "القاعات" } },
  { id: "pdo", label: { en: "PDO Sites", ar: "مواقع PDO" } },
];

const oman: L = { en: "Sultanate of Oman", ar: "سلطنة عُمان" };

export const projects: Project[] = [
  {
    slug: "office-qurum",
    name: { en: "Corporate Office Fit-out", ar: "تجهيز مكاتب شركة" },
    location: { en: "Qurum, Muscat", ar: "القرم، مسقط" },
    category: "offices",
    services: ["interior-design-and-turnkey", "carpentry-works", "gypsum-and-false-ceilings"],
    description: {
      en: "A complete office interior: reception counter, branded feature walls, a meeting room with bespoke joinery and timber-slat ceilings, and open work areas with linear lighting.",
      ar: "تشطيب داخلي متكامل لمكاتب: منضدة استقبال، وجدران مميزة بهوية الشركة، وقاعة اجتماعات بأعمال نجارة حسب الطلب وأسقف من الشرائح الخشبية، ومساحات عمل مفتوحة بإضاءة خطية.",
    },
    photos: 6,
  },
  {
    slug: "auditorium-qurum",
    name: { en: "Auditorium Interior", ar: "التشطيب الداخلي لقاعة" },
    location: { en: "Qurum, Muscat", ar: "القرم، مسقط" },
    category: "auditorium",
    services: ["gypsum-and-false-ceilings", "carpentry-works"],
    description: {
      en: "Wooden acoustic wall panelling and sculpted, curved gypsum ceilings with integrated downlights for a tiered auditorium.",
      ar: "تكسية جدران خشبية صوتية وأسقف جبسية منحنية بتصميم نحتي مع إضاءة مدمجة لقاعة مدرّجة.",
    },
    photos: 6,
  },
  {
    slug: "private-villa-misfa",
    name: { en: "Private Villa Joinery", ar: "أعمال نجارة لفيلا خاصة" },
    location: { en: "Misfa", ar: "المسفاة" },
    category: "villa",
    services: ["carpentry-works", "cnc-cutting"],
    description: {
      en: "Decorative CNC-cut screen panels, wardrobes and wall cladding in wood and lacquer finishes, and a feature wall panel.",
      ar: "ألواح فواصل زخرفية مقصوصة بتقنية CNC، وخزائن ملابس وتكسية جدران بتشطيبات خشبية ولامعة، ولوحة جدارية مميزة.",
    },
    photos: 3,
  },
  {
    slug: "pdo-fahud",
    name: { en: "PDO Office Fit-out", ar: "تجهيز مكاتب PDO" },
    location: { en: "Fahud", ar: "فهود" },
    client: { en: "PDO", ar: "PDO" },
    category: "pdo",
    services: ["office-furniture", "carpentry-works"],
    description: {
      en: "Workstations, meeting areas and full-height storage cabinets for PDO offices at Fahud.",
      ar: "محطات عمل ومساحات اجتماعات وخزائن تخزين بكامل الارتفاع لمكاتب PDO في فهود.",
    },
    photos: 3,
  },
  {
    slug: "shopping-centre",
    name: { en: "Shopping Centre Fit-out", ar: "تجهيز مركز تسوق" },
    location: oman,
    category: "mall",
    services: ["interior-design-and-turnkey", "gypsum-and-false-ceilings"],
    description: {
      en: "Interior fit-out works for a shopping centre, including atrium finishes, balustrades and ceiling features.",
      ar: "أعمال تشطيب داخلي لمركز تسوق، تشمل تشطيبات البهو والدرابزين وتفاصيل الأسقف.",
    },
    photos: 3,
  },
  {
    slug: "office-fit-out",
    name: { en: "Offices & Meeting Rooms", ar: "مكاتب وقاعات اجتماعات" },
    location: oman,
    category: "offices",
    services: ["office-furniture", "glass-partitions", "interior-design-and-turnkey"],
    description: {
      en: "Boardrooms, training rooms and offices with wall panelling, glass partitions, reception counters and furniture.",
      ar: "قاعات اجتماعات وتدريب ومكاتب مع تكسية جدران وقواطع زجاجية ومناضد استقبال وأثاث.",
    },
    photos: 6,
  },
  {
    slug: "auditorium-fit-out",
    name: { en: "Auditoriums & Halls", ar: "قاعات ومسارح" },
    location: oman,
    category: "auditorium",
    services: ["carpentry-works", "gypsum-and-false-ceilings"],
    description: {
      en: "Auditoriums and multipurpose halls with timber wall panelling, gypsum ceilings, lighting and tiered seating areas.",
      ar: "قاعات محاضرات وقاعات متعددة الأغراض بتكسية جدران خشبية وأسقف جبسية وإضاءة ومناطق جلوس مدرّجة.",
    },
    photos: 5,
  },
  {
    slug: "al-gurg-office",
    name: { en: "Office Boardroom", ar: "قاعة اجتماعات مكتبية" },
    location: { en: "Wadi Kabir, Muscat", ar: "الوادي الكبير، مسقط" },
    client: { en: "Al Gurg", ar: "الغرير" },
    category: "offices",
    services: ["office-furniture", "carpentry-works"],
    description: {
      en: "Boardroom joinery, including a large custom meeting table and wall panelling.",
      ar: "أعمال نجارة لقاعة اجتماعات، تشمل طاولة اجتماعات كبيرة مصنوعة حسب الطلب وتكسية جدران.",
    },
    photos: 1,
  },
  {
    slug: "al-ryan-coffee-shop",
    name: { en: "Coffee Shop Interior", ar: "التصميم الداخلي لمقهى" },
    location: oman,
    client: { en: "Al Ryan Coffee Shop", ar: "مقهى الريان" },
    category: "shop",
    services: ["carpentry-works"],
    description: {
      en: "Curved service counter, joinery and ceiling details for a coffee shop.",
      ar: "منضدة خدمة منحنية وأعمال نجارة وتفاصيل أسقف لمقهى.",
    },
    photos: 1,
  },
  {
    slug: "private-villa",
    name: { en: "Private Villa Ceilings", ar: "أسقف فيلا خاصة" },
    location: oman,
    category: "villa",
    services: ["gypsum-and-false-ceilings"],
    description: {
      en: "Decorative gypsum false ceilings with cove lighting, and gypsum wall features.",
      ar: "أسقف جبسية مستعارة زخرفية بإضاءة مخفية، وتفاصيل جدارية من الجبس.",
    },
    photos: 2,
  },
  {
    slug: "barka-pergola",
    name: { en: "Timber Pergola", ar: "مظلة خشبية" },
    location: { en: "Barka", ar: "بركاء" },
    category: "villa",
    services: ["carpentry-works"],
    description: {
      en: "An outdoor timber pergola, built and installed by our carpentry team.",
      ar: "مظلة خشبية خارجية صنعها وركّبها فريق النجارة لدينا.",
    },
    photos: 1,
  },
  {
    slug: "mall-ceilings",
    name: { en: "Mall Ceilings", ar: "أسقف مركز تسوق" },
    location: oman,
    category: "mall",
    services: ["gypsum-and-false-ceilings"],
    description: {
      en: "Gypsum and suspended grid ceilings with decorative features for a shopping mall.",
      ar: "أسقف جبسية وأسقف معلقة بشبكات مع تفاصيل زخرفية لمركز تسوق.",
    },
    photos: 2,
  },
  {
    slug: "nesto-mabelah",
    name: { en: "Hypermarket Fit-out", ar: "تجهيز هايبرماركت" },
    location: { en: "Mabelah, Muscat", ar: "المعبيلة، مسقط" },
    client: { en: "Nesto", ar: "نستو" },
    category: "shop",
    services: ["gypsum-and-false-ceilings"],
    description: {
      en: "Ceiling and interior finishing works for the Nesto hypermarket at Mabelah.",
      ar: "أعمال الأسقف والتشطيبات الداخلية لهايبرماركت نستو في المعبيلة.",
    },
    photos: 1,
  },
  {
    slug: "opera-house-oman-air",
    name: { en: "Oman Air Office", ar: "مكتب الطيران العُماني" },
    location: { en: "Opera House, Muscat", ar: "دار الأوبرا، مسقط" },
    client: { en: "Oman Air", ar: "الطيران العُماني" },
    category: "offices",
    services: ["gypsum-and-false-ceilings", "interior-design-and-turnkey"],
    description: {
      en: "Interior fit-out works for Oman Air, including gypsum ceilings and joinery.",
      ar: "أعمال تشطيب داخلي للطيران العُماني، تشمل الأسقف الجبسية وأعمال النجارة.",
    },
    photos: 1,
  },
  {
    slug: "seeb-mdo",
    name: { en: "MDO Office", ar: "مكتب MDO" },
    location: { en: "Seeb, Muscat", ar: "السيب، مسقط" },
    client: { en: "MDO", ar: "MDO" },
    category: "offices",
    services: ["gypsum-and-false-ceilings"],
    description: {
      en: "A decorative radial gypsum ceiling with integrated lighting, and interior finishing.",
      ar: "سقف جبسي زخرفي بتصميم شعاعي مع إضاءة مدمجة، وأعمال تشطيب داخلي.",
    },
    photos: 1,
  },
  {
    slug: "qurum-pdo",
    name: { en: "PDO Fit-out", ar: "تجهيز مبنى PDO" },
    location: { en: "Qurum, Muscat", ar: "القرم، مسقط" },
    client: { en: "PDO", ar: "PDO" },
    category: "pdo",
    services: ["gypsum-and-false-ceilings"],
    description: {
      en: "Gypsum and ceiling works during the fit-out of PDO premises in Qurum.",
      ar: "أعمال الجبس والأسقف ضمن تجهيز مقر PDO في القرم.",
    },
    photos: 1,
  },
  {
    slug: "nizwa-rop",
    name: { en: "ROP Auditorium", ar: "قاعة شرطة عُمان السلطانية" },
    location: { en: "Nizwa", ar: "نزوى" },
    client: { en: "Royal Oman Police (ROP)", ar: "شرطة عُمان السلطانية" },
    category: "auditorium",
    services: ["gypsum-and-false-ceilings", "carpentry-works"],
    description: {
      en: "An auditorium with timber wall panelling and gypsum ceilings.",
      ar: "قاعة محاضرات بتكسية جدران خشبية وأسقف جبسية.",
    },
    photos: 1,
  },
];

export const projectPhoto = (slug: string, n: number) => `/images/projects/${slug}-${n}.jpg`;

export function projectsForService(slug: string) {
  return projects.filter((p) => p.services.includes(slug));
}
