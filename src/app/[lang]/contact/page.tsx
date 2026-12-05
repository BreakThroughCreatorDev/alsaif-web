import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/params";
import { serviceGroups, servicesInGroup } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { site, type IconName } from "@/lib/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionTitle";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return pageMetadata(locale, "/contact", t.contactPage.metaTitle, t.contactPage.metaDescription);
}

type Row = { icon: IconName; label: string; value: string; href?: string; ltr?: boolean };

function InfoList({ rows }: { rows: Row[] }) {
  return (
    <ul>
      {rows.map((r) => {
        const content = (
          <>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-pale text-brand">
              <Icon name={r.icon} className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-muted">{r.label}</span>
              <span className="block font-semibold break-words" dir={r.ltr ? "ltr" : undefined}>{r.value}</span>
            </span>
          </>
        );
        return (
          <li key={r.label} className="border-t border-line first:border-t-0">
            {r.href ? (
              <a href={r.href} className="flex items-center gap-4 py-3.5 hover:text-brand">{content}</a>
            ) : (
              <div className="flex items-center gap-4 py-3.5">{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const c = t.contactPage;
  const k = site.contact;
  const groups = serviceGroups.map((g) => ({
    id: g.id,
    name: g.name[locale],
    services: servicesInGroup(g.id).map((s) => ({ slug: s.slug, name: s.name[locale] })),
  }));

  const visit: Row[] = [
    { icon: "pin", label: c.address, value: k.address[locale] },
    { icon: "mail", label: c.postal, value: k.poBox[locale] },
  ];
  const reach: Row[] = [
    { icon: "phone", label: c.office, value: k.phoneDisplay, href: `tel:${k.phoneE164}`, ltr: true },
    { icon: "phone", label: c.fax, value: k.faxDisplay, ltr: true },
    { icon: "mail", label: c.email, value: k.email, href: `mailto:${k.email}`, ltr: true },
    { icon: "mail", label: c.altEmail, value: k.altEmail, href: `mailto:${k.altEmail}`, ltr: true },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        title={c.heroTitle}
        text={c.heroText}
        image={{ src: "/images/facilities/workshop-1.jpg", alt: t.home.facilities[0] }}
        crumbs={[{ label: t.nav.contact }]}
        homeLabel={t.nav.home}
      />

      <Container className="py-16 md:py-20">
        <p className="max-w-3xl text-xl leading-relaxed">{c.intro}</p>
      </Container>

      <Container className="grid gap-10 pb-16 md:pb-20 lg:grid-cols-[400px_1fr] lg:gap-14">
        <div className="space-y-10">
          <div>
            <SectionTitle locale={locale} primary={c.visitTitle} />
            <div className="mt-5"><InfoList rows={visit} /></div>
          </div>
          <div>
            <SectionTitle locale={locale} primary={c.reachTitle} />
            <div className="mt-5"><InfoList rows={reach} /></div>
          </div>
          <div>
            <SectionTitle locale={locale} primary={c.contactsTitle} />
            <ul className="mt-5 grid gap-3">
              {k.keyContacts.map((p) => (
                <li key={p.name.en} className="rounded-2xl bg-mist p-4">
                  <p className="font-bold">{p.name[locale]}</p>
                  <p className="text-sm text-muted">{p.role[locale]}</p>
                  <a href={`tel:${p.mobileE164}`} dir="ltr" className="mt-2 inline-flex items-center gap-2 font-semibold text-brand hover:underline">
                    <Icon name="phone" className="size-4" /> {p.mobileDisplay}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div id="enquiry" className="scroll-mt-32">
          <ContactForm locale={locale} t={t.form} serviceGroups={groups} />
        </div>
      </Container>

      {/* Map: Ghala Industrial Area, Muscat */}
      <Container className="pb-20">
        <h2 className="sr-only">{c.mapTitle}</h2>
        <iframe
          src={k.mapEmbedUrl}
          title={c.mapTitle}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-[380px] w-full rounded-[26px] border-0"
        />
      </Container>
    </>
  );
}
