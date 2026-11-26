import Image from "next/image";
import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { getPhotoFn } from "@/lib/images";
import type { Service } from "@/lib/services";
import { Icon } from "@/components/ui/Icon";

/** Image card linking to a service page (rounded card inside a light frame). */
export async function ServiceCard({ service, locale, t, priority = false }: { service: Service; locale: Locale; t: Dictionary; priority?: boolean }) {
  const photo = await getPhotoFn();
  const img = photo(service.image, locale);
  return (
    <Link
      href={href(locale, `/services/${service.slug}`)}
      className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_12px_34px_rgba(29,35,32,0.07)] transition-shadow hover:shadow-[0_18px_44px_rgba(29,35,32,0.13)]"
    >
      <div className="relative m-2.5 mb-0 aspect-[16/11] overflow-hidden rounded-2xl">
        <Image src={img.src} alt={img.alt} fill priority={priority} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        {service.madeInOman && (
          <span className="absolute start-3.5 top-3.5 rounded-full bg-leaf px-3 py-1.5 text-xs font-bold text-brand-deep">{t.common.madeInOman}</span>
        )}
        <span className="absolute end-3.5 bottom-3.5 grid size-11 place-items-center rounded-full bg-white text-brand shadow-md transition-colors group-hover:bg-leaf">
          <Icon name="arrow" className="size-5" flip />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 pb-6">
        <h3 className="text-xl font-bold">{service.name[locale]}</h3>
        <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-muted">{service.summary[locale]}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand">
          {t.common.learnMore} <Icon name="arrow" className="size-4" flip />
        </span>
      </div>
    </Link>
  );
}

/** Compact row for the longer service lists. */
export async function ServiceRow({ service, locale }: { service: Service; locale: Locale }) {
  const photo = await getPhotoFn();
  const img = photo(service.image, locale);
  return (
    <Link href={href(locale, `/services/${service.slug}`)} className="group flex items-center gap-4 rounded-[20px] border-[1.5px] border-line bg-white p-2.5 transition-colors hover:border-leaf">
      <div className="relative size-24 shrink-0 overflow-hidden rounded-[14px] sm:size-28">
        <Image src={img.src} alt={img.alt} fill sizes="112px" className="object-cover" />
      </div>
      <div className="min-w-0 flex-1 py-1">
        <h3 className="text-lg font-bold group-hover:text-brand">{service.name[locale]}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{service.summary[locale]}</p>
      </div>
      <Icon name="arrow" className="me-2 size-5 text-brand" flip />
    </Link>
  );
}
