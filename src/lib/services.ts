import type { L } from "@/i18n/config";
import type { PhotoKey } from "./images";

/**
 * The 17 services from the company profile, grouped as in the requirements
 * document's sitemap (Products / Fit-out and finishing / Technical and site works).
 *
 * English wording follows the "Page-by-page content" table of the requirements
 * document. Known brochure copy errors are corrected ("Furnitures" ->
 * "Furniture", "Sultante" -> "Sultanate"). The Arabic text was written for this
 * build and MUST be reviewed by a native Arabic speaker before launch (the
 * requirements forbid machine translation and ask for the brochure's own
 * Arabic copy to be reused where it exists).
 */
export type ServiceGroup = "products" | "fit-out" | "technical";

export type Service = {
  slug: string;
  group: ServiceGroup;
  /** Company profile page the content comes from; undefined = no brochure page. */
  brochurePage?: number;
  name: L;
  summary: L;
  intro: L;
  body: L[];
  features: L[];
  lists?: { title: L; items: L[] }[];
  madeInOman?: boolean;
  fireResistance?: boolean;
  image: PhotoKey;
  gallery: PhotoKey[];
  /** True where the brochure has no page and Al Saif must supply content. */
  contentPending?: boolean;
};

export const serviceGroups: { id: ServiceGroup; name: L; text: L }[] = [
  {
    id: "products",
    name: { en: "Products", ar: "المنتجات" },
    text: { en: "Manufactured in our own facility and installed by our teams.", ar: "تُصنع في مصنعنا الخاص ويركّبها فريقنا." },
  },
  {
    id: "fit-out",
    name: { en: "Fit-out & Finishing", ar: "التشطيبات" },
    text: { en: "Interior fit-out and finishing by our craftsmen.", ar: "تشطيبات داخلية ينفذها حرفيونا." },
  },
  {
    id: "technical",
    name: { en: "Technical & Site Works", ar: "الأعمال الفنية والميدانية" },
    text: { en: "Supporting technical and site works for complete projects.", ar: "أعمال فنية وميدانية مساندة للمشاريع المتكاملة." },
  },
];

