import type { Metadata, Viewport } from "next";
import { Outfit, Tajawal } from "next/font/google";
import { dirOf } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localeParams, resolveLocale } from "@/i18n/params";
import { serviceGroups, servicesInGroup } from "@/lib/services";
import { organizationJsonLd } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Analytics } from "@/components/layout/Analytics";
import { JsonLd } from "@/components/seo/JsonLd";
import "../globals.css";

// One Latin and one Arabic family, matching in weight; only the weights used are loaded.
const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-outfit", display: "swap" });
const tajawal = Tajawal({ subsets: ["arabic"], weight: ["400", "500", "700", "800"], variable: "--font-tajawal", display: "swap" });

export const generateStaticParams = localeParams;

export const viewport: Viewport = { themeColor: "#0B5D4B" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: t.meta.defaultTitle,
    description: t.meta.defaultDescription,
    applicationName: t.meta.siteName,
  };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);

  const groups = serviceGroups.map((g) => ({
    id: g.id,
    name: g.name[locale],
    services: servicesInGroup(g.id).map((s) => ({ slug: s.slug, name: s.name[locale] })),
  }));

  return (
    <html lang={locale} dir={dirOf(locale)} className={`${outfit.variable} ${tajawal.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a href="#main" className="sr-only z-[70] rounded-full bg-brand px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4">
          {t.nav.skip}
        </a>
        <Header
          locale={locale}
          t={{ nav: t.nav, langSwitch: t.langSwitch, top: t.top, common: t.common }}
          groups={groups}
          contact={{
            phoneDisplay: site.contact.phoneDisplay,
            phoneHref: `tel:${site.contact.phoneE164}`,
            whatsappHref: whatsappLink(t.common.whatsappMessage),
            hours: site.contact.hours[locale],
          }}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} t={t} />
        <MobileActionBar locale={locale} t={t} />
        <Analytics locale={locale} t={t.cookie} />
        <JsonLd data={organizationJsonLd(locale)} />
      </body>
    </html>
  );
}
