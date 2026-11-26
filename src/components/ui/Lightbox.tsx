"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Icon } from "./Icon";

export type LightboxItem = { src: string; alt: string; caption?: string };

type Props = {
  items: LightboxItem[];
  index: number | null;
  onChange: (index: number | null) => void;
  labels: { close: string; previous: string; next: string };
  rtl: boolean;
};

/** Full-screen photo viewer with caption, keyboard (Esc / arrows) and focus handling. */
export function Lightbox({ items, index, onChange, labels, rtl }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      const step = (n: number) => onChange((index + n + items.length) % items.length);
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") step(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items.length, onChange, rtl]);

  if (index === null) return null;
  const item = items[index];
  const step = (n: number) => onChange((index + n + items.length) % items.length);

  return (
    <div role="dialog" aria-modal="true" aria-label={item.caption ?? item.alt} className="fixed inset-0 z-[60] flex flex-col bg-black/90 p-4 sm:p-8" onClick={() => onChange(null)}>
      <div className="flex justify-end">
        <button ref={closeRef} type="button" onClick={() => onChange(null)} aria-label={labels.close} className="grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
          <Icon name="close" className="size-6" />
        </button>
      </div>
      <div className="relative my-4 flex-1" onClick={(e) => e.stopPropagation()}>
        <Image src={item.src} alt={item.alt} fill sizes="100vw" className="rounded-xl object-contain" />
      </div>
      <div className="flex items-center justify-between gap-4 text-white" onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={() => step(-1)} aria-label={labels.previous} className="grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20">
          <Icon name="arrow" className="size-5 rotate-180" flip />
        </button>
        <p className="text-center text-lg font-semibold">
          {item.caption ?? item.alt}
          <span className="ms-3 text-sm font-normal text-white/60">{index + 1} / {items.length}</span>
        </p>
        <button type="button" onClick={() => step(1)} aria-label={labels.next} className="grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20">
          <Icon name="arrow" className="size-5" flip />
        </button>
      </div>
    </div>
  );
}
