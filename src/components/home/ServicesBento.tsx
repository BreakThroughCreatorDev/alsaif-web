import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getPhotoFn } from "@/lib/images";
import { isPageEnabled } from "@/lib/launch";
import { whatsappLink } from "@/lib/site";
import { serviceGroups, servicesInGroup, type Service, type ServiceGroup } from "@/lib/services";
import { buttonClass } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { DotWave } from "@/components/ui/DotWave";
import { Icon } from "@/components/ui/Icon";
import { PageLink } from "@/components/ui/PageLink";
import { SectionTitle } from "@/components/ui/SectionTitle";

/**
 * Column spans (out of 3 on large screens) for each card, per group, so every
 * row is full: wide + narrow, narrow + wide, then narrow cards. Products end
 * with the "made to measure" quote card.
 */
const spans: Record<ServiceGroup, number[]> = {
  products: [2, 1, 1, 2, 1, 1],
  "fit-out": [2, 1, 1, 2, 2, 1],
  technical: [2, 1, 1, 1, 1],
};

/** Short labels from the service's first list (door types, collections…) shown as chips. */
function chipsOf(service: Service, locale: Locale) {
  const items = service.lists?.[0]?.items ?? [];
  return items.every((i) => i.en.length <= 18) ? items.map((i) => i[locale]) : [];
}

async function BentoCard({ service, code, wide, locale, t, priority }: { service: Service; code: string; wide: boolean; locale: Locale; t: Dictionary; priority: boolean }) {
  const photo = await getPhotoFn();
  const img = photo(service.image, locale);
  const chips = chipsOf(service, locale);
  return (
    <PageLink
      locale={locale}
      path={`/services/${service.slug}`}
      className="group relative flex h-full min-h-[300px] flex-col justify-end overflow-hidden rounded-[22px] bg-brand-deep text-white lg:min-h-[255px]"
    >
      <Image
        src={img.src}
        alt={img.alt}
        fill
        priority={priority}
        sizes={wide ? "(min-width:1024px) 66vw, (min-width:640px) 100vw, 100vw" : "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,56,46,0.05)_0%,rgba(6,56,46,0.35)_40%,rgba(6,56,46,0.92)_100%)]" aria-hidden="true" />

      <span className="absolute start-4 top-4 rounded-full bg-brand-deep/85 px-2.5 py-1 text-[11px] font-bold tracking-wide text-leaf-light">{code}</span>
      {service.madeInOman && (
        <span className="absolute end-4 top-4 rounded-full bg-leaf px-3 py-1 text-xs font-bold text-brand-deep">{t.common.madeInOman}</span>
      )}

      <div className={`relative p-5 pe-20 ${wide ? "sm:p-6 sm:pe-24" : ""}`}>
        <h3 className={`font-bold leading-tight ${wide ? "text-2xl sm:text-[1.75rem]" : "text-xl sm:text-[1.35rem]"}`}>{service.name[locale]}</h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/85">{service.summary[locale]}</p>
        {chips.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {chips.map((c) => (
              <li key={c} className="rounded-full border border-white/45 px-2.5 py-1 text-[11px] font-medium text-white/90">
                {c}
              </li>
            ))}
          </ul>
        )}
      </div>

      {isPageEnabled(`/services/${service.slug}`) && (
        <span className="absolute end-5 bottom-5 grid size-11 place-items-center rounded-full bg-leaf text-brand-deep transition-transform group-hover:scale-110">
          <Icon name="arrow" className="size-5" flip />
        </span>
      )}
    </PageLink>
  );
}

const spanClass = (n: number) => (n === 2 ? "sm:col-span-2" : "");

/** Home page "Our Services": each group as a bento grid of photo cards. */
export function ServicesBento({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section className="bg-mist py-20 md:py-24">
      <Container>
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle locale={locale} kicker={t.home.servicesKicker} primary={t.titles.services.primary} />
          <p className="max-w-md text-[17px] leading-relaxed text-muted">{t.home.servicesText}</p>
        </div>

        {serviceGroups.map((g, gi) => {
          const list = servicesInGroup(g.id);
          const letter = String.fromCharCode(65 + gi);
          return (
            <div key={g.id} className="mb-14 last:mb-0">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <h3 className="flex items-center gap-2.5 text-lg font-bold">
                  <span className="grid size-6 place-items-center rounded-full bg-brand text-[11px] font-bold text-white" aria-hidden="true">{letter}</span>
                  {g.name[locale]}
                </h3>
                <span className="text-sm text-muted">
                  {list.length} {t.home.groupMeta[g.id]}
                </span>
              </div>

              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                {list.map((s, i) => {
                  const span = spans[g.id][i] ?? 1;
                  return (
                    <li key={s.slug} className={span === 2 ? `${spanClass(2)} lg:col-span-2` : ""}>
                      <BentoCard service={s} code={`${letter}${i + 1}`} wide={span === 2} locale={locale} t={t} priority={gi === 0 && i < 2} />
                    </li>
                  );
                })}

                {g.id === "products" && (
                  <li>
                    <div className="relative flex h-full min-h-[255px] flex-col justify-center overflow-hidden rounded-[22px] bg-brand p-6 text-white sm:p-7">
                      <DotWave width={420} height={260} opacity={0.3} className="inset-x-0 bottom-0 h-3/5 w-full" />
                      <div className="relative">
                        <p className="text-[1.35rem] leading-snug font-bold">{t.home.madeToMeasureTitle}</p>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#cfe0d8]">{t.home.madeToMeasureText}</p>
                        <PageLink locale={locale} path="/contact" fallbackHref={whatsappLink(t.common.whatsappMessage)} className={`${buttonClass("leaf", "sm")} mt-6`}>
                          {t.nav.quote} <Icon name="arrow" className="size-4" flip />
                        </PageLink>
                      </div>
                    </div>
                  </li>
                )}
              </ul>
            </div>
          );
        })}

        <div className="mt-12 text-center empty:hidden">
          <PageLink locale={locale} path="/services" hideWhenDisabled className={buttonClass("brand")}>
            {t.nav.allServices} <Icon name="arrow" className="size-4" flip />
          </PageLink>
        </div>
      </Container>
    </section>
  );
}
