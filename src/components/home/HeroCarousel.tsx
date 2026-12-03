"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/ButtonLink";

export type HeroSlide = {
  eyebrow: string;
  title: string;
  text: string;
  image: { src: string; alt: string };
  /** Main button; falls back to the shared quote button. */
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
};

type Props = {
  slides: HeroSlide[];
  quote: { href: string; label: string; external?: boolean };
  labels: { previous: string; next: string; goToSlide: string };
  rtl: boolean;
  badge: React.ReactNode;
};

/** Time each slide is shown (ms). */
const INTERVAL = 5000;

/** Full-width image carousel with auto-play (paused while a control has keyboard focus, or with reduced motion). */
export function HeroCarousel({ slides, quote, labels, rtl, badge }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((n: number) => setIndex((n + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Restarts on every slide change, so a slide picked by hand also gets the full time.
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [index, paused, slides.length]);

  return (
    <section
      aria-roledescription="carousel"
      className="relative overflow-hidden bg-brand-deep md:mx-4 md:mt-4 md:rounded-[26px]"
      onFocusCapture={(e) => setPaused(e.target.matches(":focus-visible"))}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(rtl ? index - 1 : index + 1);
        if (e.key === "ArrowLeft") go(rtl ? index + 1 : index - 1);
      }}
    >
      <span className="absolute inset-y-0 start-0 z-20 w-2.5 bg-leaf" aria-hidden="true" />
      <div className="relative h-[640px] sm:h-[660px]">
        {slides.map((s, i) => (
          <div
            key={s.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${slides.length}`}
            aria-hidden={i !== index}
            inert={i !== index}
            className={`absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
          >
            <Image src={s.image.src} alt={s.image.alt} fill priority={i === 0} sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(6,56,46,.9)_0%,rgba(6,56,46,.55)_55%,rgba(6,56,46,.35)_100%)] md:bg-[linear-gradient(90deg,rgba(6,56,46,.96)_0%,rgba(6,56,46,.85)_38%,rgba(6,56,46,.2)_68%,rgba(6,56,46,0)_85%)] md:rtl:bg-[linear-gradient(270deg,rgba(6,56,46,.96)_0%,rgba(6,56,46,.85)_38%,rgba(6,56,46,.2)_68%,rgba(6,56,46,0)_85%)]" />
            <div className="absolute inset-x-0 bottom-28 px-6 text-white sm:px-12 md:top-0 md:bottom-40 md:flex md:max-w-2xl md:flex-col md:justify-end lg:ps-16">
              <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.12em] text-leaf-light uppercase">
                <span className="h-0.5 w-7 bg-leaf" aria-hidden="true" />
                {s.eyebrow}
              </p>
              {i === 0 ? (
                <h1 className="mt-4 text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">{s.title}</h1>
              ) : (
                <h2 className="mt-4 text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">{s.title}</h2>
              )}
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#d9e7e1] sm:text-lg">{s.text}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                {s.primary ? (
                  <Link href={s.primary.href} className={buttonClass("leaf")}>
                    {s.primary.label} <Icon name="arrow" className="size-4" flip />
                  </Link>
                ) : quote.external ? (
                  <a href={quote.href} target="_blank" rel="noopener noreferrer" className={buttonClass("leaf")}>
                    {quote.label} <Icon name="arrow" className="size-4" flip />
                  </a>
                ) : (
                  <Link href={quote.href} className={buttonClass("leaf")}>
                    {quote.label} <Icon name="arrow" className="size-4" flip />
                  </Link>
                )}
                {s.secondary && (
                  <Link href={s.secondary.href} className={buttonClass("outlineLight")}>
                    {s.secondary.label}
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}

        <div className="absolute end-6 top-6 z-10 hidden sm:block">{badge}</div>

        {/* Controls */}
        <div className="absolute inset-x-6 bottom-8 z-10 flex items-center justify-between sm:inset-x-12 md:bottom-24 lg:ps-4">
          <div className="flex gap-2">
            {slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => go(i)}
                aria-label={`${labels.goToSlide} ${i + 1}`}
                aria-current={i === index}
                className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-leaf" : "w-2.5 bg-white/50 hover:bg-white/80"}`}
              />
            ))}
          </div>
          <div className="flex gap-2.5">
            <button type="button" onClick={() => go(index - 1)} aria-label={labels.previous} className="grid size-12 place-items-center rounded-full border-[1.5px] border-white/50 bg-brand-deep/70 text-white hover:bg-brand-deep">
              <Icon name="arrow" className="size-5 rotate-180" flip />
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label={labels.next} className="grid size-12 place-items-center rounded-full bg-leaf text-brand-deep hover:bg-leaf-light">
              <Icon name="arrow" className="size-5" flip />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
