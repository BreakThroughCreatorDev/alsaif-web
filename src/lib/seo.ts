import type { Metadata } from "next";
import { href, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "./site";

/**
 * Per-page metadata: unique title/description per language, canonical URL,
 * and hreflang alternates linking the English and Arabic versions.
 */
export function pageMetadata(locale: Locale, path: string, title: string, description: string, image?: string): Metadata {
  const t = getDictionary(locale);
  const languages = Object.fromEntries(locales.map((l) => [l, href(l, path)]));
  return {
    title,
    description,
    alternates: { canonical: href(locale, path), languages: { ...languages, "x-default": href("en", path) } },
    openGraph: {
      title,
      description,
      siteName: t.meta.siteName,
      locale: locale === "ar" ? "ar_OM" : "en_OM",
      type: "website",
      url: href(locale, path),
      images: image ? [{ url: image }] : undefined,
    },
  };
}

export function organizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#business`,
    name: site.legalName[locale],
    alternateName: site.name[locale === "en" ? "ar" : "en"],
    url: `${site.url}${href(locale)}`,
    telephone: site.contact.phoneE164,
    email: site.contact.email,
    address: { "@type": "PostalAddress", addressCountry: "OM" },
    areaServed: { "@type": "Country", name: "Oman" },
    currenciesAccepted: "OMR",
    geo: { "@type": "GeoCoordinates", latitude: 23.5728853, longitude: 58.3670599 },
    description: getDictionary(locale).meta.defaultDescription,
  };
}
