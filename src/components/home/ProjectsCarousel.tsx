"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Icon } from "@/components/ui/Icon";

export type CarouselProject = { slug: string; name: string; service: string; href?: string; image: { src: string; alt: string } };

/**
 * Horizontally scrolling project cards with arrow buttons.
 * Uses native scroll-snap, so it also works with touch swipe and mirrors in RTL.
 */
export function ProjectsCarousel({ items, labels, rtl }: { items: CarouselProject[]; labels: { previous: string; next: string }; rtl: boolean }) {
  const track = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = (card?.getBoundingClientRect().width ?? 360) + 24;
    el.scrollBy({ left: dir * step * (rtl ? -1 : 1), behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-6 flex justify-end gap-2.5">
        <button type="button" onClick={() => scroll(-1)} aria-label={labels.previous} className="grid size-12 place-items-center rounded-full border-[1.5px] border-frame bg-white text-brand hover:border-brand">
          <Icon name="arrow" className="size-5 rotate-180" flip />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label={labels.next} className="grid size-12 place-items-center rounded-full bg-brand text-white hover:bg-brand-dark">
          <Icon name="arrow" className="size-5" flip />
        </button>
      </div>
      <ul ref={track} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-2 sm:mx-0 sm:px-0">
        {items.map((p) => (
          <li key={p.slug} className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]">
            {p.href ? (
              <Link href={p.href} className="group block">
              <div className="relative aspect-[4/3.3] overflow-hidden rounded-[22px] bg-frame">
                <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 82vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute start-3.5 top-3.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-brand">{p.service}</span>
                <span className="absolute end-3.5 bottom-3.5 grid size-11 place-items-center rounded-full bg-white text-brand shadow-md transition-colors group-hover:bg-leaf">
                  <Icon name="arrow" className="size-5" flip />
                </span>
              </div>
              <p className="mt-4 text-xl font-bold">{p.name}</p>
            </Link>
            ) : (
              <div className="group block">
              <div className="relative aspect-[4/3.3] overflow-hidden rounded-[22px] bg-frame">
                <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 82vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute start-3.5 top-3.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-brand">{p.service}</span>
                <span className="absolute end-3.5 bottom-3.5 grid size-11 place-items-center rounded-full bg-white text-brand shadow-md transition-colors group-hover:bg-leaf">
                  <Icon name="arrow" className="size-5" flip />
                </span>
              </div>
              <p className="mt-4 text-xl font-bold">{p.name}</p>
            </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
