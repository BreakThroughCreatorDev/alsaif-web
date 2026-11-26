import Link from "next/link";
import type { ComponentProps } from "react";
import { href, type Locale } from "@/i18n/config";
import { isPageEnabled } from "@/lib/launch";

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  locale: Locale;
  /** Page path without the language prefix, e.g. "/services/flooring". */
  path: string;
  /** While the page is switched off (src/lib/launch.ts): open this external URL instead (e.g. WhatsApp). */
  fallbackHref?: string;
  /** While the page is switched off: render nothing (for buttons whose only job is to navigate). */
  hideWhenDisabled?: boolean;
};

/**
 * Link to another page of the site that respects the temporary launch switch.
 * When the target page is switched off it becomes an external fallback link,
 * disappears, or renders as plain non-clickable content.
 */
export function PageLink({ locale, path, fallbackHref, hideWhenDisabled, className, children, onClick, ...rest }: Props) {
  if (isPageEnabled(path)) {
    return (
      <Link href={href(locale, path)} className={className} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }
  if (fallbackHref) {
    return (
      <a href={fallbackHref} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  if (hideWhenDisabled) return null;
  return <span className={className}>{children}</span>;
}
