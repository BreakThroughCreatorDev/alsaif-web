import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, localeCookie, locales, type Locale } from "@/i18n/config";
import { isPageEnabled } from "@/lib/launch";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";

/**
 * Sends visitors to /en/... or /ar/... when the URL has no language prefix.
 * Order of preference:
 *   1. the language they last picked with the header switch (cookie)
 *   2. their browser language (Accept-Language header)
 *   3. English
 */
function preferredLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(localeCookie)?.value;
  if (saved && isLocale(saved)) return saved;

  const header = request.headers.get("accept-language") ?? "";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q.split("=")[1]) || 0 : 1 };
    })
    .filter((x) => x.lang)
    .sort((a, b) => b.q - a.q);

  for (const { lang } of ranked) if (isLocale(lang)) return lang;
  return defaultLocale;
}

const serviceSlugs = new Set(services.map((s) => s.slug));
const projectSlugs = new Set(projects.map((p) => p.slug));

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasLocale) {
    // Temporary launch switch (src/lib/launch.ts): only the homepage is published.
    const lang = pathname.slice(1, 3);
    const rest = pathname.slice(3) || "/";
    if (!isPageEnabled(rest)) {
      const url = request.nextUrl.clone();
      url.pathname = `/${lang}`;
      url.search = "";
      return NextResponse.redirect(url, 307);
    }
    // Unknown service or project slugs: rewrite to a non-existent route so the
    // visitor gets the 404 page with a real 404 status (not a 200 "soft 404").
    const match = pathname.match(/^\/(en|ar)\/(services|projects)\/([^/]+)\/?$/);
    if (match && !(match[2] === "services" ? serviceSlugs : projectSlugs).has(match[3])) {
      return NextResponse.rewrite(new URL(`/${match[1]}/_not-found`, request.url));
    }
    return;
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip API routes, the /admin photo manager, Next.js internals and files with an extension (images, favicon, sitemap.xml…)
  matcher: ["/((?!api|admin|_next|.*\\..*).*)"],
};
