import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/params";
import { getPhotoFn } from "@/lib/images";
import { serviceGroups, servicesInGroup } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { site, whatsappLink, type IconName } from "@/lib/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { DotWave } from "@/components/ui/DotWave";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionTitle";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return pageMetadata(locale, "/contact", t.contactPage.metaTitle, t.contactPage.metaDescription);
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const photo = await getPhotoFn();
  const c = t.contactPage;
  const groups = serviceGroups.map((g) => ({
    id: g.id,
    name: g.name[locale],
    services: servicesInGroup(g.id).map((s) => ({ slug: s.slug, name: s.name[locale] })),
  }));

  const rows: { icon: IconName; label: string; value: string; href?: string; ltr?: boolean; external?: boolean }[] = [
    { icon: "phone", label: c.phone, value: site.contact.phoneDisplay, href: `tel:${site.contact.phoneE164}`, ltr: true },
    { icon: "chat", label: c.whatsapp, value: site.contact.phoneDisplay, href: whatsappLink(t.common.whatsappMessage), ltr: true, external: true },
    { icon: "mail", label: c.email, value: site.contact.email, href: `mailto:${site.contact.email}`, ltr: true },
    { icon: "pin", label: c.address, value: site.contact.address[locale] },
    { icon: "clock", label: c.hours, value: site.contact.hours[locale] },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        title={t.titles.contact.primary}
        text={c.heroText}
        image={photo("officeWarm", locale)}
        crumbs={[{ label: t.nav.contact }]}
        homeLabel={t.nav.home}
      />

      <Container className="grid gap-10 py-16 md:py-20 lg:grid-cols-[400px_1fr] lg:gap-14">
        <div>
          <SectionTitle locale={locale} primary={c.infoTitle} />
          <p className="mt-6 text-lg font-semibold">{c.heroTitle}</p>
          <ul className="mt-6">
            {rows.map((r) => {
              const content = (
                <>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-pale text-brand">
                    <Icon name={r.icon} />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{r.label}</span>
                    <span className="block font-semibold" dir={r.ltr ? "ltr" : undefined}>{r.value}</span>
                  </span>
                </>
              );
              return (
                <li key={r.label} className="border-t border-line first:border-t-0">
                  {r.href ? (
                    <a href={r.href} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="flex items-center gap-4 py-4 hover:text-brand">
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 py-4">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <ContactForm locale={locale} t={t.form} serviceGroups={groups} />
      </Container>

      {/* Map */}
      <Container className="pb-20">
        <h2 className="sr-only">{c.mapTitle}</h2>
        {site.contact.mapEmbedUrl ? (
          <iframe
            src={site.contact.mapEmbedUrl}
            title={c.mapTitle}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[380px] w-full rounded-[26px] border-0"
          />
        ) : (
          <div className="relative grid h-[300px] place-items-center overflow-hidden rounded-[26px] bg-brand-dark text-white">
            <DotWave width={1200} height={300} opacity={0.25} className="inset-0 h-full w-full" />
            <div className="relative flex flex-col items-center gap-3">
              <span className="grid size-14 place-items-center rounded-full bg-leaf text-brand-deep shadow-[0_0_0_12px_rgba(154,183,90,0.25)]">
                <Icon name="pin" className="size-6" />
              </span>
              <p className="font-semibold">{c.mapPending}</p>
            </div>
          </div>
        )}
      </Container>
    </>
  );
}
