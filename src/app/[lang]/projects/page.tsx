import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/params";
import { getPhotoFn } from "@/lib/images";
import { clientTypes, projects } from "@/lib/projects";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return pageMetadata(locale, "/projects", t.projectsPage.metaTitle, t.projectsPage.metaDescription);
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const photo = await getPhotoFn();

  const items = projects.map((p) => ({
    slug: p.slug,
    name: p.name[locale],
    serviceSlug: p.serviceSlug,
    serviceName: getService(p.serviceSlug)!.name[locale],
    clientType: p.clientType,
    clientTypeLabel: clientTypes.find((c) => c.id === p.clientType)!.label[locale],
    image: photo(p.image, locale),
  }));
  const serviceFilters = [...new Set(projects.map((p) => p.serviceSlug))].map((slug) => ({ slug, name: getService(slug)!.name[locale] }));

  return (
    <>
      <PageHero
        locale={locale}
        title={t.titles.projects.primary}
        text={t.projectsPage.heroText}
        image={photo("ceilingOrnate", locale)}
        crumbs={[{ label: t.nav.projects }]}
        homeLabel={t.nav.home}
      />
      <Container className="py-16 md:py-20">
        <p className="mb-8 max-w-3xl text-2xl leading-snug font-semibold">{t.projectsPage.heroTitle}</p>
        <ProjectGallery
          projects={items}
          services={serviceFilters}
          clientTypes={clientTypes.map((c) => ({ id: c.id, label: c.label[locale] }))}
          labels={{ ...t.projectsPage, enlarge: t.common.enlarge, close: t.common.close, previous: t.common.previous, next: t.common.next }}
          rtl={locale === "ar"}
        />
        <p className="mt-6 text-sm text-muted">{t.common.placeholderPhotos}</p>
      </Container>
      <CtaBand locale={locale} t={t} />
    </>
  );
}
