import Image from "next/image";
import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/params";
import { getPhotoFn } from "@/lib/images";
import { projects } from "@/lib/projects";
import { getService } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";
import { isPageEnabled } from "@/lib/launch";
import { capabilities, companyFacts, whatsappLink } from "@/lib/site";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { ServicesBento } from "@/components/home/ServicesBento";
import { ProjectsCarousel } from "@/components/home/ProjectsCarousel";
import { CtaBand } from "@/components/sections/CtaBand";
import { MadeInOman } from "@/components/sections/MadeInOman";
import { Strengths } from "@/components/sections/Strengths";
import { BrochureLink } from "@/components/ui/BrochureLink";
import { buttonClass } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { DotWave } from "@/components/ui/DotWave";
import { Icon } from "@/components/ui/Icon";
import { MadeInOmanBadge } from "@/components/ui/MadeInOmanBadge";
import { PageLink } from "@/components/ui/PageLink";
import { SectionTitle } from "@/components/ui/SectionTitle";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return pageMetadata(locale, "/", t.meta.defaultTitle, t.meta.defaultDescription);
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const photo = await getPhotoFn();
  const rtl = locale === "ar";

  const slideImages = ["livingRoom", "woodenDoor", "glassPartition"] as const;
  const slideLinks = ["/services", "/services/wooden-doors", "/services/glass-partition"];
  const slides = t.home.slides.map((s, i) => ({
    eyebrow: s.eyebrow,
    title: s.title,
    text: s.text,
    image: photo(slideImages[i], locale),
    secondary: isPageEnabled(slideLinks[i]) ? { href: href(locale, slideLinks[i]), label: s.secondary } : undefined,
  }));

  const featured = projects
    .filter((p) => p.featured)
    .map((p) => ({
      slug: p.slug,
      name: p.name[locale],
      service: getService(p.serviceSlug)!.name[locale],
      href: isPageEnabled("/projects") ? href(locale, "/projects") : undefined,
      image: photo(p.image, locale),
    }));

  const about1 = photo("carpenterBench", locale);
  const about2 = photo("timberSlats", locale);

  return (
    <>
      <HeroCarousel
        slides={slides}
        quote={isPageEnabled("/contact") ? { href: href(locale, "/contact"), label: t.nav.quote } : { href: whatsappLink(t.common.whatsappMessage), label: t.nav.quote, external: true }}
        labels={{ previous: t.common.previous, next: t.common.next, goToSlide: t.common.goToSlide }}
        rtl={rtl}
        badge={<MadeInOmanBadge className="size-28" label={t.common.madeInOman} />}
      />

      {/* Key facts */}
      <Container className="relative z-10 -mt-px md:-mt-14">
        <ul className="grid grid-cols-2 overflow-hidden rounded-b-[20px] bg-white shadow-[0_24px_50px_rgba(7,68,58,0.13)] md:rounded-[20px] lg:grid-cols-4">
          {companyFacts.map((f, i) => (
            <li key={f.title.en} className={`flex flex-col items-start gap-3 p-5 sm:flex-row sm:items-center sm:gap-3.5 sm:p-6 ${i % 2 === 0 ? "border-e border-line" : ""} ${i < 2 ? "border-b border-line lg:border-b-0" : ""} ${i === 1 ? "lg:border-e" : ""}`}>
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-pale text-brand">
                <Icon name={f.icon} className="size-6" />
              </span>
              <span>
                <span className="block text-lg font-bold text-brand sm:text-xl">{f.title[locale]}</span>
                <span className="block text-sm text-muted">{f.text[locale]}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>

      {/* About */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <DotWave width={700} height={760} opacity={0.3} middle={0.55} className="inset-y-0 end-0 h-full w-[55%]" />
        <Container className="relative grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div className="relative mx-auto h-[440px] w-full max-w-[540px] sm:h-[520px]">
            <span className="absolute start-0 bottom-0 size-52 rounded-3xl bg-leaf sm:size-60" aria-hidden="true" />
            <div className="absolute start-6 top-0 h-[85%] w-[70%] overflow-hidden rounded-3xl shadow-[0_24px_50px_rgba(0,0,0,0.14)]">
              <Image src={about1.src} alt={about1.alt} fill sizes="(min-width:1024px) 380px, 70vw" className="object-cover" />
            </div>
            <div className="absolute end-0 bottom-0 h-[52%] w-[46%] overflow-hidden rounded-3xl border-8 border-white shadow-[0_24px_50px_rgba(0,0,0,0.16)]">
              <Image src={about2.src} alt={about2.alt} fill sizes="(min-width:1024px) 250px, 46vw" className="object-cover" />
            </div>
            <div className="absolute end-1 top-8 flex max-w-[230px] items-center gap-3 rounded-2xl bg-white p-3 pe-4 text-[13px] leading-snug text-muted shadow-[0_16px_36px_rgba(0,0,0,0.12)]">
              <MadeInOmanBadge className="size-14 shrink-0" label={t.common.madeInOman} />
              <span>
                <b className="block text-base text-ink">{t.common.madeInOman}</b>
                {companyFacts[2].text[locale]}
              </span>
            </div>
          </div>

          <div>
            <SectionTitle locale={locale} kicker={t.home.aboutKicker} primary={t.titles.about.primary} />
            <p className="mt-7 text-2xl leading-snug font-semibold">{t.home.aboutLead}</p>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">{t.home.aboutText}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {t.home.aboutPoints.map((p) => (
                <li key={p} className="flex items-center gap-3 font-medium">
                  <span className="size-2.5 shrink-0 bg-leaf" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <ul className="mt-7 grid gap-3 sm:grid-cols-3">
              {capabilities.map((c) => (
                <li key={c.label.en} className="flex items-center gap-3 rounded-2xl bg-pale p-4 text-[15px] leading-tight font-semibold">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand text-leaf">
                    <Icon name={c.icon} />
                  </span>
                  {c.label[locale]}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <PageLink locale={locale} path="/about" hideWhenDisabled className={buttonClass("outline")}>
                {t.home.aboutCta} <Icon name="arrow" className="size-4" flip />
              </PageLink>
              <BrochureLink t={t.common} variant="brand" />
            </div>
          </div>
        </Container>
      </section>

      {/* Our Services: bento grid of photo cards, one block per service group */}
      <ServicesBento locale={locale} t={t} />

      <MadeInOman locale={locale} t={t} />

      {/* Featured projects */}
      <section className="py-20 md:py-24">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionTitle locale={locale} kicker={t.home.projectsKicker} primary={t.titles.projects.primary} />
            <PageLink locale={locale} path="/projects" hideWhenDisabled className="inline-flex items-center gap-1.5 font-bold text-brand hover:underline">
              {t.common.viewAllProjects} <Icon name="arrow" className="size-4" flip />
            </PageLink>
          </div>
          <div className="mt-6">
            <ProjectsCarousel items={featured} labels={{ previous: t.common.previous, next: t.common.next }} rtl={rtl} />
          </div>
        </Container>
      </section>

      <Strengths locale={locale} t={t} />
      <CtaBand locale={locale} t={t} />
    </>
  );
}
