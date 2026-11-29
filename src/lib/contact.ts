/**
 * Quote request form rules, shared by the browser form and the /api/contact
 * route so both sides validate the same way. Errors are returned as keys into
 * the dictionary's `form.errors`, so they display in the visitor's language.
 *
 * Fields (client's "Website Content" document, Nov 2026, "Enquiry form fields"):
 * full name, phone, email, company, contact number, contact person and service
 * (all required), project location (optional), message (required), files (optional).
 */
export type ContactInput = {
  name: string;
  company: string;
  email: string;
  phone: string;
  contactPerson: string;
  contactNumber: string;
  /** Service slugs chosen ("other" = Other). The form sends exactly one. */
  services: string[];
  location: string;
  message: string;
  /** Honeypot: hidden from real visitors; bots that fill it are ignored. */
  website: string;
};

/** The minimal file shape both browser File objects and server uploads share. */
export type UploadLike = { name: string; size: number; type: string };

export type ContactField = "name" | "company" | "email" | "phone" | "contactPerson" | "contactNumber" | "services" | "location" | "message" | "files";

export type ContactErrorKey =
  | "nameRequired" | "nameTooLong"
  | "companyRequired" | "companyTooLong"
  | "emailRequired" | "emailInvalid"
  | "phoneRequired" | "phoneInvalid"
  | "contactPersonRequired" | "contactPersonTooLong"
  | "contactNumberRequired" | "contactNumberInvalid"
  | "serviceRequired"
  | "locationTooLong"
  | "messageRequired" | "messageTooShort" | "messageTooLong"
  | "filesTooMany" | "fileType" | "filesTooLarge";

export type ContactErrors = Partial<Record<ContactField, ContactErrorKey>>;

export const limits = {
  name: 100,
  company: 150,
  email: 200,
  location: 150,
  messageMin: 10,
  message: 3000,
  /** Plans and photos: at most this many files… */
  files: 5,
  /** …and this many bytes in total (keeps requests within hosting limits). */
  filesBytes: 10 * 1024 * 1024,
} as const;

/** Allowed upload types: plans (PDF, DWG, DXF) and photos. */
export const allowedExtensions = ["pdf", "jpg", "jpeg", "png", "webp", "heic", "dwg", "dxf"] as const;
export const acceptAttribute = allowedExtensions.map((e) => `.${e}`).join(",");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Western and Arabic-Indic digits, spaces, +, -, ( ). 7–30 characters.
const phonePattern = /^[+()\-\s0-9٠-٩۰-۹]{7,30}$/;

export const textFields = ["name", "phone", "email", "company", "contactNumber", "contactPerson", "location", "message"] as const;
export type TextField = (typeof textFields)[number];

export function extensionOf(fileName: string) {
  const dot = fileName.lastIndexOf(".");
  return dot === -1 ? "" : fileName.slice(dot + 1).toLowerCase();
}

export function normalizeContact(input: Record<string, unknown>): ContactInput {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const list = Array.isArray(input.services) ? input.services : typeof input.services === "string" ? [input.services] : [];
  return {
    name: str(input.name),
    company: str(input.company),
    email: str(input.email),
    phone: str(input.phone),
    contactPerson: str(input.contactPerson),
    contactNumber: str(input.contactNumber),
    services: [...new Set(list.filter((s): s is string => typeof s === "string").map((s) => s.trim()).filter(Boolean))].slice(0, 30),
    location: str(input.location),
    message: str(input.message),
    website: str(input.website),
  };
}

export function validateField(field: TextField, value: string): ContactErrorKey | undefined {
  switch (field) {
    case "name":
      if (!value) return "nameRequired";
      if (value.length > limits.name) return "nameTooLong";
      return;
    case "company":
      if (!value) return "companyRequired";
      if (value.length > limits.company) return "companyTooLong";
      return;
    case "contactPerson":
      if (!value) return "contactPersonRequired";
      if (value.length > limits.name) return "contactPersonTooLong";
      return;
    case "contactNumber":
      if (!value) return "contactNumberRequired";
      if (!phonePattern.test(value)) return "contactNumberInvalid";
      return;
    case "email":
      if (!value) return "emailRequired";
      if (value.length > limits.email || !emailPattern.test(value)) return "emailInvalid";
      return;
    case "phone":
      if (!value) return "phoneRequired";
      if (!phonePattern.test(value)) return "phoneInvalid";
      return;
    case "location":
      if (value.length > limits.location) return "locationTooLong";
      return;
    case "message":
      if (!value) return "messageRequired";
      if (value.length < limits.messageMin) return "messageTooShort";
      if (value.length > limits.message) return "messageTooLong";
      return;
  }
}

export function validateFiles(files: UploadLike[]): ContactErrorKey | undefined {
  if (files.length > limits.files) return "filesTooMany";
  if (files.some((f) => !(allowedExtensions as readonly string[]).includes(extensionOf(f.name)))) return "fileType";
  if (files.reduce((sum, f) => sum + f.size, 0) > limits.filesBytes) return "filesTooLarge";
}

export function validateContact(data: ContactInput, files: UploadLike[] = []): ContactErrors {
  const errors: ContactErrors = {};
  for (const field of textFields) {
    const error = validateField(field, data[field]);
    if (error) errors[field] = error;
  }
  if (data.services.length === 0) errors.services = "serviceRequired";
  const fileError = validateFiles(files);
  if (fileError) errors.files = fileError;
  return errors;
}
