import Image from "next/image";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/params";
import { pageMetadata } from "@/lib/seo";
import { team, type IconName } from "@/lib/site";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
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

/** Workshop photos from the company profile (public/images/facilities). */
const workshop = (n: number, alt: string) => ({ src: `/images/facilities/workshop-${n}.jpg`, alt });
const valueIcons: IconName[] = ["badge", "clock", "tools", "users"];

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const a = t.about;
  const captions = t.home.facilities;
  const facilityPhotos = [2, 7, 3].map((n) => workshop(n, captions[n - 1]));

  return (
    <>
      <PageHero
        locale={locale}
        title={a.heroTitle}
        text={a.heroText}
        image={workshop(1, captions[0])}
        crumbs={[{ label: t.nav.about }]}
        homeLabel={t.nav.home}
      />

      {/* Who we are */}
      <section className="py-20 md:py-24">
        <Container>
          <div className="relative overflow-hidden rounded-[32px] bg-pale px-6 py-12 sm:px-12 md:py-16">
            <DotWave width={700} height={620} opacity={0.45} className="inset-y-0 end-0 h-full w-3/5" />
            <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <SectionTitle locale={locale} kicker={a.kicker} primary={a.whoTitle} />
                {a.who.map((p, i) => (
                  <p key={p} className={i === 0 ? "mt-7 text-xl leading-snug font-semibold" : "mt-4 text-[17px] leading-relaxed text-muted"}>{p}</p>
                ))}
                <BrochureLink t={t.common} className="mt-8" />
              </div>
              <div className="rounded-[28px] bg-frame p-3">
                <div className="relative aspect-[827/597] overflow-hidden rounded-[20px]">
                  <Image src="/images/about-entrance.jpg" alt={a.whoImageAlt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Our production facility */}
      <section className="pb-20 md:pb-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <SectionTitle locale={locale} primary={a.facilityTitle} />
              <p className="mt-7 text-[17px] leading-relaxed text-muted">{a.facilityIntro}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {a.facilityPoints.map((p) => (
                  <li key={p} className="flex items-start gap-3 rounded-2xl bg-mist p-4 font-medium">
                    <Icon name="check" className="mt-0.5 size-5 shrink-0 text-brand" />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[17px] leading-relaxed text-muted">{a.facilityOutro}</p>
            </div>
            <ul className="grid grid-cols-2 gap-3.5 rounded-[26px] bg-frame p-3.5">
              {facilityPhotos.map((g, i) => (
                <li key={g.src} className={`relative overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"}`}>
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Our people + commitment to quality */}
      <section className="bg-brand-deep py-20 text-white md:py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle locale={locale} tone="dark" primary={a.peopleTitle} />
            <p className="mt-7 text-[17px] leading-relaxed text-[#cfe0d8]">{a.people}</p>
          </div>
          <div>
            <SectionTitle locale={locale} tone="dark" primary={a.qualityTitle} />
            <p className="mt-7 text-[17px] leading-relaxed text-[#cfe0d8]">{a.quality}</p>
          </div>
        </Container>
      </section>

      {/* Our team */}
      <section id="team" className="scroll-mt-32 py-20 md:py-24">
        <Container>
          <div className="max-w-2xl">
            <SectionTitle locale={locale} kicker={a.teamKicker} primary={a.teamTitle} />
            <p className="mt-5 text-[17px] leading-relaxed text-muted">{a.teamText}</p>
          </div>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m) => (
              <li key={m.name.en} className="rounded-[26px] bg-frame p-2.5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[20px]">
                  <Image src={m.photo} alt={`${m.name[locale]}, ${m.role[locale]}`} fill sizes="(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="px-3 pt-4 pb-3">
                  <p className="text-xl font-bold">{m.name[locale]}</p>
                  <p className="mt-0.5 text-[15px] text-muted">{m.role[locale]}</p>
                  {m.mobileE164 && (
                    <a href={`tel:${m.mobileE164}`} dir="ltr" className="mt-3 inline-flex items-center gap-2 font-semibold text-brand hover:underline">
                      <Icon name="phone" className="size-4" /> {m.mobileDisplay}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Our values */}
      <section className="bg-mist py-20 md:py-24">
        <Container>
          <SectionTitle locale={locale} primary={a.valuesTitle} />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v, i) => (
              <li key={v.title} className="rounded-[22px] border-[1.5px] border-line p-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand text-leaf">
                  <Icon name={valueIcons[i]} className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand locale={locale} t={t} title={a.ctaTitle} text="" buttonLabel={a.ctaButton} />
    </>
  );
}
