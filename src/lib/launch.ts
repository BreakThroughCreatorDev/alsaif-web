/**
 * TEMPORARY launch switch: only the homepage is published for now.
 *
 * While `homeOnly` is true:
 *  - /en/... and /ar/... pages other than the homepage redirect to the homepage (src/proxy.ts);
 *  - links to those pages are hidden or shown as plain, non-clickable content;
 *  - "Get a Quote" buttons open WhatsApp instead of the contact page;
 *  - the sitemap lists the homepage only.
 *
 * Set it to false to open every page again; nothing else needs to change.
 */
export const homeOnly = true;

/** `path` is the page path without the language prefix, e.g. "/", "/services/flooring", "/contact?service=x". */
export function isPageEnabled(path: string) {
  return !homeOnly || path === "/" || path === "";
}
