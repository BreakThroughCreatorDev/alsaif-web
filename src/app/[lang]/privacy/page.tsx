import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/i18n/params";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  return pageMetadata(locale, "/privacy", t.privacy.metaTitle, t.privacy.metaDescription);
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const locale = await resolveLocale(params);
  const t = getDictionary(locale);
  const p = t.privacy;

  return (
    <Container className="max-w-4xl py-16 md:py-24">
      <SectionTitle locale={locale} as="h1" primary={p.title} />
      <p className="mt-7 text-lg leading-relaxed text-muted">{p.intro}</p>
      <p className="mt-5 rounded-xl bg-pale px-4 py-3 text-sm text-muted">{p.pending}</p>
      {p.sections.map((s) => (
        <section key={s.title} className="mt-10">
          <h2 className="flex items-center gap-3 text-xl font-bold">
            <span className="size-2.5 shrink-0 bg-leaf" aria-hidden="true" />
            {s.title}
          </h2>
          <p className="mt-3 text-[17px] leading-relaxed text-muted">{s.text}</p>
        </section>
      ))}
    </Container>
  );
}
