"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Lightbox, type LightboxItem } from "@/components/ui/Lightbox";

/** 3-up rounded-card photo gallery (brochure style) that opens in a lightbox. */
export function ServiceGallery({ items, labels, rtl }: { items: LightboxItem[]; labels: { enlarge: string; close: string; previous: string; next: string }; rtl: boolean }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className="grid gap-3.5 rounded-[26px] bg-frame p-3.5 sm:grid-cols-3">
        {items.map((item, i) => (
          <li key={item.src}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`${labels.enlarge}: ${item.alt}`} className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl">
              <Image src={item.src} alt={item.alt} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute end-3 bottom-3 grid size-10 place-items-center rounded-full bg-white/90 text-brand">
                <Icon name="expand" className="size-5" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={items} index={open} onChange={setOpen} labels={labels} rtl={rtl} />
    </>
  );
}
