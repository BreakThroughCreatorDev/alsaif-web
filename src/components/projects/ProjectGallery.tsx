"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Lightbox } from "@/components/ui/Lightbox";

export type GalleryProject = {
  slug: string;
  name: string;
  serviceSlug: string;
  serviceName: string;
  clientType: string;
  clientTypeLabel: string;
  image: { src: string; alt: string };
};

type Props = {
  projects: GalleryProject[];
  services: { slug: string; name: string }[];
  clientTypes: { id: string; label: string }[];
  labels: { filterService: string; filterClient: string; all: string; empty: string; count: string; enlarge: string; close: string; previous: string; next: string };
  rtl: boolean;
};

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border-[1.5px] px-4 py-2 text-sm font-semibold transition-colors ${active ? "border-brand bg-brand text-white" : "border-frame bg-white hover:border-brand"}`}
    >
      {children}
    </button>
  );
}

/** Filterable project gallery (by service and client type) with a captioned lightbox. */
export function ProjectGallery({ projects, services, clientTypes, labels, rtl }: Props) {
  const [service, setService] = useState("all");
  const [client, setClient] = useState("all");
  const [open, setOpen] = useState<number | null>(null);

  const visible = useMemo(
    () => projects.filter((p) => (service === "all" || p.serviceSlug === service) && (client === "all" || p.clientType === client)),
    [projects, service, client],
  );

  return (
    <div>
      <div className="mb-10 grid gap-5 rounded-[22px] bg-mist p-5 sm:p-6 lg:grid-cols-2">
        <fieldset>
          <legend className="mb-2.5 text-xs font-bold tracking-[0.12em] text-brand uppercase">{labels.filterService}</legend>
          <div className="flex flex-wrap gap-2">
            <Chip active={service === "all"} onClick={() => setService("all")}>{labels.all}</Chip>
            {services.map((s) => (
              <Chip key={s.slug} active={service === s.slug} onClick={() => setService(s.slug)}>{s.name}</Chip>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2.5 text-xs font-bold tracking-[0.12em] text-brand uppercase">{labels.filterClient}</legend>
          <div className="flex flex-wrap gap-2">
            <Chip active={client === "all"} onClick={() => setClient("all")}>{labels.all}</Chip>
            {clientTypes.map((c) => (
              <Chip key={c.id} active={client === c.id} onClick={() => setClient(c.id)}>{c.label}</Chip>
            ))}
          </div>
        </fieldset>
      </div>

      <p className="mb-5 text-sm text-muted" aria-live="polite">
        {visible.length} {labels.count}
      </p>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-frame p-10 text-center text-muted">{labels.empty}</p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <li key={p.slug}>
              <button type="button" onClick={() => setOpen(i)} className="group block w-full text-start" aria-label={`${labels.enlarge}: ${p.name}`}>
                <div className="rounded-[24px] bg-frame p-2.5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image src={p.image.src} alt={p.image.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute start-3 top-3 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-brand">{p.serviceName}</span>
                    <span className="absolute end-3 bottom-3 grid size-10 place-items-center rounded-full bg-white/90 text-brand opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <Icon name="expand" className="size-5" />
                    </span>
                  </div>
                </div>
                <p className="mt-3.5 text-lg font-bold">{p.name}</p>
                <p className="text-sm text-muted">{p.clientTypeLabel}</p>
              </button>
            </li>
          ))}
        </ul>
      )}

      <Lightbox
        items={visible.map((p) => ({ src: p.image.src, alt: p.image.alt, caption: `${p.name} · ${p.serviceName}` }))}
        index={open}
        onChange={setOpen}
        labels={labels}
        rtl={rtl}
      />
    </div>
  );
}
