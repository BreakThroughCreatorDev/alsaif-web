"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { href, localeCookie, otherLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { PageLink } from "@/components/ui/PageLink";
import { buttonClass } from "@/components/ui/ButtonLink";

export type NavGroup = { id: string; name: string; services: { slug: string; name: string }[] };

type Props = {
  locale: Locale;
  t: Pick<Dictionary, "nav" | "langSwitch" | "top" | "common">;
  groups: NavGroup[];
  contact: { phoneDisplay: string; phoneHref: string; whatsappHref: string; hours: string };
};

/** Same page in the other language: /en/services/x -> /ar/services/x */
function switchPath(pathname: string, target: Locale) {
  const parts = pathname.split("/");
  parts[1] = target;
  return parts.join("/") || `/${target}`;
}

function rememberLocale(locale: Locale) {
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function Header({ locale, t, groups, contact }: Props) {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);
  const target = otherLocale(locale);

  const allLinks = [
    { path: "/", href: href(locale), label: t.nav.home, exact: true },
    { path: "/about", href: href(locale, "/about"), label: t.nav.about },
    { path: "/services", href: href(locale, "/services"), label: t.nav.services, isServices: true },
    { path: "/projects", href: href(locale, "/projects"), label: t.nav.projects },
    { path: "/contact", href: href(locale, "/contact"), label: t.nav.contact },
  ];
  // The full menu is always shown, even while pages are switched off in src/lib/launch.ts.
  const links = allLinks;
  const isActive = (l: { href: string; exact?: boolean }) => (l.exact ? pathname === l.href : pathname.startsWith(l.href));

  // Close the services panel on outside click or Escape.
  useEffect(() => {
    if (!servicesOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setServicesOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeAll = () => {
    setServicesOpen(false);
    setMobileOpen(false);
    setMobileServices(false);
  };

  const langLink = (
    <Link
      href={switchPath(pathname, target)}
      onClick={() => {
        rememberLocale(target);
        closeAll();
      }}
      hrefLang={target}
      lang={target}
      aria-label={t.langSwitch.aria}
      className={`inline-flex items-center gap-1.5 rounded-full border border-frame px-3 py-1.5 text-sm font-bold text-brand hover:bg-pale ${target === "ar" ? "font-ar" : "font-en"}`}
    >
      <Icon name="globe" className="size-4" />
      {t.langSwitch.label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 bg-white">
      {/* Top bar */}
      <div className="hidden bg-brand-deep text-[13.5px] text-[#b9d2c8] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 sm:px-8 lg:px-12">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5"><Icon name="pin" className="size-4" />{t.top.location}</span>
            <span className="flex items-center gap-1.5"><Icon name="clock" className="size-4" />{contact.hours}</span>
          </div>
          <div className="flex items-center gap-6">
            <a href={contact.phoneHref} className="flex items-center gap-1.5 hover:text-white" dir="ltr">
              <Icon name="phone" className="size-4" />{contact.phoneDisplay}
            </a>
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-white">
              <Icon name="chat" className="size-4" />{t.top.whatsapp}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-line">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Logo locale={locale} />

          <nav aria-label={t.nav.main} className={links.length ? "hidden lg:block" : "hidden"}>
            <ul className="flex items-center gap-1">
              {links.map((l) =>
                l.isServices ? (
                  <li
                    key={l.href}
                    ref={servicesRef}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-controls="services-menu"
                      onClick={() => setServicesOpen((o) => !o)}
                      className={`flex items-center gap-1 rounded-full px-4 py-2 text-[15.5px] font-medium hover:text-brand ${isActive(l) ? "bg-pale text-brand" : ""}`}
                    >
                      {l.label}
                      <Icon name="down" className={`size-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                    </button>
                    {/* Mega menu */}
                    <div
                      id="services-menu"
                      hidden={!servicesOpen}
                      className="absolute start-1/2 top-full w-[min(920px,90vw)] -translate-x-1/2 pt-3 rtl:translate-x-1/2"
                    >
                      <div className="grid grid-cols-3 gap-6 rounded-2xl border border-line bg-white p-6 shadow-[0_24px_60px_rgba(6,56,46,0.16)]">
                        {groups.map((g) => (
                          <div key={g.id}>
                            <p className="mb-2 border-b border-line pb-2 text-xs font-bold tracking-[0.12em] text-brand uppercase">{g.name}</p>
                            <ul>
                              {g.services.map((s) => {
                                const sHref = href(locale, `/services/${s.slug}`);
                                return (
                                  <li key={s.slug}>
                                    <Link
                                      href={sHref}
                                      onClick={closeAll}
                                      className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[15px] hover:bg-pale hover:text-brand ${pathname === sHref ? "font-semibold text-brand" : "text-ink"}`}
                                    >
                                      <span className="size-1.5 bg-leaf" aria-hidden="true" />
                                      {s.name}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                        <Link href={l.href} onClick={closeAll} className="col-span-3 flex items-center justify-between rounded-xl bg-pale px-4 py-3 font-semibold text-brand hover:bg-[#e9f0db]">
                          {t.nav.allServices}
                          <Icon name="arrow" flip />
                        </Link>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={isActive(l) ? "page" : undefined}
                      className={`block rounded-full px-4 py-2 text-[15.5px] font-medium hover:text-brand ${isActive(l) ? "bg-pale text-brand" : ""}`}
                    >
                      {l.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:flex">{langLink}</span>
            <span className="hidden md:flex">
              <PageLink locale={locale} path="/contact" fallbackHref={contact.whatsappHref} className={buttonClass("brand", "sm")}>
                {t.nav.quote}
              </PageLink>
            </span>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-frame lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              onClick={() => setMobileOpen((o) => !o)}
            >
              <Icon name={mobileOpen ? "close" : "menu"} className="size-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div id="mobile-menu" hidden={!mobileOpen} className="fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto bg-white lg:hidden">
        <nav aria-label={t.nav.main} className="px-5 py-4">
          <ul className={`divide-y divide-line ${links.length ? "" : "hidden"}`}>
            {links.map((l) =>
              l.isServices ? (
                <li key={l.href}>
                  <button
                    type="button"
                    aria-expanded={mobileServices}
                    onClick={() => setMobileServices((o) => !o)}
                    className="flex w-full items-center justify-between py-4 text-lg font-semibold"
                  >
                    {l.label}
                    <Icon name="down" className={`size-5 transition-transform ${mobileServices ? "rotate-180" : ""}`} />
                  </button>
                  <div hidden={!mobileServices} className="pb-4">
                    {groups.map((g) => (
                      <div key={g.id} className="mb-3">
                        <p className="mb-1 text-xs font-bold tracking-[0.12em] text-brand uppercase">{g.name}</p>
                        <ul>
                          {g.services.map((s) => (
                            <li key={s.slug}>
                              <Link href={href(locale, `/services/${s.slug}`)} onClick={closeAll} className="flex items-center gap-2 py-1.5 text-[15px]">
                                <span className="size-1.5 bg-leaf" aria-hidden="true" />
                                {s.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link href={l.href} onClick={closeAll} className="mt-1 inline-flex items-center gap-2 font-semibold text-brand">
                      {t.nav.allServices} <Icon name="arrow" className="size-4" flip />
                    </Link>
                  </div>
                </li>
              ) : (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={closeAll}
                    aria-current={isActive(l) ? "page" : undefined}
                    className={`block py-4 text-lg font-semibold ${isActive(l) ? "text-brand" : ""}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <div className={`${links.length ? "mt-6" : ""} flex flex-wrap items-center gap-3`}>
            {langLink}
            <PageLink locale={locale} path="/contact" fallbackHref={contact.whatsappHref} onClick={closeAll} className={buttonClass("brand")}>
              {t.nav.quote}
            </PageLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
