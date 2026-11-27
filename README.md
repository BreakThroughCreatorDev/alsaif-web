# Al Saif website

Bilingual (English / Arabic) company website for Al Saif, built with Next.js 16 (App Router), TypeScript and Tailwind CSS 4. Design follows the approved "Design 3" homepage template, in the company-profile colours.

## Run

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Languages

- Every page exists at `/en/...` and `/ar/...`. Arabic pages render right-to-left (`dir="rtl"`), and layout, arrows and carousels mirror.
- Visiting a URL without a language (e.g. `/` or `/services`) redirects to the visitor's language:
  1. the language they last chose with the header switch (`NEXT_LOCALE` cookie), else
  2. their browser language (`Accept-Language`), else
  3. English.
  This logic lives in `src/proxy.ts`.
- The header language switch opens the same page in the other language and remembers the choice.
- Interface text: `src/i18n/dictionaries/en.ts` and `ar.ts` (same shape, type-checked).
- Content in both languages: `src/lib/services.ts`, `projects.ts`, `site.ts`, `images.ts`.
- `hreflang` alternates, per-language titles and descriptions, and a bilingual `sitemap.xml` are generated automatically.

**All Arabic text was written for this build and must be reviewed by a native Arabic speaker before launch.** The requirements forbid machine translation and ask for the brochure's own Arabic copy to be reused.

## Pages

| URL | Content |
|---|---|
| `/[lang]` | Home: hero carousel, key facts, about, all services, Made in Oman, featured projects carousel, why choose us, quote CTA |
| `/[lang]/about` | Company story, capabilities, facts, strengths, Made in Oman |
| `/[lang]/services` | Services hub, grouped as Products / Fit-out & Finishing / Technical & Site Works |
| `/[lang]/services/[slug]` | One page per service (17), from `src/lib/services.ts` |
| `/[lang]/projects` | Gallery of the 12 captioned projects, filter by service and client type, lightbox |
| `/[lang]/contact` | Contact details, quote request form, map |
| `/[lang]/privacy` | Privacy policy (draft) |

## Quote request form

Fields: Name, Company, Email, Phone, Services needed (multi-select), Project location, Message, Plans or photos (up to 5 files, 10 MB total: PDF, JPG, PNG, WEBP, HEIC, DWG, DXF), plus a hidden honeypot field for spam. Quote buttons on service pages preselect that service (`/contact?service=<slug>`).

1. The browser validates on blur and on submit (`src/lib/contact.ts`), with messages in the page language. Arabic-Indic digits are accepted in the phone field.
2. It POSTs multipart form data to `/api/contact` (`src/app/api/contact/route.ts`), which validates again with the same rules and limits requests to 5 per IP every 10 minutes.
3. The lead and its files are stored under `LEADS_DIR` (default `./.data/leads`, git-ignored).
4. When `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are set, the request is emailed to the sales team through [Resend](https://resend.com) with the files attached, and the visitor gets a confirmation email in their language.
5. If email is **not** configured, the visitor still sees success when the lead was stored (or in development); otherwise they are asked to call or WhatsApp.

Note: some hosts cap request bodies (Vercel: 4.5 MB). Lower `limits.filesBytes` in `src/lib/contact.ts` or host elsewhere if needed.

## Analytics, cookies, privacy

- Set `NEXT_PUBLIC_GA_ID` to enable Google Analytics 4. A cookie notice appears and GA loads only after the visitor accepts.
- Events: `generate_lead` (quote form), `whatsapp_click`, `phone_click`, `brochure_download`.
- Privacy policy: `/[lang]/privacy` (draft text in the dictionaries, to be reviewed by Al Saif).

## Brochure download

The company profile PDF is served from `public/brochure/al-saif-company-profile.pdf` and linked from the home page, About page and footer. The file is about 25 MB; replace it with a compressed web version, or set `NEXT_PUBLIC_BROCHURE_URL`.

Copy `.env.example` to `.env.local` and fill in the values.

## Changing photos

> **Currently turned off.** `photoManagerEnabled` in `src/lib/launch.ts` is `false`, so `/admin` returns "not found" and the site shows the built-in photos. Set it to `true` and redeploy to use the steps below.

Go to `/admin` on the live site (e.g. `https://www.example.om/admin`) and log in with `ADMIN_PASSWORD`. Every photo on the site is listed with the pages it appears on. **Replace** uploads a new photo (phone photos are resized automatically) and it is live within seconds, with no redeploy. **Reset** brings back the original.

One-time setup in Vercel:

1. Project → Storage → Create → **Blob**, and connect it to this project (this adds `BLOB_READ_WRITE_TOKEN`).
2. Project → Settings → Environment Variables → add `ADMIN_PASSWORD`.
3. Redeploy.

Uploaded photos are stored in the Blob store under `site-photos/<photo key>/`. The photo descriptions (alt text, English and Arabic) are still edited in `src/lib/images.ts`.

## Before launch (placeholders)

- Phone, WhatsApp, email, address, working hours, map: `src/lib/site.ts`, or the `NEXT_PUBLIC_*` variables in `.env.example`.
- Logo: text placeholder in `src/components/ui/Logo.tsx`.
- Made in Oman badge: placeholder drawing in `src/components/ui/MadeInOmanBadge.tsx`.
- Photos: free Unsplash stock images (`src/lib/images.ts`). Replace them with Al Saif's own photos through `/admin` (see "Changing photos").
- Interior Designs and False Ceiling have no brochure page, so their text is provisional (`contentPending` in `services.ts`).
- Client and project names (PDO, Oman Air, ROP, MDO, Nesto…) need each client's written permission.
- Arabic review by a native speaker.