export const services: Service[] = [
  // ---------------- Products ----------------
  {
    slug: "wooden-doors",
    group: "products",
    brochurePage: 5,
    name: { en: "Wooden Doors", ar: "الأبواب الخشبية" },
    summary: { en: "Leading wooden door manufacturer in Oman, with fire resistance capability and certificate sticker.", ar: "الشركة الرائدة في تصنيع الأبواب الخشبية في عُمان، مع قدرة على مقاومة الحريق وملصق الشهادة." },
    intro: {
      en: "Al Saif is a leading wooden door manufacturer in Oman. Our doors are made in our own production facility and carry the Made in Oman mark.",
      ar: "شركة السيف من الشركات الرائدة في تصنيع الأبواب الخشبية في عُمان. تُصنع أبوابنا في مصنعنا الخاص وتحمل علامة صُنع في عُمان.",
    },
    body: [
      { en: "We manufacture wooden doors with fire resistance capability. Fire-rated doors are supplied with a certificate sticker.", ar: "نصنع أبواباً خشبية بقدرة على مقاومة الحريق، وتُورَّد الأبواب المقاومة للحريق مع ملصق الشهادة." },
      { en: "Our range covers fire-rated doors, panic-bar doors, entrance doors and carved doors.", ar: "تشمل مجموعتنا الأبواب المقاومة للحريق، وأبواب قضيب الطوارئ، وأبواب المداخل، والأبواب المنحوتة." },
    ],
    features: [
      { en: "Fire resistance capability", ar: "القدرة على مقاومة الحريق" },
      { en: "Certificate sticker on fire-rated doors", ar: "ملصق شهادة على الأبواب المقاومة للحريق" },
      { en: "Made in Oman", ar: "صُنع في عُمان" },
      { en: "Manufactured in our own facility", ar: "تُصنع في مصنعنا الخاص" },
    ],
    lists: [{
      title: { en: "Door types", ar: "أنواع الأبواب" },
      items: [
        { en: "Fire-rated doors", ar: "أبواب مقاومة للحريق" },
        { en: "Panic-bar doors", ar: "أبواب بقضيب طوارئ" },
        { en: "Entrance doors", ar: "أبواب المداخل" },
        { en: "Carved doors", ar: "أبواب منحوتة" },
      ],
    }],
    madeInOman: true,
    fireResistance: true,
    image: "woodenDoor",
    gallery: ["woodenDoor", "woodCarving", "carpenterBench"],
  },
  {
    slug: "glass-partition",
    group: "products",
    brochurePage: 6,
    name: { en: "Glass Partition", ar: "القواطع الزجاجية" },
    summary: { en: "Glass partitions for offices, commercial and residential spaces.", ar: "قواطع زجاجية للمكاتب والمساحات التجارية والسكنية." },
    intro: {
      en: "Our glass partitions are Made in Oman in our own facility, for offices, commercial and residential spaces.",
      ar: "قواطعنا الزجاجية مصنوعة في عُمان داخل مصنعنا الخاص، للمكاتب والمساحات التجارية والسكنية.",
    },
    body: [
      { en: "We manufacture and install glass partition systems with a range of profiles, from double glass frames to invisible frames under the ceiling and under the flooring.", ar: "نصنّع ونركّب أنظمة القواطع الزجاجية بمجموعة من المقاطع، من إطارات الزجاج المزدوج إلى الإطارات المخفية تحت السقف وتحت الأرضية." },
    ],
    features: [
      { en: "Made in Oman in our own facility", ar: "صُنع في عُمان في مصنعنا الخاص" },
      { en: "Offices, commercial and residential", ar: "للمكاتب والمساحات التجارية والسكنية" },
      { en: "10 mm and 12 mm glass", ar: "زجاج بسماكة ١٠ و١٢ مم" },
      { en: "Supply and installation", ar: "توريد وتركيب" },
    ],
    lists: [{
      title: { en: "Profiles", ar: "المقاطع" },
      items: [
        { en: "Double glass frame 10/12 mm", ar: "إطار زجاج مزدوج ١٠/١٢ مم" },
        { en: "Glass door frame 10/12 mm", ar: "إطار باب زجاجي ١٠/١٢ مم" },
        { en: "Invisible frame under ceiling", ar: "إطار مخفي تحت السقف" },
        { en: "Invisible frame under flooring", ar: "إطار مخفي تحت الأرضية" },
      ],
    }],
    madeInOman: true,
    image: "glassPartition",
    gallery: ["glassPartition", "glassCorridor", "officeWarm"],
  },
  {
    slug: "office-furniture",
    group: "products",
    brochurePage: 4,
    name: { en: "Office Furniture", ar: "الأثاث المكتبي" },
    summary: { en: "Modern office, collaborative workspace and home office solutions.", ar: "حلول للمكاتب الحديثة ومساحات العمل المشتركة والمكاتب المنزلية." },
    intro: { en: "Office furniture for modern offices, collaborative workspaces and home offices.", ar: "أثاث مكتبي للمكاتب الحديثة ومساحات العمل المشتركة والمكاتب المنزلية." },
    body: [
      { en: "Our desk and workstation collections come in four colour themes, so a whole workspace can be furnished in one consistent style.", ar: "تتوفر مجموعات المكاتب ومحطات العمل لدينا بأربعة ألوان، ليُؤثَّث مكان العمل بأسلوب واحد متناسق." },
    ],
    features: [
      { en: "Modern office solutions", ar: "حلول المكاتب الحديثة" },
      { en: "Collaborative workspace solutions", ar: "حلول مساحات العمل المشتركة" },
      { en: "Home office solutions", ar: "حلول المكاتب المنزلية" },
      { en: "Four colour-themed collections", ar: "أربع مجموعات بألوان مختلفة" },
    ],
    image: "officeWarm",
    gallery: ["officeWarm", "officeOpen", "glassCorridor"],
  },
  {
    slug: "kitchen-cabinets",
    group: "products",
    brochurePage: 7,
    name: { en: "Kitchen Cabinets", ar: "خزائن المطابخ" },
    summary: { en: "Manufacture and installation of kitchen cabinets, tailored to each client.", ar: "تصنيع وتركيب خزائن المطابخ حسب احتياجات كل عميل." },
    intro: { en: "We manufacture and install kitchen cabinets, tailored to each client.", ar: "نصنع خزائن المطابخ ونركّبها حسب احتياجات كل عميل." },
    body: [
      { en: "Every kitchen is produced for the client's space and requirements, then installed by our own team.", ar: "يُنتَج كل مطبخ وفق مساحة العميل ومتطلباته، ثم يركّبه فريقنا." },
    ],
    features: [
      { en: "Manufacture and installation", ar: "التصنيع والتركيب" },
      { en: "Tailored to each client", ar: "مصمم حسب كل عميل" },
      { en: "Made to measure", ar: "حسب المقاس" },
    ],
    image: "kitchenIsland",
    gallery: ["kitchenIsland", "kitchenGrey", "kitchenWhite"],
  },
  {
    slug: "reception-tables",
    group: "products",
    brochurePage: 7,
    name: { en: "Reception Tables", ar: "طاولات الاستقبال" },
    summary: { en: "Six reception table collections for offices and commercial spaces.", ar: "ست مجموعات من طاولات الاستقبال للمكاتب والمساحات التجارية." },
    intro: { en: "Reception tables in six collections, from modern minimalist to modular designs.", ar: "طاولات استقبال في ست مجموعات، من التصاميم العصرية البسيطة إلى التصاميم المعيارية." },
    body: [
      { en: "Choose the collection that suits your reception area, or ask us for a made-to-measure design.", ar: "اختر المجموعة التي تناسب منطقة الاستقبال لديك، أو اطلب منا تصميماً حسب المقاس." },
    ],
    features: [
      { en: "Six collections", ar: "ست مجموعات" },
      { en: "Made-to-measure options", ar: "خيارات حسب المقاس" },
      { en: "Supply and installation", ar: "توريد وتركيب" },
    ],
    lists: [{
      title: { en: "Collections", ar: "المجموعات" },
      items: [
        { en: "Modern Minimalist", ar: "عصرية بسيطة" },
        { en: "Glass-Top", ar: "بسطح زجاجي" },
        { en: "Wood", ar: "خشبية" },
        { en: "Space-Saving", ar: "موفّرة للمساحة" },
        { en: "Tech-Integrated", ar: "مزوّدة بالتقنيات" },
        { en: "Modular", ar: "معيارية" },
      ],
    }],
    image: "receptionLobby",
    gallery: ["receptionLobby", "receptionMarble", "officeOpen"],
  },
  {
    slug: "window-curtains-and-folds",
    group: "products",
    brochurePage: 14,
    name: { en: "Window Curtains & Folds", ar: "ستائر النوافذ والطيات" },
    summary: { en: "Curtains and blinds, supplied and fitted.", ar: "الستائر والستائر الشرائحية، توريد وتركيب." },
    intro: { en: "We supply and fit curtains and blinds for homes and offices.", ar: "نورّد ونركّب الستائر والستائر الشرائحية للمنازل والمكاتب." },
    body: [
      { en: "Window curtains and folds are measured, supplied and fitted by our team.", ar: "يتولى فريقنا أخذ المقاسات وتوريد ستائر النوافذ والطيات وتركيبها." },
    ],
    features: [
      { en: "Curtains", ar: "الستائر" },
      { en: "Blinds", ar: "الستائر الشرائحية" },
      { en: "Supplied and fitted", ar: "توريد وتركيب" },
    ],
    image: "curtainsBeige",
    gallery: ["curtainsBeige", "curtainsSheer", "livingRoom"],
  },

  // ---------------- Fit-out & Finishing ----------------
  {
    slug: "interior-designs",
    group: "fit-out",
    name: { en: "Interior Designs", ar: "التصميم الداخلي" },
    summary: { en: "Interior design as part of our turnkey interiors service.", ar: "التصميم الداخلي ضمن خدمة التشطيبات الداخلية المتكاملة." },
    intro: { en: "Interior design as part of our turnkey interiors service, from concept to installation.", ar: "التصميم الداخلي ضمن خدمة التشطيبات المتكاملة، من الفكرة حتى التركيب." },
    body: [
      { en: "Because our joinery is designed and manufactured in-house, the design, production and installation of an interior can be handled by one team.", ar: "ولأننا نصمم منتجات النجارة ونصنعها في مصنعنا، يمكن لفريق واحد أن يتولى تصميم المساحة وإنتاجها وتركيبها." },
    ],
    features: [
      { en: "Part of our turnkey interiors service", ar: "جزء من خدمة التشطيبات المتكاملة" },
      { en: "Designed and manufactured in-house", ar: "تصميم وتصنيع داخلي" },
      { en: "Residential and commercial spaces", ar: "مساحات سكنية وتجارية" },
    ],
    image: "loungeInterior",
    gallery: ["loungeInterior", "livingSofa", "modernLiving"],
    contentPending: true,
  },
  {
    slug: "gypsum-work",
    group: "fit-out",
    brochurePage: 8,
    name: { en: "Gypsum Work", ar: "أعمال الجبس" },
    summary: { en: "Gypsum walls, ceilings and decorative features.", ar: "جدران وأسقف وعناصر زخرفية من الجبس." },
    intro: { en: "Gypsum work for walls, ceilings and decorative features.", ar: "أعمال الجبس للجدران والأسقف والعناصر الزخرفية." },
    body: [
      { en: "Our gypsum projects include private villas and malls, Nesto Mabelah, the Opera House for Oman Air, Qurum PDO, SEEB MDO and Nizwa ROP.", ar: "تشمل مشاريعنا في أعمال الجبس فللاً خاصة ومراكز تسوق، ونستو المعبيلة، ودار الأوبرا للطيران العُماني، وPDO القرم، وMDO السيب، وشرطة عُمان السلطانية في نزوى." },
    ],
    features: [
      { en: "Gypsum walls", ar: "جدران جبسية" },
      { en: "Gypsum ceilings", ar: "أسقف جبسية" },
      { en: "Decorative features", ar: "عناصر زخرفية" },
    ],
    image: "ceilingOrnate",
    gallery: ["ceilingOrnate", "ceilingCoffered", "receptionLobby"],
  },
  {
    slug: "false-ceiling",
    group: "fit-out",
    name: { en: "False Ceiling", ar: "الأسقف المستعارة" },
    summary: { en: "False ceiling works as part of interior fit-out.", ar: "أعمال الأسقف المستعارة ضمن التشطيبات الداخلية." },
    intro: { en: "False ceiling works delivered alongside our gypsum work and interior fit-out.", ar: "أعمال الأسقف المستعارة تُنفَّذ مع أعمال الجبس والتشطيبات الداخلية." },
    body: [
      { en: "False ceilings are installed by our gypsum and fit-out teams as part of complete interior projects.", ar: "يركّب فريق الجبس والتشطيبات لدينا الأسقف المستعارة ضمن المشاريع الداخلية المتكاملة." },
    ],
    features: [
      { en: "Delivered with gypsum and fit-out works", ar: "تُنفَّذ مع أعمال الجبس والتشطيبات" },
      { en: "Offices, commercial and residential spaces", ar: "المكاتب والمساحات التجارية والسكنية" },
    ],
    image: "ceilingCoffered",
    gallery: ["ceilingCoffered", "ceilingOrnate", "officeOpen"],
    contentPending: true,
  },
  {
    slug: "carpentry-work",
    group: "fit-out",
    brochurePage: 9,
    name: { en: "Carpentry Work", ar: "أعمال النجارة" },
    summary: { en: "Bespoke furniture and woodwork.", ar: "أثاث وأعمال خشبية حسب الطلب." },
    intro: { en: "Bespoke furniture and woodwork made in our own workshop.", ar: "أثاث وأعمال خشبية حسب الطلب تُصنع في ورشتنا." },
    body: [
      { en: "Our carpentry projects include Misfa villas, the Barka Pergola, PDO Oman Faudh, the Al Gurg Office at Wadi Kabir and the Al Ryan Coffee Shop.", ar: "تشمل مشاريع النجارة لدينا فلل المسفاة، ومظلة بركاء، وPDO عُمان فهود، ومكتب الغرير في الوادي الكبير، ومقهى الريان." },
    ],
    features: [
      { en: "Bespoke furniture", ar: "أثاث حسب الطلب" },
      { en: "Woodwork", ar: "أعمال خشبية" },
      { en: "Pergolas", ar: "مظلات خشبية" },
      { en: "Office and retail joinery", ar: "نجارة المكاتب والمحلات" },
    ],
    image: "carpenterBench",
    gallery: ["carpenterBench", "pergola", "workshopSaw"],
  },
  {
    slug: "cnc-work",
    group: "fit-out",
    brochurePage: 13,
    name: { en: "CNC Work", ar: "أعمال CNC" },
    summary: { en: "Precision CNC cutting for complex designs.", ar: "قص دقيق بتقنية CNC للتصاميم المعقدة." },
    intro: { en: "Precision CNC cutting for complex designs.", ar: "قص دقيق بتقنية CNC للتصاميم المعقدة." },
    body: [
      { en: "We produce CNC-cut screens, wall panels, signs and perforated panels.", ar: "ننتج بتقنية CNC الحواجز الزخرفية وألواح الجدران واللافتات والألواح المثقّبة." },
    ],
    features: [
      { en: "Precision cutting", ar: "قص دقيق" },
      { en: "Complex designs", ar: "تصاميم معقدة" },
    ],
    lists: [{
      title: { en: "Applications", ar: "الاستخدامات" },
      items: [
        { en: "Screens", ar: "حواجز زخرفية" },
        { en: "Wall panels", ar: "ألواح الجدران" },
        { en: "Signs", ar: "لافتات" },
        { en: "Perforated panels", ar: "ألواح مثقّبة" },
      ],
    }],
    image: "woodCarving",
    gallery: ["woodCarving", "timberSlats", "woodTiles"],
  },
  {
    slug: "flooring",
    group: "fit-out",
    brochurePage: 14,
    name: { en: "Flooring", ar: "الأرضيات" },
    summary: { en: "A wide selection of flooring, expertly installed.", ar: "تشكيلة واسعة من الأرضيات بتركيب احترافي." },
    intro: { en: "A wide selection of flooring, expertly installed.", ar: "تشكيلة واسعة من الأرضيات بتركيب احترافي." },
    body: [
      { en: "Flooring is supplied and installed by our team as part of a fit-out or as a stand-alone service.", ar: "يورّد فريقنا الأرضيات ويركّبها ضمن مشاريع التشطيب أو كخدمة مستقلة." },
    ],
    features: [
      { en: "Wide selection", ar: "تشكيلة واسعة" },
      { en: "Expert installation", ar: "تركيب احترافي" },
    ],
    image: "floorParquet",
    gallery: ["floorParquet", "floorPlanks", "loungeInterior"],
  },

  // ---------------- Technical & Site Works ----------------
  {
    slug: "toughened-glass",
    group: "technical",
    brochurePage: 11,
    name: { en: "Toughened Glass", ar: "الزجاج المقسّى" },
    summary: { en: "Safety glass installations for various applications.", ar: "تركيب زجاج الأمان لمختلف الاستخدامات." },
    intro: { en: "Safety glass installations for various applications.", ar: "تركيب زجاج الأمان لمختلف الاستخدامات." },
    body: [
      { en: "We install toughened safety glass for a range of interior and building applications.", ar: "نركّب زجاج الأمان المقسّى لمجموعة من الاستخدامات الداخلية وفي المباني." },
    ],
    features: [
      { en: "Safety glass", ar: "زجاج أمان" },
      { en: "Various applications", ar: "استخدامات متعددة" },
      { en: "Supply and installation", ar: "توريد وتركيب" },
    ],
    image: "glassAtrium",
    gallery: ["glassAtrium", "glassCorridor", "staircase"],
  },
  {
    slug: "steel-and-aluminium-fabrication",
    group: "technical",
    brochurePage: 11,
    name: { en: "Steel & Aluminium Fabrication", ar: "أعمال الحديد والألمنيوم" },
    summary: { en: "Structural and decorative fabrication: welding, stairs and framing.", ar: "تصنيع إنشائي وزخرفي: لحام وسلالم وهياكل." },
    intro: { en: "Structural and decorative steel and aluminium fabrication.", ar: "تصنيع إنشائي وزخرفي من الحديد والألمنيوم." },
    body: [
      { en: "Our fabrication work includes welding, stairs and framing.", ar: "تشمل أعمال التصنيع لدينا اللحام والسلالم والهياكل." },
    ],
    features: [
      { en: "Structural fabrication", ar: "تصنيع إنشائي" },
      { en: "Decorative fabrication", ar: "تصنيع زخرفي" },
    ],
    lists: [{
      title: { en: "Works", ar: "الأعمال" },
      items: [
        { en: "Welding", ar: "اللحام" },
        { en: "Stairs", ar: "السلالم" },
        { en: "Framing", ar: "الهياكل" },
      ],
    }],
    image: "steelFrame",
    gallery: ["steelFrame", "staircase", "siteWorks"],
  },
  {
    slug: "electrical",
    group: "technical",
    brochurePage: 12,
    name: { en: "Electrical", ar: "الأعمال الكهربائية" },
    summary: { en: "Electrical installations, repairs and maintenance.", ar: "التمديدات الكهربائية والإصلاح والصيانة." },
    intro: { en: "Electrical installations, repairs and maintenance.", ar: "التمديدات الكهربائية والإصلاح والصيانة." },
    body: [
      { en: "Electrical works can be delivered on their own or as part of a fit-out project.", ar: "يمكن تنفيذ الأعمال الكهربائية بشكل مستقل أو ضمن مشروع تشطيب." },
    ],
    features: [
      { en: "Installations", ar: "التمديدات" },
      { en: "Repairs", ar: "الإصلاح" },
      { en: "Maintenance", ar: "الصيانة" },
    ],
    image: "networkCabling",
    gallery: ["networkCabling", "serverRoom", "officeOpen"],
  },
  {
    slug: "data-networking",
    group: "technical",
    brochurePage: 12,
    name: { en: "Data Networking", ar: "شبكات البيانات" },
    summary: { en: "Networking for homes and businesses.", ar: "شبكات البيانات للمنازل والشركات." },
    intro: { en: "Data networking for homes and businesses.", ar: "شبكات البيانات للمنازل والشركات." },
    body: [
      { en: "We install access control, CCTV, cabling and server racks.", ar: "نركّب أنظمة التحكم في الدخول وكاميرات المراقبة والكابلات وخزائن الخوادم." },
    ],
    features: [{ en: "Homes and businesses", ar: "المنازل والشركات" }],
    lists: [{
      title: { en: "Systems", ar: "الأنظمة" },
      items: [
        { en: "Access control", ar: "التحكم في الدخول" },
        { en: "CCTV", ar: "كاميرات المراقبة" },
        { en: "Cabling", ar: "الكابلات" },
        { en: "Server racks", ar: "خزائن الخوادم" },
      ],
    }],
    image: "serverRoom",
    gallery: ["serverRoom", "networkCabling", "officeWarm"],
  },
  {
    slug: "civil-and-maintenance",
    group: "technical",
    brochurePage: 10,
    name: { en: "Civil & Maintenance", ar: "الأعمال المدنية والصيانة" },
    summary: { en: "Construction and maintenance with attention to detail.", ar: "أعمال البناء والصيانة مع الاهتمام بالتفاصيل." },
    intro: { en: "Construction and maintenance work, carried out with attention to detail.", ar: "أعمال البناء والصيانة، تُنفَّذ مع الاهتمام بأدق التفاصيل." },
    body: [
      { en: "Our civil teams support fit-out projects on site and carry out ongoing maintenance.", ar: "تدعم فرقنا المدنية مشاريع التشطيب في الموقع وتنفذ أعمال الصيانة المستمرة." },
    ],
    features: [
      { en: "Construction", ar: "البناء" },
      { en: "Maintenance", ar: "الصيانة" },
      { en: "Attention to detail", ar: "الاهتمام بالتفاصيل" },
    ],
    image: "siteWorks",
    gallery: ["siteWorks", "steelFrame", "workshopSaw"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function servicesInGroup(group: ServiceGroup) {
  return services.filter((s) => s.group === group);
}
