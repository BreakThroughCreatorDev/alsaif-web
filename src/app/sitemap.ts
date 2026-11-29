import type { MetadataRoute } from "next";
import { href, locales } from "@/i18n/config";
import { isPageEnabled } from "@/lib/launch";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

/** One entry per page and language, each linking to its other-language version. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/services", "/projects", "/contact", "/privacy", ...services.map((s) => `/services/${s.slug}`), ...projects.map((p) => `/projects/${p.slug}`)];
  return paths.filter(isPageEnabled).flatMap((path) =>
    locales.map((locale) => ({
      url: `${site.url}${href(locale, path)}`,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : path === "/privacy" ? 0.2 : path.startsWith("/services/") || path.startsWith("/projects/") ? 0.7 : 0.8,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${site.url}${href(l, path)}`])) },
    })),
  );
}
