import type { L } from "@/i18n/config";
import type { PhotoKey } from "./images";

/**
 * Captioned projects from the company profile (brochure pages 8 and 9).
 * Client names must only be published with each client's written permission.
 * Photos are placeholders until Al Saif supplies its own project photos.
 */
export type ClientType = "corporate" | "retail" | "residential";

export type Project = {
  slug: string;
  name: L;
  serviceSlug: "gypsum-work" | "carpentry-work";
  clientType: ClientType;
  image: PhotoKey;
  featured?: boolean;
};

export const clientTypes: { id: ClientType; label: L }[] = [
  { id: "corporate", label: { en: "Corporate & Government", ar: "الشركات والجهات الحكومية" } },
  { id: "retail", label: { en: "Retail & Hospitality", ar: "التجزئة والضيافة" } },
  { id: "residential", label: { en: "Residential", ar: "سكني" } },
];

export const projects: Project[] = [
  { slug: "opera-house-oman-air", name: { en: "Opera House for Oman Air", ar: "دار الأوبرا للطيران العُماني" }, serviceSlug: "gypsum-work", clientType: "corporate", image: "ceilingOrnate", featured: true },
  { slug: "qurum-pdo", name: { en: "Qurum PDO", ar: "PDO القرم" }, serviceSlug: "gypsum-work", clientType: "corporate", image: "officeOpen", featured: true },
  { slug: "misfa-villas", name: { en: "Misfa Villas", ar: "فلل المسفاة" }, serviceSlug: "carpentry-work", clientType: "residential", image: "livingSofa", featured: true },
  { slug: "barka-pergola", name: { en: "Barka Pergola", ar: "مظلة بركاء" }, serviceSlug: "carpentry-work", clientType: "residential", image: "pergola", featured: true },
  { slug: "nizwa-rop", name: { en: "Nizwa ROP", ar: "شرطة عُمان السلطانية – نزوى" }, serviceSlug: "gypsum-work", clientType: "corporate", image: "receptionLobby", featured: true },
  { slug: "al-gurg-office-wadi-kabir", name: { en: "Al Gurg Office, Wadi Kabir", ar: "مكتب الغرير، الوادي الكبير" }, serviceSlug: "carpentry-work", clientType: "corporate", image: "officeWarm", featured: true },
  { slug: "seeb-mdo", name: { en: "SEEB MDO", ar: "MDO السيب" }, serviceSlug: "gypsum-work", clientType: "corporate", image: "glassCorridor" },
  { slug: "pdo-oman-faudh", name: { en: "PDO Oman Faudh", ar: "PDO عُمان فهود" }, serviceSlug: "carpentry-work", clientType: "corporate", image: "openPlanLiving" },
  { slug: "al-ryan-coffee-shop", name: { en: "Al Ryan Coffee Shop", ar: "مقهى الريان" }, serviceSlug: "carpentry-work", clientType: "retail", image: "receptionMarble" },
  { slug: "nesto-mabelah", name: { en: "Nesto Mabelah", ar: "نستو المعبيلة" }, serviceSlug: "gypsum-work", clientType: "retail", image: "ceilingCoffered" },
  { slug: "private-villas", name: { en: "Private Villas", ar: "فلل خاصة" }, serviceSlug: "gypsum-work", clientType: "residential", image: "modernLiving" },
  { slug: "malls", name: { en: "Malls", ar: "مراكز التسوق" }, serviceSlug: "gypsum-work", clientType: "retail", image: "glassAtrium" },
];

export function projectsForService(slug: string) {
  return projects.filter((p) => p.serviceSlug === slug);
}
