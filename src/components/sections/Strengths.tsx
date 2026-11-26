import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { referenceClients, strengths } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionTitle";

/** "Why choose us" grid plus the reference-client strip. */
export function Strengths({ locale, t, showClients = true }: { locale: Locale; t: Dictionary; showClients?: boolean }) {
  return (
    <section className="bg-mist py-20 md:py-24">
      <Container>
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle locale={locale} kicker={t.home.whyKicker} primary={t.titles.why.primary} />
          <p className="max-w-md text-[17px] leading-relaxed text-muted">{t.home.whyText}</p>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((s) => (
            <li key={s.title.en} className="flex gap-4 rounded-[20px] bg-white p-6">
              <span className="grid size-13 shrink-0 place-items-center rounded-full bg-brand text-leaf">
                <Icon name={s.icon} className="size-6" />
              </span>
              <span>
                <span className="block text-lg font-bold">{s.title[locale]}</span>
                <span className="mt-1.5 block text-[15px] leading-relaxed text-muted">{s.text[locale]}</span>
              </span>
            </li>
          ))}
        </ul>
        {showClients && (
          <div className="mt-8 flex flex-col gap-4 rounded-[18px] bg-white px-7 py-6 md:flex-row md:items-center md:gap-10">
            <p className="text-xs font-bold tracking-[0.12em] whitespace-nowrap text-muted uppercase">{t.home.clientsLabel}</p>
            <ul className="flex flex-1 flex-wrap justify-between gap-x-8 gap-y-3 text-lg font-extrabold tracking-wide text-[#6f7a72]">
              {referenceClients.map((c) => (
                <li key={c.en}>{c[locale]}</li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </section>
  );
}
