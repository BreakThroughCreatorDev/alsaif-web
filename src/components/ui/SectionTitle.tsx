import type { Locale } from "@/i18n/config";

type Props = {
  locale: Locale;
  /** Title in the page language. */
  primary: string;
  kicker?: string;
  as?: "h1" | "h2";
  align?: "start" | "center";
  tone?: "light" | "dark";
  className?: string;
};

/**
 * Section heading in the brochure style: bold green uppercase title with a
 * green underline. Pages show one language only; visitors switch language
 * with the header switch.
 */
export function SectionTitle({ primary, kicker, as: Tag = "h2", align = "start", tone = "light", className = "" }: Props) {
  const center = align === "center";

  return (
    <div className={`${center ? "text-center" : ""} ${className}`}>
      {kicker && (
        <p className={`mb-3 flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase ${center ? "justify-center" : ""} ${tone === "dark" ? "text-leaf-light" : "text-brand"}`}>
          <span className="size-2 bg-leaf" aria-hidden="true" />
          {kicker}
        </p>
      )}
      <Tag className={center ? "text-center" : ""}>
        <span className={`text-3xl leading-tight font-extrabold uppercase sm:text-4xl lg:text-[2.6rem] ${tone === "dark" ? "text-leaf" : "text-leaf-dark"}`}>
          {primary}
        </span>
      </Tag>
      <span className={`mt-4 block h-1 w-20 bg-leaf ${center ? "mx-auto" : ""}`} aria-hidden="true" />
    </div>
  );
}
