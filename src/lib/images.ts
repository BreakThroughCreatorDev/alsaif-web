import type { L, Locale } from "@/i18n/config";

/**
 * Photo library.
 *
 * These are free-licence Unsplash stock photos used as placeholders until
 * Al Saif supplies original photos of its own projects and factory (see the
 * "Content and media checklist" in the requirements document). To swap one,
 * put the file in /public/images and change `src` below to "/images/<file>".
 */
type Photo = { id: string; alt: L };

const photos = {
  livingRoom: { id: "1598928506311-c55ded91a20c", alt: { en: "Bright living room interior with built-in shelving", ar: "غرفة معيشة مشرقة مع رفوف مدمجة" } },
  livingSofa: { id: "1593987314040-8e0ac84ae724", alt: { en: "Elegant living room with a sofa and wall panelling", ar: "غرفة معيشة أنيقة مع أريكة وتكسية جدارية" } },
  loungeInterior: { id: "1687180498602-5a1046defaa4", alt: { en: "Furnished lounge with wooden floor", ar: "صالة مفروشة بأرضية خشبية" } },
  modernLiving: { id: "1757924461488-ef9ad0670978", alt: { en: "Modern living room with large windows", ar: "غرفة معيشة عصرية بنوافذ كبيرة" } },
  openPlanLiving: { id: "1524758631624-e2822e304c36", alt: { en: "Open-plan interior with timber shelving", ar: "مساحة مفتوحة مع رفوف خشبية" } },
  woodenDoor: { id: "1734360659832-6ec810b0334e", alt: { en: "Carved double wooden door", ar: "باب خشبي مزدوج منحوت" } },
  glassPartition: { id: "1497366754035-f200968a6e72", alt: { en: "Office corridor with glass partitions", ar: "ممر مكتبي بقواطع زجاجية" } },
  glassCorridor: { id: "1637665637343-d497d345ed2f", alt: { en: "Corridor lined with glass partition walls", ar: "ممر بجدران قواطع زجاجية" } },
  glassAtrium: { id: "1531972111231-7482a960e109", alt: { en: "Glass and steel atrium interior", ar: "بهو داخلي من الزجاج والحديد" } },
  workshopSaw: { id: "1547609434-b732edfee020", alt: { en: "Carpenter cutting timber in a workshop", ar: "نجار يقص الخشب في الورشة" } },
  carpenterBench: { id: "1779031242515-205111711b23", alt: { en: "Carpenter shaping wood at a workbench", ar: "نجار يشكّل الخشب على طاولة العمل" } },
  timberSlats: { id: "1722109997425-40f920848aed", alt: { en: "Vertical timber slats forming a feature wall", ar: "شرائح خشبية عمودية تشكّل جداراً مميزاً" } },
  woodTiles: { id: "1768320738300-a3b104ad1349", alt: { en: "Decorative wooden tiles in a repeating pattern", ar: "بلاطات خشبية زخرفية بنمط متكرر" } },
  woodCarving: { id: "1732544504373-01e2f4a6493f", alt: { en: "Detailed ornamental wood carving", ar: "نقش خشبي زخرفي دقيق" } },
  officeOpen: { id: "1497366811353-6870744d04b2", alt: { en: "Office with a meeting table and glass walls", ar: "مكتب بطاولة اجتماعات وجدران زجاجية" } },
  officeWarm: { id: "1765371514743-45bd8e6c0a28", alt: { en: "Office interior with glass walls and timber", ar: "مكتب بجدران زجاجية وخشب" } },
  kitchenGrey: { id: "1600489000022-c2086d79f9d4", alt: { en: "Kitchen with grey cabinets and open shelving", ar: "مطبخ بخزائن رمادية ورفوف مفتوحة" } },
  kitchenWhite: { id: "1484154218962-a197022b5858", alt: { en: "White kitchen cabinets with steel appliances", ar: "خزائن مطبخ بيضاء مع أجهزة معدنية" } },
  kitchenIsland: { id: "1602028915047-37269d1a73f7", alt: { en: "Modern kitchen with an island and pendant lights", ar: "مطبخ عصري بجزيرة وإضاءة معلّقة" } },
  receptionLobby: { id: "1758448093806-88b2089068ab", alt: { en: "Lobby with a reception desk and timber ceiling", ar: "بهو بمكتب استقبال وسقف خشبي" } },
  receptionMarble: { id: "1660557989695-14fac79c086d", alt: { en: "Marble reception counter with warm lighting", ar: "منضدة استقبال رخامية بإضاءة دافئة" } },
  ceilingCoffered: { id: "1660492039236-4e660d5a1a14", alt: { en: "Coffered ceiling with recessed lights", ar: "سقف مقسّم بإضاءة غائرة" } },
  ceilingOrnate: { id: "1769160854297-2f4e5dd8bcd8", alt: { en: "Ornate decorative ceiling", ar: "سقف زخرفي مزخرف" } },
  curtainsBeige: { id: "1757382603619-7682803cfc5d", alt: { en: "Beige curtains framing a tall window", ar: "ستائر بيج حول نافذة طويلة" } },
  curtainsSheer: { id: "1759328257280-28bdb3050be3", alt: { en: "Sheer curtains with daylight", ar: "ستائر شفافة مع ضوء النهار" } },
  floorParquet: { id: "1598718544285-7180f670198b", alt: { en: "Room with a parquet wooden floor", ar: "غرفة بأرضية باركيه خشبية" } },
  floorPlanks: { id: "1573869908170-64b53a60d8da", alt: { en: "Wooden floor planks", ar: "ألواح أرضية خشبية" } },
  staircase: { id: "1448318440207-ef1893eb8ac0", alt: { en: "Staircase with metal railings", ar: "درج بدرابزين معدني" } },
  networkCabling: { id: "1558494949-ef010cbdcc31", alt: { en: "Network cabling in a rack", ar: "كابلات شبكة في خزانة" } },
  serverRoom: { id: "1584169417032-d34e8d805e8b", alt: { en: "Server room with equipment racks", ar: "غرفة خوادم بخزائن معدات" } },
  pergola: { id: "1769503236428-7773271074cf", alt: { en: "Wooden pergola over outdoor seating", ar: "مظلة خشبية فوق جلسة خارجية" } },
  steelFrame: { id: "1508450859948-4e04fabaa4ea", alt: { en: "Building structure under construction", ar: "هيكل مبنى قيد الإنشاء" } },
  siteWorks: { id: "1768677903496-becc4be07258", alt: { en: "Worker inspecting steel reinforcement on site", ar: "عامل يفحص حديد التسليح في الموقع" } },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

export function photo(key: PhotoKey, locale: Locale) {
  const p = photos[key];
  return { src: `https://images.unsplash.com/photo-${p.id}?auto=format&fit=crop&w=1600&q=75`, alt: p.alt[locale] };
}
