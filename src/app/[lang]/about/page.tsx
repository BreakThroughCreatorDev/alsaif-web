import Image from "next/image";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/params";
import { getPhotoFn } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { capabilities, companyFacts } from "@/lib/site";
import { CtaBand } from "@/components/sections/CtaBand";
import { MadeInOman } from "@/components/sections/MadeInOman";
import { PageHero } from "@/components/sections/PageHero";
import { Strengths } from "@/components/sections/Strengths";
import { Container } from "@/components/ui/Container";
import { DotWave } from "@/components/ui/DotWave";
import { Icon } from "@/components/ui/Icon";
import { BrochureLink } from "@/components/ui/BrochureLink";
import { SectionTitle } from "@/components/ui/SectionTitle";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return pageMetadata(locale, "/about", t.about.metaTitle, t.about.metaDescription);
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const photo = await getPhotoFn();
  const gallery = (["workshopSaw", "woodenDoor", "kitchenIsland"] as const).map((k) => photo(k, locale));
  const main = photo("carpenterBench", locale);

  return (
    <>
      <PageHero
        locale={locale}
        title={t.titles.about.primary}
        text={t.about.heroText}
        image={photo("receptionLobby", locale)}
        crumbs={[{ label: t.nav.about }]}
        homeLabel={t.nav.home}
      />

      {/* Green intro panel with the dot-wave motif (brochure page 2) */}
      <section className="py-20 md:py-24">
        <Container>
          <div className="relative overflow-hidden rounded-[32px] bg-pale px-6 py-12 sm:px-12 md:py-16">
            <DotWave width={700} height={620} opacity={0.45} className="inset-y-0 end-0 h-full w-3/5" />
            <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <SectionTitle locale={locale} primary={t.about.storyTitle} />
                <p className="mt-7 text-2xl leading-snug font-semibold">{t.about.heroTitle}</p>
                {t.about.story.map((p) => (
                  <p key={p} className="mt-4 text-[17px] leading-relaxed text-muted">{p}</p>
                ))}
                <BrochureLink t={t.common} className="mt-8" />
              </div>
              <div className="rounded-[28px] bg-frame p-3">
                <div className="relative aspect-[4/3.4] overflow-hidden rounded-[20px]">
                  <Image src={main.src} alt={main.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Capabilities + facts */}
      <section className="pb-20 md:pb-24">
        <Container>
          <SectionTitle locale={locale} primary={t.titles.capabilities.primary} />
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {capabilities.map((c) => (
              <li key={c.label.en} className="flex items-center gap-4 rounded-[20px] border-[1.5px] border-line p-6">
                <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-brand text-leaf">
                  <Icon name={c.icon} className="size-6" />
                </span>
                <span className="text-lg font-bold">{c.label[locale]}</span>
              </li>
            ))}
          </ul>
          <ul className="mt-5 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {companyFacts.map((f) => (
              <li key={f.title.en} className="rounded-[20px] bg-brand p-6 text-white">
                <Icon name={f.icon} className="size-7 text-leaf" />
                <span className="mt-4 block text-xl font-bold">{f.title[locale]}</span>
                <span className="mt-1 block text-sm text-[#cfe0d8]">{f.text[locale]}</span>
              </li>
            ))}
          </ul>

          {/* 3-up gallery in a grey frame (brochure image style) */}
          <ul className="mt-12 grid gap-3.5 rounded-[26px] bg-frame p-3.5 sm:grid-cols-3">
            {gallery.map((g) => (
              <li key={g.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={g.src} alt={g.alt} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover" />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">{t.common.placeholderPhotos}</p>
        </Container>
      </section>

      <Strengths locale={locale} t={t} />
      <MadeInOman locale={locale} t={t} />
      <CtaBand locale={locale} t={t} />
    </>
  );
}
