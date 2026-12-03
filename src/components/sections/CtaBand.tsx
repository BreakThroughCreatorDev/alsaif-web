import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { isPageEnabled } from "@/lib/launch";
import { site, whatsappLink } from "@/lib/site";
import { PageLink } from "@/components/ui/PageLink";
import { buttonClass } from "@/components/ui/ButtonLink";
import { DotWave } from "@/components/ui/DotWave";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Container";

/** Quote call-to-action band (appears on every page, per the requirements). */
export function CtaBand({ locale, t, title, text, buttonLabel, callLabel, quotePath = "/contact" }: { locale: Locale; t: Dictionary; title?: string; text?: string; buttonLabel?: string; /** Shows a phone button ("Call +968 …") instead of WhatsApp. */ callLabel?: string; quotePath?: string }) {
  const body = text ?? t.cta.text;
  return (
    <Container className="py-16 md:py-20">
      <div className="relative overflow-hidden rounded-[26px] bg-brand px-7 py-10 text-white sm:px-12 sm:py-12">
        <DotWave width={640} height={220} opacity={0.22} className="inset-y-0 end-0 h-full w-1/2" />
        <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold">{title ?? t.cta.title}</h2>
            {body && <p className="mt-2 text-lg text-[#cfe0d8]">{body}</p>}
          </div>
          <div className="flex flex-wrap gap-3">
            <PageLink locale={locale} path={quotePath} fallbackHref={whatsappLink(t.common.whatsappMessage)} className={buttonClass("leaf")}>
              {buttonLabel ?? t.nav.quote} <Icon name="arrow" className="size-4" flip />
            </PageLink>
            {callLabel ? (
              <a href={`tel:${site.contact.phoneE164}`} className={`${buttonClass("outlineLight")} bg-brand`}>
                <Icon name="phone" className="size-5" /> {callLabel} <span dir="ltr">{site.contact.phoneDisplay}</span>
              </a>
            ) : isPageEnabled(quotePath) && (
            <a href={whatsappLink(t.common.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={`${buttonClass("outlineLight")} bg-brand`}>
              <Icon name="chat" className="size-5" /> {t.common.whatsappUs}
            </a>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}
