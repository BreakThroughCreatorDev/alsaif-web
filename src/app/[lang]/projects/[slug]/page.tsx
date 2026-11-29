import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/params";
import { projectCategories, projectPhoto, projects } from "@/lib/projects";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceGallery } from "@/components/services/ServiceGallery";
import { buttonClass } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { PageSkeleton } from "@/components/ui/PageSkeleton";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionTitle";

type Props = PageProps<"/[lang]/projects/[slug]">;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

async function load(params: Props["params"]) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  return { locale, project: projects[index], index };
}

export async function generateMetadata({ params }: Props) {
  const { locale, project } = await load(params);
  const t = getDictionary(locale);
  return pageMetadata(
    locale,
    `/projects/${project.slug}`,
    `${project.name[locale]}, ${project.location[locale]} | ${t.meta.siteName}`,
    project.description[locale].slice(0, 160),
    projectPhoto(project.slug, 1),
  );
}

async function ProjectContent({ params }: { params: Props["params"] }) {
  const { locale, project: p, index } = await load(params);
  const t = getDictionary(locale);
  const l = t.projectsPage;
  const rtl = locale === "ar";
  const name = p.name[locale];
  const categoryLabel = projectCategories.find((c) => c.id === p.category)!.label[locale];
  const photos = Array.from({ length: p.photos }, (_, i) => ({ src: projectPhoto(p.slug, i + 1), alt: `${name}, ${p.location[locale]} (${i + 1}/${p.photos})` }));
  const services = p.services.flatMap((slug) => {
    const s = getService(slug);
    return s ? [{ slug, name: s.name[locale] }] : [];
  });

  const facts: { icon: "pin" | "users" | "layers"; label: string; value: string }[] = [
    { icon: "pin", label: l.location, value: p.location[locale] },
    ...(p.client ? [{ icon: "users" as const, label: l.client, value: p.client[locale] }] : []),
    { icon: "layers", label: l.category, value: categoryLabel },
  ];

  // Same category first, then the rest; never this project.
  const more = [...projects.filter((x) => x.category === p.category), ...projects.filter((x) => x.category !== p.category)].filter((x) => x.slug !== p.slug).slice(0, 3);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <PageHero
        locale={locale}
        title={name}
        text={`${p.location[locale]} · ${categoryLabel}`}
        image={photos[0]}
        crumbs={[{ label: t.nav.projects, path: "/projects" }, { label: name }]}
        homeLabel={t.nav.home}
      />

      <Container className="grid gap-12 py-16 md:py-20 lg:grid-cols-[1fr_380px]">
        <div>
          <SectionTitle locale={locale} primary={l.details} />
          <p className="mt-6 text-[17px] leading-relaxed text-muted">{p.description[locale]}</p>

          {services.length > 0 && (
            <>
              <h2 className="mt-10 text-xl font-bold">{l.scope}</h2>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={href(locale, `/services/${s.slug}`)} className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-frame px-4 py-2 text-sm font-semibold hover:border-brand hover:text-brand">
                      <span className="size-2 bg-leaf" aria-hidden="true" />
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2 className="mt-12 mb-6 text-2xl font-bold">
            {t.service.gallery} <span className="text-base font-normal text-muted">· {p.photos} {l.photos}</span>
          </h2>
          <ServiceGallery items={photos} labels={{ enlarge: t.common.enlarge, close: t.common.close, previous: t.common.previous, next: t.common.next }} rtl={rtl} />
        </div>

        {/* Project facts + enquiry */}
        <aside className="lg:sticky lg:top-36 lg:self-start">
          <div className="rounded-[22px] border-[1.5px] border-line p-6">
            <dl className="grid gap-3">
              {facts.map((f) => (
                <div key={f.label} className="flex items-start gap-3 rounded-xl bg-mist px-4 py-3">
                  <Icon name={f.icon} className="mt-0.5 size-5 shrink-0 text-brand" />
                  <div>
                    <dt className="text-xs text-muted">{f.label}</dt>
                    <dd className="font-semibold">{f.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-6 grid gap-3">
              <Link href={href(locale, "/contact#enquiry")} className={buttonClass("brand")}>
                {l.quoteSimilar} <Icon name="arrow" className="size-4" flip />
              </Link>
              <a href={`tel:${site.contact.phoneE164}`} className="flex items-center justify-center gap-2 py-2 font-semibold text-brand" dir="ltr">
                <Icon name="phone" /> {site.contact.phoneDisplay}
              </a>
            </div>
          </div>
          <Link href={href(locale, "/projects")} className="mt-5 inline-flex items-center gap-2 font-bold text-brand hover:underline">
            <Icon name="arrow" className="size-4 rotate-180" flip /> {l.backToProjects}
          </Link>
        </aside>
      </Container>

      {/* Previous / next project */}
      <Container>
        <nav aria-label={t.nav.projects} className="grid gap-4 border-y border-line py-6 sm:grid-cols-2">
          <Link href={href(locale, `/projects/${prev.slug}`)} className="group flex items-center gap-3">
            <Icon name="arrow" className="size-5 shrink-0 rotate-180 text-brand" flip />
            <span>
              <span className="block text-sm text-muted">{l.prevProject}</span>
              <span className="block font-bold group-hover:text-brand">{prev.name[locale]}</span>
            </span>
          </Link>
          <Link href={href(locale, `/projects/${next.slug}`)} className="group flex items-center justify-end gap-3 text-end">
            <span>
              <span className="block text-sm text-muted">{l.nextProject}</span>
              <span className="block font-bold group-hover:text-brand">{next.name[locale]}</span>
            </span>
            <Icon name="arrow" className="size-5 shrink-0 text-brand" flip />
          </Link>
        </nav>
      </Container>

      {/* More projects */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionTitle locale={locale} primary={l.moreProjects} />
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((x) => (
              <li key={x.slug}>
                <Link href={href(locale, `/projects/${x.slug}`)} className="group block">
                  <div className="rounded-[24px] bg-frame p-2.5">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                      <Image src={projectPhoto(x.slug, 1)} alt={x.name[locale]} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  </div>
                  <p className="mt-3 text-lg font-bold group-hover:text-brand">{x.name[locale]}</p>
                  <p className="flex items-center gap-1.5 text-sm text-muted">
                    <Icon name="pin" className="size-4 text-brand" /> {x.location[locale]}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand locale={locale} t={t} />
    </>
  );
}

/**
 * The page reads its URL (the slug) inside Suspense, so links can show the
 * placeholder instantly while the content streams in. Every slug is still
 * prerendered by generateStaticParams, so direct visits get the full HTML.
 */
export default function ProjectPage({ params }: Props) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}
