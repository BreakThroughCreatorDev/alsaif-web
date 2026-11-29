import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { getDictionary } from "@/i18n/dictionaries";
import { extensionOf, limits, normalizeContact, validateContact } from "@/lib/contact";
import { getService } from "@/lib/services";

/**
 * Quote request endpoint: POST /api/contact (multipart/form-data)
 *
 * Behaviour:
 *  1. Rejects bodies over the upload limit and anything that is not form data.
 *  2. Honeypot field filled  -> pretend success, store and send nothing (spam bot).
 *  3. Validates with the same rules as the browser form -> 422 { errors }.
 *  4. Simple per-IP rate limit (5 requests / 10 minutes) -> 429.
 *  5. Stores the lead (JSON + uploaded files) under LEADS_DIR (default ./.data/leads).
 *  6. Emails the sales team through Resend (https://resend.com), with the files
 *     attached, when RESEND_API_KEY and CONTACT_TO_EMAIL are set, and sends the
 *     visitor a confirmation email in their language -> 200 { ok: true }.
 *     If the team email fails -> 502.
 *  7. If email is not configured:
 *       - development: logs the request and returns 200 { ok: true, delivered: false };
 *       - production: returns 503 unless the lead was stored, so no enquiry is
 *         silently lost; the visitor is told to call or WhatsApp instead.
 */

const MAX_BODY = limits.filesBytes + 64 * 1024;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>(); // per-instance memory; use a shared store if you scale out

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

const safeName = (name: string) => name.replace(/[^\w.\-]+/g, "_").slice(-80) || "file";

/**
 * Saves the lead to disk. On hosts with a read-only or temporary file system
 * (most serverless platforms) point LEADS_DIR at a mounted volume, or rely on
 * the email copy. Returns false if storing failed.
 */
async function storeLead(id: string, lead: object, files: File[]) {
  const dir = path.resolve(process.env.LEADS_DIR ?? path.join(/* turbopackIgnore: true */ process.cwd(), ".data", "leads"), id);
  try {
    await mkdir(/* turbopackIgnore: true */ dir, { recursive: true });
    for (const f of files) await writeFile(path.join(/* turbopackIgnore: true */ dir, safeName(f.name)), Buffer.from(await f.arrayBuffer()));
    await writeFile(path.join(/* turbopackIgnore: true */ dir, "lead.json"), JSON.stringify(lead, null, 2));
    return true;
  } catch (err) {
    console.error("[contact] Could not store lead", err);
    return false;
  }
}

async function sendEmail(apiKey: string, payload: object) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY) return Response.json({ errors: { files: "filesTooLarge" } }, { status: 422 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  const raw: Record<string, unknown> = {};
  for (const key of ["name", "company", "email", "phone", "contactPerson", "contactNumber", "location", "message", "website", "lang"]) raw[key] = form.get(key);
  raw.services = form.getAll("services");
  const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);

  const data = normalizeContact(raw);
  const lang = raw.lang === "ar" ? "ar" : "en";

  if (data.website) return Response.json({ ok: true });

  const errors = validateContact(data, files);
  if (Object.keys(errors).length > 0) return Response.json({ errors }, { status: 422 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  // Keep only real services, by their English name for the sales team.
  const serviceNames = data.services.map((s) => (s === "other" ? "Other" : getService(s)?.name.en)).filter((s): s is string => Boolean(s));

  const receivedAt = new Date();
  const id = `${receivedAt.toISOString().replace(/[:.]/g, "-")}-${Math.random().toString(36).slice(2, 8)}`;
  const { website: _honeypot, ...fields } = data;
  void _honeypot;
  const lead = { id, receivedAt: receivedAt.toISOString(), lang, ...fields, services: serviceNames, files: files.map((f) => ({ name: f.name, size: f.size, type: f.type })) };
  const stored = await storeLead(id, lead, files);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Al Saif Website <onboarding@resend.dev>";

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] Email not configured. Quote request received:", lead);
      return Response.json({ ok: true, delivered: false });
    }
    if (stored) {
      console.warn("[contact] Email not configured: lead stored only.", id);
      return Response.json({ ok: true, delivered: false });
    }
    console.error("[contact] RESEND_API_KEY / CONTACT_TO_EMAIL not set and lead not stored.");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  const text = [
    `Name: ${data.name}`,
    `Company: ${data.company}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Contact person: ${data.contactPerson}`,
    `Contact number: ${data.contactNumber}`,
    `Services: ${serviceNames.join(", ") || "-"}`,
    `Project location: ${data.location || "-"}`,
    `Files: ${files.map((f) => f.name).join(", ") || "-"}`,
    `Language: ${lang === "ar" ? "Arabic" : "English"}`,
    `Reference: ${id}`,
    "",
    data.message,
  ].join("\n");

  try {
    const attachments = await Promise.all(
      files.map(async (f) => ({ filename: safeName(f.name) || `file.${extensionOf(f.name)}`, content: Buffer.from(await f.arrayBuffer()).toString("base64") })),
    );
    await sendEmail(apiKey, {
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: data.email,
      subject: `Quote request from ${data.name}${data.company ? ` (${data.company})` : ""}`,
      text,
      ...(attachments.length ? { attachments } : {}),
    });
  } catch (err) {
    console.error("[contact] Team email failed", err);
    if (!stored) return Response.json({ error: "send_failed" }, { status: 502 });
  }

  // Confirmation to the visitor, in their language. A failure here does not fail the request.
  const c = getDictionary(lang).form.confirmEmail;
  try {
    await sendEmail(apiKey, {
      from,
      to: [data.email],
      subject: c.subject,
      text: [`${c.greeting} ${data.name},`, "", c.body, "", serviceNames.length ? `${c.servicesLabel}: ${data.services.map((s) => (s === "other" ? c.other : getService(s)?.name[lang])).filter(Boolean).join(lang === "ar" ? "، " : ", ")}` : "", `${c.reference}: ${id}`, "", c.signoff].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n"),
    });
  } catch (err) {
    console.warn("[contact] Confirmation email failed", err);
  }

  return Response.json({ ok: true });
}
