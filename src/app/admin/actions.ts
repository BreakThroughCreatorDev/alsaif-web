"use server";

import { del, list } from "@vercel/blob";
import { updateTag } from "next/cache";
import { isAdmin, logIn, logOut } from "@/lib/admin-auth";
import { photoManagerEnabled } from "@/lib/launch";
import { BLOB_PREFIX, isPhotoKey, PHOTOS_TAG } from "@/lib/images";

export async function loginAction(_prev: string | null, formData: FormData): Promise<string | null> {
  if (!photoManagerEnabled) return "The photo manager is turned off.";
  const ok = await logIn(String(formData.get("password") ?? ""));
  if (ok) return null;
  await new Promise((r) => setTimeout(r, 1000)); // slow down guessing
  return "Wrong password.";
}

export async function logoutAction() {
  await logOut();
}

async function blobsFor(key: string) {
  const urls: string[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: `${BLOB_PREFIX}${key}/`, cursor });
    urls.push(...page.blobs.map((b) => b.url));
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return urls;
}

/** Called after a browser upload finishes: keeps the new file, removes older ones, refreshes the site. */
export async function savePhotoAction(key: string, url: string): Promise<{ error?: string }> {
  if (!photoManagerEnabled) return { error: "The photo manager is turned off." };
  if (!(await isAdmin())) return { error: "Please log in again." };
  if (!isPhotoKey(key)) return { error: "Unknown photo." };
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return { error: "Invalid upload." };
  }
  if (!parsed.hostname.endsWith(".public.blob.vercel-storage.com") || !parsed.pathname.startsWith(`/${BLOB_PREFIX}${key}/`)) {
    return { error: "Invalid upload." };
  }
  const old = (await blobsFor(key)).filter((u) => u !== url);
  if (old.length) await del(old);
  updateTag(PHOTOS_TAG);
  return {};
}

/** Removes the uploaded photo so the original comes back. */
export async function resetPhotoAction(key: string): Promise<{ error?: string }> {
  if (!photoManagerEnabled) return { error: "The photo manager is turned off." };
  if (!(await isAdmin())) return { error: "Please log in again." };
  if (!isPhotoKey(key)) return { error: "Unknown photo." };
  const urls = await blobsFor(key);
  if (urls.length) await del(urls);
  updateTag(PHOTOS_TAG);
  return {};
}
