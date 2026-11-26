import { cacheLife } from "next/cache";
import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { isPageEnabled } from "@/lib/launch";
import { servicesInGroup } from "@/lib/services";
import { site } from "@/lib/site";
import { BrochureLink } from "@/components/ui/BrochureLink";
import { Logo } from "@/components/ui/Logo";
import { PageLink } from "@/components/ui/PageLink";
import { MadeInOmanBadge } from "@/components/ui/MadeInOmanBadge";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const products = servicesInGroup("products");
  const year = await currentYear();
  const quickLinks = (
    [
      ["/about", t.nav.about],
      ["/services", t.nav.services],
      ["/projects", t.nav.projects],
      ["/contact", t.nav.contact],
    ] as const
  ).filter(([path]) => isPageEnabled(path));

  return (
    <footer className="relative bg-brand-deep text-[#b9d2c8]">
      <span className="absolute inset-y-0 start-0 w-2.5 bg-leaf" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-28 sm:px-8 md:pb-8 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.1fr_1.2fr_auto]">
          <div>
            <Logo locale={locale} tone="light" />
            <p className="mt-4 max-w-xs leading-relaxed">{t.footer.about}</p>
            <BrochureLink t={t.common} variant="outlineLight" className="mt-6 whitespace-normal text-start" />
          </div>
          <div className={quickLinks.length ? "" : "hidden"}>
            <h2 className="mb-3 text-base font-bold text-white">{t.footer.quickLinks}</h2>
            <ul className="space-y-2">
              {quickLinks.map(([path, label]) => (
                <li key={path}>
                  <Link href={href(locale, path)} className="hover:text-white">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold text-white">{t.footer.products}</h2>
            <ul className="space-y-2">
              {products.map((s) => (
                <li key={s.slug}>
                  <PageLink locale={locale} path={`/services/${s.slug}`} className="hover:text-white">{s.name[locale]}</PageLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-base font-bold text-white">{t.footer.contact}</h2>
            <ul className="space-y-2">
              <li><a href={`tel:${site.contact.phoneE164}`} dir="ltr" className="hover:text-white">{site.contact.phoneDisplay}</a></li>
              <li><a href={`mailto:${site.contact.email}`} className="hover:text-white">{site.contact.email}</a></li>
              <li>{site.contact.hours[locale]}</li>
              <li>{site.contact.address[locale]}</li>
            </ul>
          </div>
          <div>
            <MadeInOmanBadge className="size-28" label={t.common.madeInOman} />
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-sm text-[#94b4a8] sm:flex-row sm:justify-between">
          <p>© {year} {site.legalName[locale]}. {t.footer.rights}</p>
          <p className="flex gap-5">
            <PageLink locale={locale} path="/privacy" hideWhenDisabled className="hover:text-white">{t.footer.privacy}</PageLink>
            <span>{site.country[locale]}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
