import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "./config";

/** Resolve and validate the [lang] route param; unknown languages show the 404 page. */
export async function resolveLocale(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}

export const localeParams = () => locales.map((lang) => ({ lang }));
