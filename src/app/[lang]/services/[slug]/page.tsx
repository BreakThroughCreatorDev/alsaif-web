import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { href, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/params";
import { getPhotoFn } from "@/lib/images";
import { projectCategories, projectPhoto, projectsForService } from "@/lib/projects";
import { getService, serviceGroups, services, servicesInGroup } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServiceRow } from "@/components/services/ServiceCard";
import { ServiceGallery } from "@/components/services/ServiceGallery";
import { buttonClass } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { PageSkeleton } from "@/components/ui/PageSkeleton";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionTitle";

type Props = PageProps<"/[lang]/services/[slug]">;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

async function load(params: Props["params"]) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return { locale, service };
}

export async function generateMetadata({ params }: Props) {
  const { locale, service } = await load(params);
  const t = getDictionary(locale);
  const photo = await getPhotoFn();
  return pageMetadata(
    locale,
    `/services/${service.slug}`,
    `${service.name[locale]} | ${t.meta.siteName}`,
    `${service.intro[locale]} ${service.summary[locale]}`.slice(0, 160),
    photo(service.image, locale).src,
  );
}

async function ServiceContent({ params }: { params: Props["params"] }) {
  const { locale, service } = await load(params);
  const t = getDictionary(locale);
  const photo = await getPhotoFn();
  const rtl = locale === "ar";
  const group = serviceGroups.find((g) => g.id === service.group)!;
  const siblings = servicesInGroup(service.group).filter((s) => s.slug !== service.slug);
  const related = projectsForService(service.slug);
  const gallery = service.gallery.map((k) => photo(k, locale));

  return (
    <>
      <PageHero
        locale={locale}
        title={service.name[locale]}
        text={service.summary[locale]}
        image={photo(service.image, locale)}
        crumbs={[{ label: t.nav.services, path: "/services" }, { label: group.name[locale] }, { label: service.name[locale] }]}
        homeLabel={t.nav.home}
      />

      <Container className="grid gap-12 py-16 md:py-20 lg:grid-cols-[1fr_380px]">
        <div>
          <SectionTitle locale={locale} primary={t.service.overview} />
          <p className="mt-5 text-[17px] leading-relaxed text-muted">{service.intro[locale]}</p>
          {service.body.map((p) => (
            <p key={p.en} className="mt-5 text-[17px] leading-relaxed text-muted">{p[locale]}</p>
          ))}

          {/* Photo gallery in rounded cards, straight after the intro (service page template) */}
          <h2 className="mt-12 mb-6 text-2xl font-bold">{t.service.gallery}</h2>
          <ServiceGallery items={gallery} labels={{ enlarge: t.common.enlarge, close: t.common.close, previous: t.common.previous, next: t.common.next }} rtl={rtl} />
          <p className="mt-3 text-sm text-muted">{t.common.placeholderPhotos}</p>

          <h2 className="mt-12 text-xl font-bold">{t.service.features}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {service.features.map((f) => (
              <li key={f.en} className="flex items-center gap-3 rounded-xl bg-mist px-4 py-3.5 font-medium">
                <span className="size-2.5 shrink-0 bg-leaf" aria-hidden="true" />
                {f[locale]}
              </li>
            ))}
          </ul>

          {service.lists?.map((list) => (
            <div key={list.title.en} className="mt-10">
              <h2 className="text-xl font-bold">{list.title[locale]}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {list.items.map((it, i) => (
                  <li key={it.en} className="flex items-center gap-3.5 rounded-xl border-[1.5px] border-line px-4 py-3.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand text-sm font-bold text-leaf">{i + 1}</span>
                    <span className="font-semibold">{it[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {service.drawing && (
            <figure className="mt-10">
              <h2 className="text-xl font-bold">{service.drawing.title[locale]}</h2>
              <div className="mt-4 overflow-hidden rounded-[22px] border-[1.5px] border-line bg-white p-3 sm:p-5">
                <Image src={service.drawing.src} alt={service.drawing.alt[locale]} width={service.drawing.width} height={service.drawing.height} sizes="(min-width:1024px) 760px, 100vw" className="h-auto w-full" />
              </div>
              <figcaption className="mt-3 text-sm text-muted">{service.drawing.alt[locale]}</figcaption>
            </figure>
          )}

          {service.fireResistance && (
            <div className="mt-10 flex gap-5 rounded-[22px] bg-brand p-6 text-white sm:p-7">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white/10 text-leaf">
                <Icon name="shield" className="size-7" />
              </span>
              <div>
                <h2 className="text-xl font-bold">{t.service.fireTitle}</h2>
                <p className="mt-2 leading-relaxed text-[#cfe0d8]">{t.service.fireText}</p>
              </div>
            </div>
          )}
        </div>

        {/* Sticky quote card */}
        <aside className="lg:sticky lg:top-36 lg:self-start">
          <div className="rounded-[22px] border-[1.5px] border-line p-6">
            <p className="text-xl font-bold">
              {t.service.ctaTitle} {service.name[locale]}?
            </p>
            <p className="mt-2 text-muted">{t.service.ctaText}</p>
            <div className="mt-6 grid gap-3">
              <Link href={href(locale, `/contact?service=${service.slug}`)} className={buttonClass("brand")}>
                {t.nav.quote} <Icon name="arrow" className="size-4" flip />
              </Link>
              <a href={whatsappLink(`${t.common.whatsappMessage} (${service.name[locale]})`)} target="_blank" rel="noopener noreferrer" className={buttonClass("outline")}>
                <Icon name="chat" /> {t.common.whatsappUs}
              </a>
              <a href={`tel:${site.contact.phoneE164}`} className="flex items-center justify-center gap-2 py-2 font-semibold text-brand" dir="ltr">
                <Icon name="phone" /> {site.contact.phoneDisplay}
              </a>
            </div>
          </div>
        </aside>
      </Container>

      {/* Related projects */}
      {related.length > 0 && (
        <section className="bg-mist py-16 md:py-20">
          <Container>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <SectionTitle locale={locale} primary={t.service.relatedProjects} />
              <Link href={href(locale, "/projects")} className="inline-flex items-center gap-1.5 font-bold text-brand hover:underline">
                {t.common.viewAllProjects} <Icon name="arrow" className="size-4" flip />
              </Link>
            </div>
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.slice(0, 6).map((p) => {
                const img = { src: projectPhoto(p.slug, 1), alt: p.name[locale] };
                return (
                  <li key={p.slug}>
                    <Link href={href(locale, `/projects/${p.slug}`)} className="group block">
                      <div className="rounded-[24px] bg-frame p-2.5">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                          <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                        </div>
                      </div>
                      <p className="mt-3 text-lg font-bold group-hover:text-brand">{p.name[locale]}</p>
                      <p className="text-sm text-muted">{p.location[locale]} · {projectCategories.find((c) => c.id === p.category)!.label[locale]}</p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>
      )}

      {/* More services in this group */}
      <Container className="py-16 md:py-20">
        <h2 className="mb-6 text-2xl font-bold">
          {t.service.moreInGroup} {group.name[locale]}
        </h2>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {siblings.map((s) => (
            <li key={s.slug}><ServiceRow service={s} locale={locale} /></li>
          ))}
        </ul>
      </Container>

      <CtaBand locale={locale} t={t} quotePath={`/contact?service=${service.slug}`} title={`${t.service.ctaTitle} ${service.name[locale]}?`} text={t.service.ctaText} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name[locale],
          description: service.intro[locale],
          serviceType: service.name.en,
          areaServed: { "@type": "Country", name: "Oman" },
          provider: { "@id": `${site.url}/#business` },
          url: `${site.url}${href(locale, `/services/${service.slug}`)}`,
          image: gallery.map((g) => g.src),
          availableLanguage: locales,
        }}
      />
    </>
  );
}

/**
 * The page reads its URL (the slug) inside Suspense, so links can show the
 * placeholder instantly while the content streams in. Every slug is still
 * prerendered by generateStaticParams, so direct visits get the full HTML.
 */
export default function ServicePage({ params }: Props) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}
