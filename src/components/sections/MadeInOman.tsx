import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getPhotoFn } from "@/lib/images";
import { getService } from "@/lib/services";
import { buttonClass } from "@/components/ui/ButtonLink";
import { PageLink } from "@/components/ui/PageLink";
import { Container } from "@/components/ui/Container";
import { DotWave } from "@/components/ui/DotWave";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionTitle";

/**
 * Dark showcase for the two Made in Oman product lines.
 * variant="recent" (home page) shows it as "Recent Projects".
 */
export async function MadeInOman({ locale, t, variant = "madeInOman" }: { locale: Locale; t: Dictionary; variant?: "madeInOman" | "recent" }) {
  const recent = variant === "recent";
  const photo = await getPhotoFn();
  const items = [getService("wooden-doors")!, getService("glass-partitions")!];
  return (
    <section className="relative overflow-hidden bg-brand-deep py-20 text-white md:py-24">
      <DotWave width={700} height={640} opacity={0.3} middle={0.45} className="inset-y-0 end-0 h-full w-[55%]" />
      <Container className="relative">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex items-center gap-6">
            <SectionTitle locale={locale} tone="dark" kicker={recent ? t.home.recentKicker : t.home.madeKicker} primary={recent ? t.titles.recentProjects.primary : t.titles.madeInOman.primary} />
          </div>
          {!recent && <p className="max-w-md text-[17px] leading-relaxed text-[#cfe0d8]">{t.home.madeText}</p>}
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {items.map((s) => {
            const img = photo(s.image, locale);
            const list = { items: s.features };
            return (
              <article key={s.slug} className="overflow-hidden rounded-[26px] bg-brand">
                <div className="relative aspect-[16/10]">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="p-7">
                  <h3 className="text-2xl font-bold">{s.name[locale]}</h3>
                  <p className="mt-3 leading-relaxed text-[#cfe0d8]">{s.intro[locale]}</p>
                  {list && (
                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {list.items.map((it) => (
                        <li key={it.en} className="flex items-center gap-2.5 rounded-xl bg-white/[0.08] px-3.5 py-3 text-[15px]">
                          <span className="size-2 shrink-0 bg-leaf" aria-hidden="true" />
                          {it[locale]}
                        </li>
                      ))}
                    </ul>
                  )}
                  <PageLink locale={locale} path={`/services/${s.slug}`} hideWhenDisabled className={`${buttonClass("leaf", "sm")} mt-6`}>
                    {t.common.learnMore} <Icon name="arrow" className="size-4" flip />
                  </PageLink>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
