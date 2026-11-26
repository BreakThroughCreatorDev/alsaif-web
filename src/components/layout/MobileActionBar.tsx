import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { site, whatsappLink } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";
import { PageLink } from "@/components/ui/PageLink";

/** Sticky WhatsApp / Call / Quote buttons on phones (requirements: "Must"). */
export function MobileActionBar({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_1.4fr] gap-2 border-t border-line bg-white/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <a
        href={whatsappLink(t.common.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 items-center justify-center gap-1.5 rounded-full bg-[#1f8f4d] text-sm font-bold text-white"
      >
        <Icon name="chat" className="size-5" />
        {t.common.whatsapp}
      </a>
      <a
        href={`tel:${site.contact.phoneE164}`}
        className="flex h-12 items-center justify-center gap-1.5 rounded-full border-[1.5px] border-brand text-sm font-bold text-brand"
      >
        <Icon name="phone" className="size-5" />
        {t.common.call}
      </a>
      <PageLink locale={locale} path="/contact" fallbackHref={whatsappLink(t.common.whatsappMessage)} className="flex h-12 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
        {t.nav.quote}
      </PageLink>
    </div>
  );
}
