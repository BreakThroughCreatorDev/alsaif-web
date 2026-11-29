import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/params";
import { projectCategories, projectPhoto, projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return pageMetadata(locale, "/projects", t.projectsPage.metaTitle, t.projectsPage.metaDescription);
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);

  const items = projects.map((p) => ({
    slug: p.slug,
    href: href(locale, `/projects/${p.slug}`),
    name: p.name[locale],
    location: p.location[locale],
    category: p.category,
    categoryLabel: projectCategories.find((c) => c.id === p.category)!.label[locale],
    photos: p.photos,
    cover: { src: projectPhoto(p.slug, 1), alt: `${p.name[locale]}, ${p.location[locale]}` },
  }));

  return (
    <>
      <PageHero
        locale={locale}
        title={t.projectsPage.heroTitle}
        text={t.projectsPage.heroText}
        image={{ src: projectPhoto("auditorium-qurum", 1), alt: projects[1].name[locale] }}
        crumbs={[{ label: t.nav.projects }]}
        homeLabel={t.nav.home}
      />
      <Container className="py-16 md:py-20">
        <div className="mb-10 text-center">
          <SectionTitle locale={locale} kicker={t.projectsPage.kicker} primary={t.projectsPage.listTitle} align="center" />
        </div>
        <ProjectGallery
          projects={items}
          categories={projectCategories.map((c) => ({ id: c.id, label: c.label[locale] }))}
          labels={t.projectsPage}
        />
      </Container>
      <CtaBand locale={locale} t={t} />
    </>
  );
}
