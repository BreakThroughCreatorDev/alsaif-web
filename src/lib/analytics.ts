/**
 * Google Analytics 4 helpers. GA only loads when NEXT_PUBLIC_GA_ID is set and
 * the visitor has accepted the cookie notice; until then `track` does nothing.
 *
 * Conversion events (requirements document, "SEO and analytics"):
 *   generate_lead      quote form submitted
 *   whatsapp_click     any WhatsApp link
 *   phone_click        any tel: link
 *   brochure_download  company profile PDF
 */
export const gaId = process.env.NEXT_PUBLIC_GA_ID ?? "";

/** Cookie that stores the visitor's analytics choice: "granted" or "denied". */
export const consentCookie = "alsaif_consent";

type Gtag = (...args: unknown[]) => void;

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("event", event, params);
}
