"use client";

import { upload } from "@vercel/blob/client";
import { useRouter } from "next/navigation";
import { useActionState, useMemo, useRef, useState, useTransition } from "react";
import { loginAction, logoutAction, resetPhotoAction, savePhotoAction } from "./actions";

export type Slot = { key: string; label: string; usedOn: string; src: string; custom: boolean };

const btn = "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-bold transition-colors disabled:opacity-50";

export function LoginForm() {
  const [error, action, pending] = useActionState(loginAction, null);
  return (
    <main className="mx-auto max-w-sm px-5 py-20">
      <h1 className="text-2xl font-bold">Photo manager</h1>
      <p className="mt-2 text-[#5b6661]">Log in to change the photos on the website.</p>
      <form action={action} className="mt-6 space-y-3">
        <input
          type="password"
          name="password"
          required
          autoFocus
          autoComplete="current-password"
          placeholder="Password"
          className="w-full rounded-xl border border-[#d5ddd9] bg-white px-4 py-3 text-base outline-none focus:border-[#0B5D4B]"
        />
        {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
        <button disabled={pending} className={`${btn} w-full bg-[#0B5D4B] py-3 text-white hover:bg-[#084638]`}>
          {pending ? "Checking…" : "Log in"}
        </button>
      </form>
    </main>
  );
}

export function PhotoManager({ slots }: { slots: Slot[] }) {
  const [query, setQuery] = useState("");
  const [, startTransition] = useTransition();
  const router = useRouter();
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? slots.filter((s) => `${s.label} ${s.usedOn} ${s.key}`.toLowerCase().includes(q)) : slots;
  }, [slots, query]);
  const customCount = slots.filter((s) => s.custom).length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Photo manager</h1>
          <p className="mt-1 text-sm text-[#5b6661]">
            {slots.length} photos · {customCount} replaced. Changes appear on the website within a few seconds.
          </p>
        </div>
        <button
          onClick={() => startTransition(async () => { await logoutAction(); router.refresh(); })}
          className={`${btn} border border-[#d5ddd9] bg-white hover:bg-[#eef2f0]`}
        >
          Log out
        </button>
      </header>

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search: kitchen, door, Projects…"
        className="mt-6 w-full rounded-xl border border-[#d5ddd9] bg-white px-4 py-3 text-base outline-none focus:border-[#0B5D4B]"
      />

      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((s) => (
          <PhotoCard key={s.key} slot={s} />
        ))}
      </ul>
      {shown.length === 0 && <p className="mt-10 text-center text-[#5b6661]">No photos match “{query}”.</p>}
    </main>
  );
}

function PhotoCard({ slot }: { slot: Slot }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<{ busy: boolean; msg?: string; error?: boolean }>({ busy: false });
  const [preview, setPreview] = useState<string | null>(null);

  async function onFile(file: File | undefined) {
    if (!file) return;
    setStatus({ busy: true, msg: "Preparing…" });
    try {
      const { blob, ext } = await shrink(file);
      setPreview(URL.createObjectURL(blob));
      setStatus({ busy: true, msg: "Uploading 0%" });
      const res = await upload(`site-photos/${slot.key}/${Date.now()}.${ext}`, blob, {
        access: "public",
        handleUploadUrl: "/api/admin/photo-upload",
        contentType: blob.type,
        onUploadProgress: ({ percentage }) => setStatus({ busy: true, msg: `Uploading ${Math.round(percentage)}%` }),
      });
      setStatus({ busy: true, msg: "Publishing…" });
      const out = await savePhotoAction(slot.key, res.url);
      if (out.error) throw new Error(out.error);
      setStatus({ busy: false, msg: "Updated ✓" });
      router.refresh();
    } catch (err) {
      setPreview(null);
      setStatus({ busy: false, error: true, msg: err instanceof Error ? err.message : "Upload failed." });
    } finally {
      if (input.current) input.current.value = "";
    }
  }

  async function onReset() {
    if (!confirm("Go back to the original photo?")) return;
    setStatus({ busy: true, msg: "Resetting…" });
    const out = await resetPhotoAction(slot.key);
    setPreview(null);
    setStatus(out.error ? { busy: false, error: true, msg: out.error } : { busy: false, msg: "Original restored ✓" });
    router.refresh();
  }

  return (
    <li className="overflow-hidden rounded-2xl bg-white shadow-[0_8px_24px_rgba(29,35,32,0.07)]">
      <div className="relative aspect-[16/10] bg-[#e4e9e7]">
        {/* eslint-disable-next-line @next/next/no-img-element -- admin preview, no optimisation needed */}
        <img src={preview ?? slot.src} alt="" className="absolute inset-0 size-full object-cover" loading="lazy" />
        <span className={`absolute start-3 top-3 rounded-full px-2.5 py-1 text-xs font-bold ${slot.custom ? "bg-[#9BD36F] text-[#073d31]" : "bg-white/90 text-[#5b6661]"}`}>
          {slot.custom ? "Your photo" : "Original"}
        </span>
      </div>
      <div className="p-4">
        <h2 className="font-bold leading-snug">{slot.label}</h2>
        <p className="mt-1 text-xs text-[#5b6661]">Used on: {slot.usedOn}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/heic,image/heif" hidden onChange={(e) => onFile(e.target.files?.[0])} />
          <button disabled={status.busy} onClick={() => input.current?.click()} className={`${btn} bg-[#0B5D4B] text-white hover:bg-[#084638]`}>
            Replace
          </button>
          {slot.custom && (
            <button disabled={status.busy} onClick={onReset} className={`${btn} border border-[#d5ddd9] hover:bg-[#eef2f0]`}>
              Reset
            </button>
          )}
          {status.msg && <span className={`text-sm font-semibold ${status.error ? "text-red-700" : "text-[#0B5D4B]"}`}>{status.msg}</span>}
        </div>
      </div>
    </li>
  );
}

/**
 * Resizes phone photos (often 4000px+ and several MB) to at most 2400px wide
 * before upload, so uploads are quick and pages stay fast.
 */
async function shrink(file: File): Promise<{ blob: Blob; ext: string }> {
  const MAX = 2400;
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("This file type can't be read here. Please use a JPG or PNG photo.");
  }
  const scale = Math.min(1, MAX / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const toBlob = (type: string) => new Promise<Blob | null>((r) => canvas.toBlob(r, type, 0.85));
  const webp = await toBlob("image/webp");
  if (webp && webp.type === "image/webp") return { blob: webp, ext: "webp" };
  const jpeg = await toBlob("image/jpeg");
  if (!jpeg) throw new Error("Could not process this photo.");
  return { blob: jpeg, ext: "jpg" };
}
