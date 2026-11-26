"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { track } from "@/lib/analytics";
import {
  acceptAttribute,
  limits,
  textFields,
  validateContact,
  validateField,
  validateFiles,
  type ContactErrors,
  type TextField,
} from "@/lib/contact";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/ButtonLink";

type Status = "idle" | "sending" | "success" | "error";
type FormError = keyof Dictionary["form"]["errors"];
export type ServiceOptionGroup = { id: string; name: string; services: { slug: string; name: string }[] };

const empty = { name: "", company: "", email: "", phone: "", location: "", message: "", website: "" };
type Values = typeof empty;

const noSubscribe = () => () => {};
const readServiceParam = () => new URLSearchParams(window.location.search).get("service");

const formatSize = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

/**
 * Quote request form (requirements document, "Quote request form"):
 * name, company, phone, email, services (multi-select), project location,
 * message and plans/photos upload.
 *
 * Validates in the browser (on blur and on submit) with the same rules the
 * server uses, then POSTs multipart form data to /api/contact and shows
 * success or error feedback in the visitor's language. A service can be
 * preselected with ?service=<slug> (used by the quote buttons on service pages).
 */
export function ContactForm({ locale, t, serviceGroups }: { locale: Locale; t: Dictionary["form"]; serviceGroups: ServiceOptionGroup[] }) {
  const [values, setValues] = useState<Values>(empty);
  // null = the visitor has not changed the selection yet: use ?service=<slug> from the URL.
  const [picked, setServices] = useState<string[] | null>(null);
  const urlService = useSyncExternalStore(noSubscribe, readServiceParam, () => null);
  const services = picked ?? (urlService && serviceGroups.some((g) => g.services.some((s) => s.slug === urlService)) ? [urlService] : []);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<FormError | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const update = (field: keyof Values, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (field !== "website" && errors[field]) setErrors((e) => ({ ...e, [field]: validateField(field, value.trim()) }));
  };

  const onBlur = (field: TextField) => setErrors((e) => ({ ...e, [field]: validateField(field, values[field].trim()) }));

  const toggleService = (slug: string) => setServices(services.includes(slug) ? services.filter((s) => s !== slug) : [...services, slug]);

  const setFileList = (next: File[]) => {
    setFiles(next);
    setErrors((e) => ({ ...e, files: validateFiles(next) }));
  };

  const addFiles = (picked: FileList | null) => {
    if (!picked?.length) return;
    const known = new Set(files.map((f) => `${f.name}:${f.size}`));
    setFileList([...files, ...Array.from(picked).filter((f) => !known.has(`${f.name}:${f.size}`))]);
    if (fileInput.current) fileInput.current.value = "";
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()])) as Values;
    const found = validateContact({ ...data, services }, files);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      setFormError("fixFields");
      const first = [...textFields, "files" as const].find((f) => found[f]);
      if (first) document.getElementById(`cf-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    setFormError(null);
    const body = new FormData();
    for (const [k, v] of Object.entries(data)) body.append(k, v);
    for (const s of services) body.append("services", s);
    for (const f of files) body.append("files", f);
    body.append("lang", locale);

    try {
      const res = await fetch("/api/contact", { method: "POST", body });
      if (res.ok) {
        track("generate_lead", { form: "quote", services: services.join(","), files: files.length, language: locale });
        setStatus("success");
        setValues(empty);
        setServices([]);
        setFiles([]);
        return;
      }
      const json = await res.json().catch(() => ({}));
      if (res.status === 422 && json.errors) {
        setErrors(json.errors);
        setFormError("fixFields");
      } else if (res.status === 429) setFormError("rateLimited");
      else if (res.status === 503) setFormError("notConfigured");
      else setFormError("server");
      setStatus("error");
    } catch {
      setFormError("network");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-center rounded-[22px] bg-pale px-6 py-14 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-brand text-leaf">
          <Icon name="check" className="size-8" />
        </span>
        <p className="mt-5 text-2xl font-bold">{t.successTitle}</p>
        <p className="mt-2 text-muted">{t.successText}</p>
        <button type="button" onClick={() => setStatus("idle")} className={`${buttonClass("outline", "sm")} mt-7`}>
          {t.sendAnother}
        </button>
      </div>
    );
  }

  const errorText = (name: keyof ContactErrors) =>
    errors[name] && (
      <p id={`cf-${name}-error`} className="mt-1.5 text-sm text-[#b3261e]">
        {t.errors[errors[name]!]}
      </p>
    );

  const labelFor = (name: string, label: string, optional: boolean) => (
    <label htmlFor={`cf-${name}`} className="mb-2 block text-sm font-semibold">
      {label} {optional ? <span className="font-normal text-muted">({t.optional})</span> : <span className="text-[#b3261e]" aria-hidden="true">*</span>}
    </label>
  );

  const inputClass = (name: keyof ContactErrors) =>
    `w-full rounded-xl border-[1.5px] bg-[#FAFBF8] px-4 text-[15px] outline-none transition-colors focus:border-brand focus:bg-white ${errors[name] ? "border-[#b3261e]" : "border-frame"}`;
  const a11y = (name: keyof ContactErrors) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `cf-${name}-error` : undefined,
  });

  const text = (name: TextField, label: string, opts: { optional?: boolean; type?: string; autoComplete?: string; ltr?: boolean; max?: number; placeholder: string; inputMode?: "tel" }) => (
    <div>
      {labelFor(name, label, !!opts.optional)}
      <input
        id={`cf-${name}`}
        name={name}
        type={opts.type ?? "text"}
        autoComplete={opts.autoComplete}
        inputMode={opts.inputMode}
        dir={opts.ltr ? "ltr" : undefined}
        maxLength={opts.max}
        value={values[name]}
        onChange={(e) => update(name, e.target.value)}
        onBlur={() => onBlur(name)}
        placeholder={opts.placeholder}
        required={!opts.optional}
        className={`${inputClass(name)} h-13 ${opts.ltr ? "rtl:text-right" : ""}`}
        {...a11y(name)}
      />
      {errorText(name)}
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-[22px] bg-white p-6 shadow-[0_12px_34px_rgba(29,35,32,0.08)] sm:p-9">
      <h2 className="text-2xl font-bold">{t.title}</h2>
      <p className="mt-1 mb-7 text-sm text-muted">{t.subtitle}</p>

      <div className="grid gap-5 sm:grid-cols-2">
        {text("name", t.name, { autoComplete: "name", max: limits.name, placeholder: t.namePlaceholder })}
        {text("company", t.company, { optional: true, autoComplete: "organization", max: limits.company, placeholder: t.companyPlaceholder })}
        {text("email", t.email, { type: "email", autoComplete: "email", ltr: true, max: limits.email, placeholder: t.emailPlaceholder })}
        {text("phone", t.phone, { optional: true, type: "tel", autoComplete: "tel", inputMode: "tel", ltr: true, max: 30, placeholder: t.phonePlaceholder })}

        {/* Services: multi-select as checkbox chips, grouped like the Services hub */}
        <fieldset className="sm:col-span-2">
          <legend className="mb-1 text-sm font-semibold">
            {t.services} <span className="font-normal text-muted">({t.optional})</span>
          </legend>
          <p className="mb-3 text-sm text-muted">{t.servicesHint}</p>
          <div className="grid gap-4">
            {serviceGroups.map((g) => (
              <div key={g.id}>
                <p className="mb-2 flex items-center gap-2 text-xs font-bold tracking-[0.1em] text-brand uppercase">
                  <span className="size-1.5 bg-leaf" aria-hidden="true" />
                  {g.name}
                </p>
                <div className="flex flex-wrap gap-2">
                  {g.services.map((s) => {
                    const checked = services.includes(s.slug);
                    return (
                      <label
                        key={s.slug}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-[1.5px] px-3.5 py-2 text-sm font-medium transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-leaf ${checked ? "border-brand bg-brand text-white" : "border-frame bg-[#FAFBF8] hover:border-brand"}`}
                      >
                        <input type="checkbox" name="services" value={s.slug} checked={checked} onChange={() => toggleService(s.slug)} className="sr-only" />
                        {checked && <Icon name="check" className="size-4" />}
                        {s.name}
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </fieldset>

        <div className="sm:col-span-2">
          {text("location", t.location, { optional: true, autoComplete: "address-level2", max: limits.location, placeholder: t.locationPlaceholder })}
        </div>

        <div className="sm:col-span-2">
          {labelFor("message", t.message, false)}
          <textarea id="cf-message" name="message" rows={5} maxLength={limits.message} value={values.message} onChange={(e) => update("message", e.target.value)} onBlur={() => onBlur("message")} placeholder={t.messagePlaceholder} required className={`${inputClass("message")} resize-y py-3.5`} {...a11y("message")} />
          {errorText("message")}
        </div>

        {/* Plans and photos upload */}
        <div className="sm:col-span-2">
          {labelFor("files", t.files, true)}
          <div className={`rounded-xl border-[1.5px] border-dashed p-4 ${errors.files ? "border-[#b3261e]" : "border-frame"} bg-[#FAFBF8]`}>
            <div className="flex flex-wrap items-center gap-3">
              <input ref={fileInput} id="cf-files" name="files" type="file" multiple accept={acceptAttribute} onChange={(e) => addFiles(e.target.files)} className="sr-only" {...a11y("files")} aria-describedby={`cf-files-hint${errors.files ? " cf-files-error" : ""}`} />
              <label htmlFor="cf-files" className={`${buttonClass("outline", "sm")} cursor-pointer`}>
                <Icon name="upload" className="size-4" /> {t.filesChoose}
              </label>
              <span id="cf-files-hint" className="text-sm text-muted">{t.filesHint}</span>
            </div>
            {files.length > 0 && (
              <ul className="mt-4 grid gap-2">
                {files.map((f) => (
                  <li key={`${f.name}:${f.size}`} className="flex items-center justify-between gap-3 rounded-lg bg-white px-3 py-2 text-sm">
                    <span className="min-w-0 truncate" dir="ltr">{f.name}</span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="text-muted" dir="ltr">{formatSize(f.size)}</span>
                      <button type="button" onClick={() => setFileList(files.filter((x) => x !== f))} className="font-semibold text-brand hover:underline" aria-label={`${t.removeFile}: ${f.name}`}>
                        {t.removeFile}
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {errorText("files")}
        </div>
      </div>

      {/* Honeypot: hidden from people and screen readers */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update("website", e.target.value)} />
      </div>

      {formError && (
        <p role="alert" className="mt-6 rounded-xl border border-[#f1c4c0] bg-[#fdf1f0] px-4 py-3 text-sm text-[#8c1d18]">
          {t.errors[formError]}
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className={`${buttonClass("brand")} mt-7 disabled:cursor-wait disabled:opacity-70`}>
        {status === "sending" ? t.sending : t.submit}
        {status !== "sending" && <Icon name="arrow" className="size-4" flip />}
      </button>
    </form>
  );
}
