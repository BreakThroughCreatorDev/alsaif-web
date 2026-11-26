import Image from "next/image";
import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import { Icon } from "@/components/ui/Icon";

type Crumb = { label: string; path?: string };

/** Banner for inner pages: photo, breadcrumb, H1 and intro. */
export function PageHero({
  locale,
  title,
  text,
  image,
  crumbs,
  homeLabel,
  aside,
}: {
  locale: Locale;
  title: string;
  text?: string;
  image: { src: string; alt: string };
  crumbs: Crumb[];
  homeLabel: string;
  aside?: React.ReactNode;
}) {
  const all: Crumb[] = [{ label: homeLabel, path: "/" }, ...crumbs];
  return (
    <section className="relative overflow-hidden bg-brand-deep text-white md:mx-4 md:mt-4 md:rounded-[26px]">
      <Image src={image.src} alt={image.alt} fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,56,46,.95)_0%,rgba(6,56,46,.8)_45%,rgba(6,56,46,.35)_100%)] rtl:bg-[linear-gradient(270deg,rgba(6,56,46,.95)_0%,rgba(6,56,46,.8)_45%,rgba(6,56,46,.35)_100%)]" />
      <span className="absolute inset-y-0 start-0 w-2.5 bg-leaf" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 sm:px-12 md:py-24 lg:flex-row lg:items-end lg:justify-between lg:px-16">
        <div className="max-w-3xl">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-[#cfe0d8]">
              {all.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && <Icon name="arrow" className="size-3.5 opacity-60" flip />}
                  {c.path && i < all.length - 1 ? (
                    <Link href={href(locale, c.path)} className="hover:text-white">{c.label}</Link>
                  ) : (
                    <span aria-current="page" className="text-white">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="mt-5">
            <span className="text-4xl leading-tight font-extrabold sm:text-5xl">{title}</span>
          </h1>
          <span className="mt-5 block h-1 w-20 bg-leaf" aria-hidden="true" />
          {text && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#d9e7e1]">{text}</p>}
        </div>
        {aside}
      </div>
    </section>
  );
}
