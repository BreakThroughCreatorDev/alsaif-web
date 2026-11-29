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
export const homeOnly = false;

/** `path` is the page path without the language prefix, e.g. "/", "/services/flooring", "/contact?service=x". */
export function isPageEnabled(path: string) {
  return !homeOnly || path === "/" || path === "";
}

/**
 * Photo manager switch. While false:
 *  - /admin and its upload API return "not found";
 *  - the site shows only the built-in photos (any uploaded photos are ignored).
 *
 * Set it to true to turn the photo manager back on (see "Changing photos" in README.md).
 */
export const photoManagerEnabled = false;
