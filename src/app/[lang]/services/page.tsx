import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/params";
import { serviceGroups, servicesInGroup } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { CtaBand } from "@/components/sections/CtaBand";
import { OurServices } from "@/components/sections/OurServices";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return pageMetadata(locale, "/services", t.servicesPage.metaTitle, t.servicesPage.metaDescription);
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);

  return (
    <>
      {/* The page opens with the brochure's "Our Services" page (brochure page 3) */}
      <OurServices locale={locale} t={t} as="h1" />

      <Container className="py-12 md:py-16">
        <p className="max-w-3xl text-2xl leading-snug font-semibold">{t.servicesPage.heroTitle}</p>
        <p className="mt-3 max-w-3xl text-[17px] leading-relaxed text-muted">{t.home.servicesText}</p>

        {/* Jump links to the three groups */}
        <nav aria-label={t.nav.services} className="mt-8 flex flex-wrap gap-2.5">
          {serviceGroups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="rounded-full border-[1.5px] border-frame px-4 py-2 text-sm font-semibold hover:border-brand hover:text-brand">
              {g.name[locale]} · {servicesInGroup(g.id).length}
            </a>
          ))}
        </nav>
      </Container>

      {serviceGroups.map((g, i) => (
        <section key={g.id} id={g.id} className={`scroll-mt-28 py-16 md:py-20 ${i % 2 === 0 ? "bg-mist" : ""}`}>
          <Container>
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <SectionTitle locale={locale} primary={g.name[locale]} />
              <p className="max-w-md text-[17px] leading-relaxed text-muted">{g.text[locale]}</p>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {servicesInGroup(g.id).map((s, idx) => (
                <li key={s.slug}>
                  <ServiceCard service={s} locale={locale} t={t} priority={i === 0 && idx < 3} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ))}

      <CtaBand locale={locale} t={t} />
    </>
  );
}
