import Image from "next/image";
import Link from "next/link";
import { href, type Locale } from "@/i18n/config";

/**
 * Al Saif logo (green #599e4d, blue #339acb) from public/images/logo.png.
 * On dark backgrounds (tone="light") it sits on a white card, because the
 * "INTERIOR & CARPENTRY" line is black.
 * Replace logo.png with a higher-resolution version (or an SVG) when available.
 */
export function Logo({ locale, tone = "dark", priority = false }: { locale: Locale; tone?: "dark" | "light"; priority?: boolean }) {
  return (
    <Link
      href={href(locale)}
      className={`inline-flex shrink-0 items-center ${tone === "light" ? "rounded-xl bg-white px-3 py-2" : ""}`}
      aria-label={locale === "ar" ? "السيف – الرئيسية" : "Al Saif – Home"}
    >
      <Image
        src="/images/logo.png"
        alt={locale === "ar" ? "السيف للديكور والنجارة" : "Al Saif Interior & Carpentry"}
        width={878}
        height={215}
        priority={priority}
        className="h-12 w-auto sm:h-14"
      />
    </Link>
  );
}
