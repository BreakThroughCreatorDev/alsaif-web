import type { L } from "@/i18n/config";
import type { PhotoKey } from "./images";

/**
 * The 15 services, in 3 groups (Products / Fit-out and finishing / Technical
 * and site works).
 *
 * English wording comes from the client's "Website Content" document
 * (Nov 2026), with only obvious typos corrected. Each service has an intro
 * paragraph and four feature bullets. The Arabic text was written for this
 * build and MUST still be reviewed by a native Arabic speaker before launch.
 */
export type ServiceGroup = "products" | "fit-out" | "technical";

export type Service = {
  slug: string;
  group: ServiceGroup;
  /** Company profile page the content comes from; undefined = no brochure page. */
  brochurePage?: number;
  name: L;
  /** One short sentence, used on cards. */
  summary: L;
  /** The service description paragraph. */
  intro: L;
  body: L[];
  features: L[];
  lists?: { title: L; items: L[] }[];
  madeInOman?: boolean;
  fireResistance?: boolean;
  image: PhotoKey;
  gallery: PhotoKey[];
  /** Technical drawing shown in full (not cropped) below the features. */
  drawing?: { src: string; width: number; height: number; title: L; alt: L };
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
    summary: {
      en: "Leading wooden door manufacturer in Oman, with fire-rated doors made to your size.",
      ar: "من الشركات الرائدة في تصنيع الأبواب الخشبية في عُمان، مع أبواب مقاومة للحريق حسب المقاس.",
    },
    intro: {
      en: "We are one of the leading wooden door manufacturers in Oman. Every door is made in our own facility to your size, style and finish. Our doors offer fire resistance, and each certified door is supplied with a fire resistance certificate sticker for safety compliance.",
      ar: "نحن من الشركات الرائدة في تصنيع الأبواب الخشبية في عُمان. يُصنع كل باب في مصنعنا الخاص وفق المقاس والطراز والتشطيب الذي تختاره. تتميز أبوابنا بمقاومة الحريق، ويُورَّد كل باب معتمد مع ملصق شهادة مقاومة الحريق لضمان الالتزام بمتطلبات السلامة.",
    },
    body: [],
    features: [
      { en: "Fire-rated doors with certificate sticker", ar: "أبواب مقاومة للحريق مع ملصق الشهادة" },
      { en: "Internal, main entrance and office doors", ar: "أبواب داخلية وأبواب مداخل رئيسية وأبواب مكاتب" },
      { en: "Flush, panelled, veneered, laminated and painted finishes", ar: "تشطيبات مسطحة ومكسوّة بالحشوات وبالقشرة الخشبية وبالرقائق ومدهونة" },
      { en: "Door frames, architraves and ironmongery fitting", ar: "تركيب حلوق الأبواب والبراويز والإكسسوارات المعدنية" },
    ],
    fireResistance: true,
    image: "woodenDoor",
    gallery: ["woodenDoor", "doorCollection", "doorPanels", "doorMosaic", "fireDoor", "fireDoorDouble"],
  },
  {
    slug: "kitchen-cabinets",
    group: "products",
    brochurePage: 7,
    name: { en: "Kitchen Cabinets", ar: "خزائن المطابخ" },
    summary: {
      en: "High-quality kitchen cabinets, designed, made and installed to suit your space.",
      ar: "خزائن مطابخ عالية الجودة، نصممها ونصنعها ونركّبها بما يناسب مساحتك.",
    },
    intro: {
      en: "The kitchen is the heart of every home. We design, manufacture and install high-quality kitchen cabinets, crafted with attention to detail and tailored to your space, style and daily routine.",
      ar: "المطبخ قلب كل منزل. نصمم خزائن المطابخ عالية الجودة ونصنعها ونركّبها، مع عناية بأدق التفاصيل وبما يتناسب مع مساحتك وذوقك وروتينك اليومي.",
    },
    body: [],
    features: [
      { en: "Custom layouts to make the most of every space", ar: "تصاميم مخصصة للاستفادة من كل مساحة" },
      { en: "Wide choice of finishes, colours, handles and worktops", ar: "خيارات واسعة من التشطيبات والألوان والمقابض وأسطح العمل" },
      { en: "Durable materials and quality hardware", ar: "خامات متينة وإكسسوارات عالية الجودة" },
      { en: "Supply and installation by our own team", ar: "توريد وتركيب بواسطة فريقنا" },
    ],
    image: "kitchen1",
    gallery: ["kitchen1", "kitchen2", "kitchen3", "kitchen4", "kitchen5", "kitchen6"],
  },
  {
    slug: "office-furniture",
    group: "products",
    brochurePage: 4,
    name: { en: "Office Furniture", ar: "الأثاث المكتبي" },
    summary: {
      en: "Comfortable, durable and professional furniture for offices and home offices.",
      ar: "أثاث مريح ومتين وبمظهر احترافي للمكاتب والمكاتب المنزلية.",
    },
    intro: {
      en: "Whether you are furnishing a modern office, a collaborative workspace or a home office, we provide furniture that is comfortable, durable and professional in appearance.",
      ar: "سواء كنت تؤثث مكتباً عصرياً أو مساحة عمل مشتركة أو مكتباً منزلياً، نوفر لك أثاثاً مريحاً ومتيناً بمظهر احترافي.",
    },
    body: [],
    features: [
      { en: "Workstations, executive desks and meeting tables", ar: "محطات عمل ومكاتب تنفيذية وطاولات اجتماعات" },
      { en: "Reception counters and front desks", ar: "منصات ومكاتب الاستقبال" },
      { en: "Storage units, cabinets and shelving", ar: "وحدات تخزين وخزائن ورفوف" },
      { en: "Made to measure to suit your layout and brand", ar: "حسب المقاس بما يناسب مخطط مكتبك وهويتك التجارية" },
    ],
    image: "office1",
    gallery: ["office1", "office2", "office3", "office4", "office5", "office6"],
  },
  {
    slug: "glass-partitions",
    group: "products",
    brochurePage: 6,
    name: { en: "Glass Partitions", ar: "القواطع الزجاجية" },
    summary: {
      en: "Custom glass partitions, made in our own facility, for bright, open spaces.",
      ar: "قواطع زجاجية حسب الطلب، تُصنع في مصنعنا الخاص، لمساحات مشرقة ومفتوحة.",
    },
    intro: {
      en: "All our glass partitions are manufactured in our own facility in the Sultanate of Oman. Our custom glass solutions create bright, open and modern spaces while keeping privacy where you need it.",
      ar: "تُصنع جميع قواطعنا الزجاجية في مصنعنا الخاص في سلطنة عُمان. تمنحك حلولنا الزجاجية المخصصة مساحات مشرقة ومفتوحة وعصرية، مع الحفاظ على الخصوصية حيث تحتاج إليها.",
    },
    body: [],
    features: [
      { en: "Office cabins, meeting rooms and partition walls", ar: "غرف مكتبية وقاعات اجتماعات وجدران فاصلة" },
      { en: "Frameless and framed systems", ar: "أنظمة بإطارات وبدون إطارات" },
      { en: "Frosted, tinted and decorative film options", ar: "خيارات الزجاج المصنفر والملوّن والأفلام الزخرفية" },
      { en: "For offices, commercial premises and homes", ar: "للمكاتب والمنشآت التجارية والمنازل" },
    ],
    image: "glass1",
    gallery: ["glass1", "glass2", "glass3", "glass4", "glass5", "glass6"],
    drawing: {
      src: "/images/glass/glass-partition-profiles.jpg",
      width: 2046,
      height: 941,
      title: { en: "Our glass partition system", ar: "نظام القواطع الزجاجية لدينا" },
      alt: {
        en: "Al Saif glass partition profiles: double glass frames, glass door frames and invisible frames under ceiling and floor, for 10 mm or 12 mm glass",
        ar: "مقاطع القواطع الزجاجية من السيف: إطارات زجاج مزدوج، وإطارات أبواب زجاجية، وإطارات مخفية تحت السقف والأرضية، لزجاج بسماكة 10 أو 12 ملم",
      },
    },
  },
  {
    slug: "cnc-cutting",
    group: "products",
    brochurePage: 13,
    name: { en: "CNC Cutting", ar: "القص بتقنية CNC" },
    summary: {
      en: "Precise CNC cutting for complex, intricate designs with high accuracy.",
      ar: "قص دقيق بتقنية CNC للتصاميم المعقدة والمفصّلة بدقة عالية.",
    },
    intro: {
      en: "We offer precise and versatile CNC cutting for a wide range of design and manufacturing needs. Our modern CNC machines handle complex, intricate cuts with high accuracy, and our skilled technicians ensure every piece meets the exact specification.",
      ar: "نقدم خدمات قص دقيقة ومتنوعة بتقنية CNC لمجموعة واسعة من احتياجات التصميم والتصنيع. تنفذ آلات CNC الحديثة لدينا القطع المعقدة والمفصّلة بدقة عالية، ويحرص فنيونا المهرة على مطابقة كل قطعة للمواصفات المطلوبة تماماً.",
    },
    body: [],
    features: [
      { en: "Decorative screens, panels and patterns", ar: "حواجز وألواح ونقوش زخرفية" },
      { en: "Precision-cut components for furniture and joinery", ar: "قطع دقيقة للأثاث وأعمال النجارة" },
      { en: "Signage, lettering and feature walls", ar: "لافتات وحروف وجدران مميزة" },
      { en: "Repeatable accuracy for large production runs", ar: "دقة ثابتة في دفعات الإنتاج الكبيرة" },
    ],
    image: "woodCarving",
    gallery: ["woodCarving", "timberSlats", "woodTiles"],
  },

  // ---------------- Fit-out & Finishing ----------------
  {
    slug: "interior-design-and-turnkey",
    group: "fit-out",
    name: { en: "Interior Design & Turnkey Fit-Out", ar: "التصميم الداخلي والتشطيبات المتكاملة" },
    summary: {
      en: "One team for your whole interior, from design concept to final handover.",
      ar: "فريق واحد لمشروعك الداخلي بالكامل، من فكرة التصميم حتى التسليم النهائي.",
    },
    intro: {
      en: "Leave the whole project to one trusted team. We manage your interior from the first design concept through manufacturing, installation and final handover. Our interior designer and coordinator plans every detail, and our in-house teams carry out the work. You get one point of contact, one schedule and one standard of quality.",
      ar: "اترك المشروع بأكمله لفريق واحد موثوق. ندير مشروعك الداخلي من فكرة التصميم الأولى مروراً بالتصنيع والتركيب وحتى التسليم النهائي. يخطط مصممنا الداخلي ومنسق المشروع لكل التفاصيل، وتنفذ فرقنا الداخلية الأعمال. ستتعامل مع جهة تواصل واحدة، وجدول زمني واحد، ومعيار جودة واحد.",
    },
    body: [],
    features: [
      { en: "Space planning, layouts and 3D concepts", ar: "تخطيط المساحات والمخططات والتصاميم ثلاثية الأبعاد" },
      { en: "Material, colour and finish selection", ar: "اختيار الخامات والألوان والتشطيبات" },
      { en: "Full coordination of joinery, ceilings, flooring, glass, electrical and networking", ar: "تنسيق كامل لأعمال النجارة والأسقف والأرضيات والزجاج والكهرباء والشبكات" },
      { en: "Offices, shops, showrooms, villas and apartments", ar: "المكاتب والمحلات وصالات العرض والفلل والشقق" },
    ],
    image: "loungeInterior",
    gallery: ["loungeInterior", "livingSofa", "modernLiving"],
  },
  {
    slug: "carpentry-works",
    group: "fit-out",
    brochurePage: 9,
    name: { en: "Carpentry Works", ar: "أعمال النجارة" },
    summary: {
      en: "Bespoke furniture and intricate woodwork, made with precision and creativity.",
      ar: "أثاث حسب الطلب وأعمال خشبية دقيقة، تُنفَّذ بإتقان وإبداع.",
    },
    intro: {
      en: "From bespoke furniture to intricate woodwork, our craftsmen bring precision and creativity to every piece.",
      ar: "من الأثاث المصنوع حسب الطلب إلى الأعمال الخشبية الدقيقة، يضفي حرفيونا الإتقان والإبداع على كل قطعة.",
    },
    body: [],
    features: [
      { en: "Wardrobes, built-in units and wall panelling", ar: "خزائن ملابس ووحدات مدمجة وتكسيات جدارية" },
      { en: "TV units, display shelves and decorative features", ar: "وحدات تلفاز ورفوف عرض وعناصر زخرفية" },
      { en: "Skirting, cladding and custom trims", ar: "وزرات وتكسيات وحواف حسب الطلب" },
      { en: "Repairs and modifications to existing woodwork", ar: "إصلاح الأعمال الخشبية القائمة وتعديلها" },
    ],
    image: "carpentry1",
    gallery: ["carpentry1", "carpentry2", "carpentry3"],
  },
  {
    slug: "gypsum-and-false-ceilings",
    group: "fit-out",
    brochurePage: 8,
    name: { en: "Gypsum Work & False Ceilings", ar: "أعمال الجبس والأسقف المستعارة" },
    summary: {
      en: "Gypsum walls, false ceilings and decorative features for better interiors.",
      ar: "جدران جبسية وأسقف مستعارة وعناصر زخرفية لمساحات داخلية أجمل.",
    },
    intro: {
      en: "Improve both the look and the function of your interiors with quality gypsum installations for walls, ceilings and decorative features.",
      ar: "حسّن مظهر مساحاتك الداخلية ووظيفتها معاً بأعمال جبس عالية الجودة للجدران والأسقف والعناصر الزخرفية.",
    },
    body: [],
    features: [
      { en: "Gypsum false ceilings and bulkheads", ar: "أسقف جبسية مستعارة وحواف سقفية جبسية" },
      { en: "Gypsum partition walls", ar: "جدران فاصلة من الجبس" },
      { en: "Cove lighting details and decorative cornices", ar: "تفاصيل الإضاءة المخفية والكرانيش الزخرفية" },
      { en: "Suspended grid ceilings for offices", ar: "أسقف معلّقة شبكية للمكاتب" },
    ],
    image: "gypsumAuditorium",
    gallery: ["gypsumAuditorium", "gypsumOffice", "gypsumReception"],
  },
  {
    slug: "flooring",
    group: "fit-out",
    brochurePage: 14,
    name: { en: "Flooring", ar: "الأرضيات" },
    summary: {
      en: "A wide selection of flooring, professionally installed for durability and style.",
      ar: "تشكيلة واسعة من الأرضيات بتركيب احترافي يجمع المتانة والأناقة.",
    },
    intro: {
      en: "Give your space a lasting finish with our wide selection of flooring, professionally installed for durability and style.",
      ar: "امنح مساحتك تشطيباً يدوم مع تشكيلتنا الواسعة من الأرضيات، بتركيب احترافي يجمع المتانة والأناقة.",
    },
    body: [],
    features: [
      { en: "Vinyl, laminate and wooden flooring", ar: "أرضيات الفينيل واللامينيت والخشب" },
      { en: "Carpet and carpet tiles", ar: "السجاد وبلاط السجاد" },
      { en: "Tiling and skirting", ar: "التبليط والوزرات" },
      { en: "Floor preparation and levelling", ar: "تجهيز الأرضيات وتسويتها" },
    ],
    image: "floorParquet",
    gallery: ["floorParquet", "floorPlanks", "loungeInterior"],
  },
  {
    slug: "curtains-and-blinds",
    group: "fit-out",
    brochurePage: 14,
    name: { en: "Window Curtains & Blinds", ar: "ستائر النوافذ والستائر الشرائحية" },
    summary: {
      en: "Elegant, made-to-measure curtains and blinds for homes and offices.",
      ar: "ستائر أنيقة وستائر شرائحية حسب المقاس للمنازل والمكاتب.",
    },
    intro: {
      en: "Add the perfect finishing touch to your windows with our elegant curtain and blind solutions, made to measure for homes and offices.",
      ar: "أضف اللمسة الأخيرة المثالية إلى نوافذك مع حلولنا الأنيقة من الستائر والستائر الشرائحية، المصممة حسب المقاس للمنازل والمكاتب.",
    },
    body: [],
    features: [
      { en: "Curtains and sheers", ar: "ستائر قماشية وستائر شفافة" },
      { en: "Roller, vertical and Venetian blinds", ar: "ستائر رول وعمودية وفينيسية" },
      { en: "Blackout and sun-control options", ar: "خيارات التعتيم والحماية من الشمس" },
      { en: "Measurement and installation included", ar: "أخذ المقاسات والتركيب مشمولان" },
    ],
    image: "curtainsBeige",
    gallery: ["curtainsBeige", "curtainsSheer", "livingRoom"],
  },

  // ---------------- Technical & Site Works ----------------
  {
    slug: "toughened-glass",
    group: "technical",
    brochurePage: 11,
    name: { en: "Toughened Glass", ar: "الزجاج المقسّى" },
    summary: {
      en: "Safe, sophisticated toughened glass, supplied and installed for many uses.",
      ar: "زجاج مقسّى آمن وأنيق، نورّده ونركّبه لاستخدامات متعددة.",
    },
    intro: {
      en: "Toughened glass combines safety with a clean, sophisticated look. We supply and install high-quality toughened glass for many uses.",
      ar: "يجمع الزجاج المقسّى بين الأمان والمظهر الأنيق الراقي. نورّد ونركّب زجاجاً مقسّى عالي الجودة لاستخدامات متعددة.",
    },
    body: [],
    features: [
      { en: "Glass doors and shopfronts", ar: "أبواب زجاجية وواجهات المحلات" },
      { en: "Shower enclosures and bathroom glass", ar: "كبائن الاستحمام وزجاج الحمّامات" },
      { en: "Balustrades and railings", ar: "الدرابزينات والحواجز" },
      { en: "Table tops, shelves and splashbacks", ar: "أسطح الطاولات والرفوف وواقيات الجدران" },
    ],
    image: "glassAtrium",
    gallery: ["glassAtrium", "glassCorridor", "staircase"],
  },
  {
    slug: "steel-and-aluminium-fabrication",
    group: "technical",
    brochurePage: 11,
    name: { en: "Steel & Aluminium Fabrication", ar: "أعمال الحديد والألمنيوم" },
    summary: {
      en: "Steel and aluminium fabrication and ACP cladding, from structural to decorative.",
      ar: "تصنيع الحديد والألمنيوم وتكسيات ACP، من الأعمال الإنشائية إلى الزخرفية.",
    },
    intro: {
      en: "From structural support to decorative elements, our fabrication services offer strength, durability and design flexibility. We also supply and install aluminium composite panelling (ACP) for internal and external walls.",
      ar: "من الدعامات الإنشائية إلى العناصر الزخرفية، تجمع خدمات التصنيع لدينا بين القوة والمتانة ومرونة التصميم. كما نورّد ونركّب ألواح الألمنيوم المركّبة (ACP) للجدران الداخلية والخارجية.",
    },
    body: [],
    features: [
      { en: "Aluminium doors, windows and frames", ar: "أبواب ونوافذ وإطارات من الألمنيوم" },
      { en: "ACP cladding for facades and interiors", ar: "تكسيات ACP للواجهات والمساحات الداخلية" },
      { en: "Steel structures, staircases and railings", ar: "هياكل وسلالم ودرابزينات من الحديد" },
      { en: "Gates, grills and decorative metalwork", ar: "بوابات وشبك حماية وأعمال معدنية زخرفية" },
    ],
    image: "steelFrame",
    gallery: ["steelFrame", "staircase", "siteWorks"],
  },
  {
    slug: "electrical",
    group: "technical",
    brochurePage: 12,
    name: { en: "Electrical", ar: "الأعمال الكهربائية" },
    summary: {
      en: "Electrical installations, repairs and maintenance by experienced electricians.",
      ar: "تمديدات كهربائية وإصلاح وصيانة على يد كهربائيين ذوي خبرة.",
    },
    intro: {
      en: "Trust our experienced electricians with all your electrical needs, from new installations to repairs and maintenance.",
      ar: "ثق بكهربائيينا ذوي الخبرة لتلبية جميع احتياجاتك الكهربائية، من التمديدات الجديدة إلى الإصلاح والصيانة.",
    },
    body: [],
    features: [
      { en: "Wiring, sockets, switches and distribution boards", ar: "التمديدات والمقابس والمفاتيح ولوحات التوزيع" },
      { en: "Lighting design and installation", ar: "تصميم الإضاءة وتركيبها" },
      { en: "Fit-out electrical works for offices and shops", ar: "الأعمال الكهربائية لتشطيبات المكاتب والمحلات" },
      { en: "Fault finding, repairs and maintenance", ar: "تحديد الأعطال والإصلاح والصيانة" },
    ],
    image: "networkCabling",
    gallery: ["networkCabling", "serverRoom", "officeOpen"],
  },
  {
    slug: "data-networking",
    group: "technical",
    brochurePage: 12,
    name: { en: "Data Networking", ar: "شبكات البيانات" },
    summary: {
      en: "Complete, secure networking solutions for homes and businesses.",
      ar: "حلول شبكات متكاملة وآمنة للمنازل والشركات.",
    },
    intro: {
      en: "Stay connected and secure with our complete networking solutions for homes and businesses.",
      ar: "ابقَ متصلاً وآمناً مع حلولنا المتكاملة للشبكات للمنازل والشركات.",
    },
    body: [],
    features: [
      { en: "Structured cabling and network points", ar: "الكابلات المنظمة ونقاط الشبكة" },
      { en: "Network racks and patch panels", ar: "خزائن الشبكات ولوحات التوصيل" },
      { en: "Wi-Fi coverage for offices and homes", ar: "تغطية Wi-Fi للمكاتب والمنازل" },
      { en: "Testing, labelling and documentation", ar: "الاختبار والترقيم والتوثيق" },
    ],
    image: "serverRoom",
    gallery: ["serverRoom", "networkCabling", "officeWarm"],
  },
  {
    slug: "civil-and-maintenance",
    group: "technical",
    brochurePage: 10,
    name: { en: "Civil & Maintenance Work", ar: "الأعمال المدنية والصيانة" },
    summary: {
      en: "Reliable civil works and ongoing maintenance with close attention to detail.",
      ar: "أعمال مدنية موثوقة وصيانة مستمرة مع اهتمام بأدق التفاصيل.",
    },
    intro: {
      en: "Leave your construction and maintenance concerns to us. We deliver reliable civil works and ongoing maintenance with close attention to detail.",
      ar: "اترك لنا هموم البناء والصيانة. ننفذ أعمالاً مدنية موثوقة وصيانة مستمرة مع اهتمام بأدق التفاصيل.",
    },
    body: [],
    features: [
      { en: "Block work, plastering and painting", ar: "أعمال البلوك واللياسة والدهان" },
      { en: "Renovation and refurbishment", ar: "التجديد وإعادة التأهيل" },
      { en: "Waterproofing and tiling repairs", ar: "العزل المائي وإصلاح البلاط" },
      { en: "Planned and on-call maintenance", ar: "صيانة مجدولة وصيانة عند الطلب" },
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
