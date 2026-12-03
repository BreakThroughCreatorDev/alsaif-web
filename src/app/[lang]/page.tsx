import Image from "next/image";
import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/params";
import { getPhotoFn } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { isPageEnabled } from "@/lib/launch";
import { capabilities, whatsappLink } from "@/lib/site";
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

  // Hero banners from the client's content document: Joinery, Glass & Aluminium, Turnkey Interiors.
  const slideImages = ["woodenDoor", "gypsumOffice", "gypsumAuditorium"] as const;
  const slideLinks: [string, string][] = [
    ["/projects", "/contact#enquiry"], // View Joinery Projects · Request a Quote
    ["/services/glass-partitions", "/contact#enquiry"], // Explore Glass & Aluminium · Request a Quote
    ["/contact#enquiry", "/contact"], // Start Your Project · Talk to Our Team
  ];
  const slides = t.home.slides.map((s, i) => ({
    eyebrow: s.eyebrow,
    title: s.title,
    text: s.text,
    image: photo(slideImages[i], locale),
    primary: { href: href(locale, slideLinks[i][0]), label: s.primary },
    secondary: { href: href(locale, slideLinks[i][1]), label: s.secondary },
  }));
  const highlightIcons = ["layers", "factory", "shield", "clock"] as const;

  // Workshop photos from the company profile (public/images/facilities/workshop-1..8.jpg).
  const facilities = t.home.facilities.map((caption, i) => ({
    slug: `workshop-${i + 1}`,
    name: caption,
    image: { src: `/images/facilities/workshop-${i + 1}.jpg`, alt: caption },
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

      {/* Four highlights (client content document) */}
      <Container className="relative z-10 -mt-px md:-mt-14">
        <ul className="grid grid-cols-2 overflow-hidden rounded-b-[20px] bg-white shadow-[0_24px_50px_rgba(7,68,58,0.13)] md:rounded-[20px] lg:grid-cols-4">
          {t.home.highlights.map((f, i) => (
            <li key={f.title} className={`flex flex-col items-start gap-3 p-5 sm:flex-row sm:items-center sm:gap-3.5 sm:p-6 ${i % 2 === 0 ? "border-e border-line" : ""} ${i < 2 ? "border-b border-line lg:border-b-0" : ""} ${i === 1 ? "lg:border-e" : ""}`}>
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-pale text-brand">
                <Icon name={highlightIcons[i]} className="size-6" />
              </span>
              <span>
                <span className="block text-lg font-bold text-brand sm:text-xl">{f.title}</span>
                <span className="block text-sm text-muted">{f.text}</span>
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

      {/* Welcome to Al Saif */}
      <section className="relative overflow-hidden bg-brand-deep py-20 text-white md:py-24">
        <DotWave width={700} height={520} opacity={0.22} className="inset-y-0 end-0 h-full w-1/2" />
        <Container className="relative">
          <div className="max-w-3xl">
            <SectionTitle locale={locale} tone="dark" primary={t.home.welcomeTitle} />
            <p className="mt-7 text-2xl leading-snug font-semibold">{t.home.welcomeLead}</p>
            <p className="mt-4 text-[17px] leading-relaxed text-[#cfe0d8]">{t.home.welcomeText}</p>
          </div>
        </Container>
      </section>

      {/* Our Services: bento grid of photo cards, one block per service group */}
      <ServicesBento locale={locale} t={t} />

      <MadeInOman locale={locale} t={t} variant="recent" />

      {/* Our Facilities: workshop machinery and equipment */}
      <section className="py-20 md:py-24">
        <Container>
          <SectionTitle locale={locale} kicker={t.home.facilitiesKicker} primary={t.titles.facilities.primary} />
          <div className="mt-6">
            <ProjectsCarousel items={facilities} labels={{ previous: t.common.previous, next: t.common.next }} rtl={rtl} />
          </div>
        </Container>
      </section>

      <Strengths locale={locale} t={t} />

      {/* Our process: five steps */}
      <section className="py-20 md:py-24">
        <Container>
          <SectionTitle locale={locale} kicker={t.home.processKicker} primary={t.home.processTitle} />
          <ol className="relative mt-12 grid gap-8 md:grid-cols-5 md:gap-5">
            <span className="absolute inset-x-[10%] top-7 hidden h-0.5 bg-line md:block" aria-hidden="true" />
            {t.home.process.map((p, i) => (
              <li key={p.title} className="relative flex gap-4 md:flex-col md:items-center md:gap-0 md:text-center">
                <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-brand text-xl font-extrabold text-leaf ring-8 ring-white">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-lg font-bold md:mt-5">{p.title}</span>
                  <span className="mt-1.5 block text-[15px] leading-relaxed text-muted">{p.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand locale={locale} t={t} quotePath="/contact#enquiry" buttonLabel={t.home.ctaEnquiry} callLabel={t.home.ctaCall} />
    </>
  );
}
