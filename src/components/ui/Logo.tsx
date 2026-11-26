import Link from "next/link";
import { href, type Locale } from "@/i18n/config";

/**
 * Text logo placeholder until Al Saif supplies its vector logo
 * (requirements: content checklist).
 */
export function Logo({ locale, tone = "dark" }: { locale: Locale; tone?: "dark" | "light" }) {
  // One language per page: the Arabic logo text shows on Arabic pages only.
  const primary = locale === "ar" ? "شركة السيف" : "AL SAIF";
  const secondary = locale === "ar" ? "" : "INTERIOR";
  return (
    <Link href={href(locale)} className="flex items-center gap-3" aria-label={locale === "ar" ? "السيف – الرئيسية" : "Al Saif – Home"}>
      <span className="relative grid size-11 place-items-center rounded-xl bg-brand text-xl font-extrabold text-white">
        {locale === "ar" ? "س" : "S"}
        <span className="absolute -end-1 -bottom-1 size-3.5 rounded-[3px] bg-leaf" aria-hidden="true" />
      </span>
      <span className="leading-tight">
        <span className={`block text-lg font-bold ${locale === "en" ? "tracking-[0.08em]" : ""} ${tone === "light" ? "text-white" : "text-ink"}`}>
          {primary}
        </span>
        {secondary && (
          <span className={`block text-[13px] ${locale === "en" ? "tracking-[0.18em]" : ""} ${tone === "light" ? "text-leaf-light" : "text-muted"}`}>
            {secondary}
          </span>
        )}
      </span>
    </Link>
  );
}
