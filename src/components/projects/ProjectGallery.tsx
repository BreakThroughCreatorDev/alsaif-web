"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";

export type GalleryProject = {
  slug: string;
  href: string;
  name: string;
  location: string;
  category: string;
  categoryLabel: string;
  photos: number;
  cover: { src: string; alt: string };
};

type Labels = { all: string; category: string; photos: string; empty: string; viewProject: string };

/** Recent projects with category tabs; each card links to the project's own page. */
export function ProjectGallery({ projects, categories, labels }: { projects: GalleryProject[]; categories: { id: string; label: string }[]; labels: Labels }) {
  const [category, setCategory] = useState("all");
  const visible = useMemo(() => projects.filter((p) => category === "all" || p.category === category), [projects, category]);
  const tabs = [{ id: "all", label: labels.all }, ...categories.filter((c) => projects.some((p) => p.category === c.id))];

  return (
    <div>
      <div role="tablist" aria-label={labels.category} className="mb-10 flex flex-wrap justify-center gap-2">
        {tabs.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={category === c.id}
            onClick={() => setCategory(c.id)}
            className={`rounded-full border-[1.5px] px-4 py-2 text-sm font-semibold transition-colors ${category === c.id ? "border-brand bg-brand text-white" : "border-frame bg-white hover:border-brand"}`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-frame p-10 text-center text-muted">{labels.empty}</p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <li key={p.slug}>
              <Link href={p.href} className="group block h-full overflow-hidden rounded-[22px] bg-[#1b1c1b] text-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute start-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-brand">{p.categoryLabel}</span>
                  {p.photos > 1 && (
                    <span className="absolute end-3 top-3 flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold">
                      <Icon name="expand" className="size-3.5" /> {p.photos} {labels.photos}
                    </span>
                  )}
                </div>
                <div className="px-5 py-4">
                  <p className="text-lg font-bold leading-snug">{p.name}</p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-white/75">
                    <Icon name="pin" className="size-4 shrink-0 text-leaf" /> {p.location}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-leaf">
                    {labels.viewProject} <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" flip />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
