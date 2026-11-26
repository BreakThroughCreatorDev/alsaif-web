"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { consentCookie, gaId, track } from "@/lib/analytics";
import { PageLink } from "@/components/ui/PageLink";

type Consent = "granted" | "denied" | null;

function readConsent(): Consent {
  const match = document.cookie.match(new RegExp(`(?:^|; )${consentCookie}=(granted|denied)`));
  return (match?.[1] as Consent) ?? null;
}

const noSubscribe = () => () => {};

function loadGa() {
  const w = window as unknown as { dataLayer: unknown[]; gtag?: (...args: unknown[]) => void };
  if (w.gtag) return;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // gtag.js expects the arguments object itself
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag!("js", new Date());
  w.gtag!("config", gaId, { anonymize_ip: true });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(s);
}

/**
 * Google Analytics 4 with a cookie notice (requirements: "Cookie notice and
 * privacy page", GA4 events for WhatsApp, phone and brochure clicks).
 * Renders nothing unless NEXT_PUBLIC_GA_ID is set. GA loads only after the
 * visitor accepts; clicks are tracked site-wide by watching links.
 */
export function Analytics({ locale, t }: { locale: Locale; t: Dictionary["cookie"] }) {
  // Server render and first paint: treat as "denied" (no banner) until the cookie is read.
  const stored = useSyncExternalStore(noSubscribe, readConsent, () => "denied" as Consent);
  const [chosen, setConsent] = useState<Consent>(null);
  const consent = chosen ?? stored;

  useEffect(() => {
    if (gaId && consent === "granted") loadGa();
  }, [consent]);

  useEffect(() => {
    if (!gaId) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const url = a.getAttribute("href") ?? "";
      const page = window.location.pathname;
      if (url.startsWith("tel:")) track("phone_click", { page });
      else if (url.includes("wa.me/")) track("whatsapp_click", { page });
      else if (a.dataset.track === "brochure_download") track("brochure_download", { page, file_name: url });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  if (!gaId || consent !== null) return null;

  const choose = (value: "granted" | "denied") => {
    document.cookie = `${consentCookie}=${value}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    setConsent(value);
  };

  return (
    <div role="region" aria-label={t.more} className="fixed inset-x-3 bottom-[5.5rem] z-50 mx-auto max-w-3xl rounded-2xl border border-line bg-white p-5 shadow-[0_18px_40px_rgba(7,68,58,0.18)] md:bottom-5">
      <p className="text-sm leading-relaxed text-ink">
        {t.text}{" "}
        <PageLink locale={locale} path="/privacy" hideWhenDisabled className="font-semibold text-brand underline">
          {t.more}
        </PageLink>
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => choose("granted")} className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-dark">
          {t.accept}
        </button>
        <button type="button" onClick={() => choose("denied")} className="rounded-full border-[1.5px] border-brand px-5 py-2.5 text-sm font-bold text-brand hover:bg-pale">
          {t.decline}
        </button>
      </div>
    </div>
  );
}
