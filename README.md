# Kaachi Estates — website

Production website for **Kaachi Estates**, built from the approved Claude Design
("Kaachi Estates — Website Design"). The design is the visual authority. Pages port its
layout, CSS (`src/styles/kaachi.css`), imagery and copy. Where the development brief and
the design disagree, the brief governs content and the design governs presentation (see
*Decisions* below).

- **Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind 4 ·
  React Hook Form + Zod · Sanity (optional) · `next/image` · `next/font`.
- **Rendering:** Server Components by default. Client components handle only interactive
  parts: header menus, sliders, gallery, plan viewer, tabs, accordions and forms.

---

## 1. Quick start

```bash
npm install
cp .env.example .env.local     # then edit values
npm run dev                    # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (prerenders every page) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript (`tsc --noEmit`) |

Node 20.9+ is required (Node 22 LTS recommended).

---

## 2. Configuration (`.env.example`)

Every brand and contact value is set centrally in **`src/config/site.ts`** and can be
overridden with environment variables. This covers the name, email, phone, WhatsApp,
office, hours, map, socials, checklist PDF and site URL. Navigation and routes are in
**`src/config/navigation.ts`**.

Key switches:

| Variable | Effect |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, Open Graph. Set to the final domain. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `true` only on live production. Otherwise every page is `noindex` and `robots.txt` disallows everything. |
| `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_WHATSAPP` | Set empty to hide phone / WhatsApp sitewide. |
| `NEXT_PUBLIC_SOCIAL_*` | Social icons appear only for accounts you set. |
| `NEXT_PUBLIC_NRB_CHECKLIST_URL` | The checklist download appears only when set. |
| `NEXT_PUBLIC_MAP_EMBED_URL` | Google Maps embed on Contact (otherwise an image is shown). |

Only `NEXT_PUBLIC_*` values reach the browser. API keys and secrets are read only on the
server.

---

## 3. Forms

There are six forms, all in `src/components/forms/EnquiryForms.tsx`:

| Form | Page | Conversion event |
| --- | --- | --- |
| Register Interest | `/register-interest/` (redirects to `/thank-you/`) | `register_interest` |
| Project Enquiry | `/developments/[slug]/#enquire` | `project_enquiry` |
| Contact | `/contact/` | `contact_submit` |
| NRB Consultation (with time-zone helper) | `/nrb-desk/#consult` | `nrb_consultation` |
| Landowner Partnership | `/partner-with-us/#enquire` | `landowner_enquiry` |
| NRB Checklist | `/nrb-desk/#checklist` | `checklist_request` |

**How a submission flows:**

1. The client validates with React Hook Form and the shared Zod schema
   (`src/lib/validation/forms.ts`).
2. The Server Action `submitForm` (`src/lib/forms/actions.ts`) runs these checks on the
   server:
   1. Validates again with the same schema. The client is never trusted.
   2. Spam checks: a hidden honeypot field, plus a time trap that rejects anything sent
      less than 2.5 s after the form loaded.
   3. Per-IP rate limit: 5 submissions per 10 minutes per form.
      `src/lib/forms/rate-limit.ts` is in-memory. On multi-instance or serverless hosting,
      replace it with a shared store such as Upstash Redis.
3. Delivery (`src/lib/forms/delivery.ts`) goes to whichever channels are configured:
   - **Resend email**: `RESEND_API_KEY`, `FORM_FROM_EMAIL`, `FORM_TO_EMAIL`.
   - **Webhook**: `FORM_WEBHOOK_URL`, optionally signed with `FORM_WEBHOOK_SECRET`
     (`X-Kaachi-Signature` = hex HMAC-SHA256 of the raw body). Use it for a CRM,
     Zapier/Make or Google Sheets.
4. The visitor sees success **only after a channel accepts the message** (HTTP 2xx).

> ⚠️ **Current status: no delivery channel is configured.** The forms validate, but they
> tell the visitor plainly: *"Our online form is not connected yet, so this message was not
> sent"*, and point them to email or WhatsApp. Set at least one channel before launch.

The webhook payload records the form, the validated fields, the exact consent wording, the
consent timestamp, the page and the submission time. No identity or financial documents are
requested by any form.

---

## 4. Content & Sanity CMS

The site runs **without** a CMS. Without one, content comes from `src/lib/content/fallback/`:
the Babesa development, the FAQ groups and the planned guides. Connect Sanity to let the team
edit developments, FAQs and articles.

```bash
cd studio
npm install
SANITY_STUDIO_PROJECT_ID=xxxx SANITY_STUDIO_DATASET=production npx sanity dev   # local Studio
npx sanity deploy                                                               # hosted Studio
```

1. Create a project at sanity.io. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `_DATASET` on the
   website, and `SANITY_STUDIO_*` for the Studio.
2. Schemas live in `studio/schemaTypes/`:
   - `development`: every field shown on the project page.
   - `post`: title, slug, excerpt, category, author, dates, hero image, body, related posts,
     SEO title, meta description, canonical URL.
   - `category`, `person`, `faqGroup`.
3. A Sanity document whose slug matches a fallback (for example `babesa`) **overrides** that
   fallback field by field. New slugs create new development pages.
4. **Instant updates:** in Sanity, open *API → Webhooks* and add a webhook.
   - URL: `https://<domain>/api/revalidate`
   - Method: POST
   - Projection: `{_type}`
   - Secret: the same value as `SANITY_REVALIDATE_SECRET`

   The signature is verified before the cache is revalidated. Without the webhook, content
   refreshes within about an hour.

**Blog rules (per the brief):** no placeholder articles are published. Until real posts
exist, `/blog/` shows the planned guides as non-linked "publishing soon" cards. Category
pages exist only for categories that have at least one published post. Everything else
returns 404 and is left out of the sitemap.

---

## 5. SEO, analytics, accessibility

- **SEO**
  - Every page has a unique title, description, canonical, Open Graph and Twitter tags
    (`src/lib/seo/metadata.ts`).
  - Titles are kept under 60 characters and descriptions under 160. `pageMetadata` also
    trims CMS-entered values to these limits, and the Studio warns editors at the limit.
  - `sitemap.xml` and `robots.txt` are generated. `/thank-you/` is `noindex` and left out
    of the sitemap.
  - Trailing-slash URLs throughout.
- **Structured data** (`src/lib/seo/schema.ts`) is used only where accurate:
  - Organization: email, phone and locality, plus social profiles only once configured.
  - WebSite.
  - BreadcrumbList.
  - FAQPage, on pages that visibly show those FAQs.
  - Article, on real posts.

  It contains no ratings, reviews, prices or invented business details.
- **Analytics**
  - Set `NEXT_PUBLIC_GTM_ID` *or* `NEXT_PUBLIC_GA4_ID`. Nothing loads when both are empty.
  - Events are pushed to `dataLayer` (`src/lib/analytics/events.ts`): `cta_click`,
    `whatsapp_click`, `phone_click`, `email_click`, `form_start`, `form_submit_success`,
    `form_submit_error`, the six conversion events above, `gallery_open` and
    `floorplan_open`.
- **Accessibility**
  - Skip link and landmark structure, with one `h1` per page.
  - Visible focus styles and keyboard-operable menus.
  - Dialogs (mobile menu, lightbox, plan viewer) trap focus, close with Escape and return
    focus when closed.
  - Labelled form fields with inline errors and an error summary.
  - `aria-live` slider and status messages.
  - Under `prefers-reduced-motion`, autoplay and scroll animations are disabled.
- **Security**
  - Security headers are set in `next.config.ts`: HSTS, nosniff, frame and referrer
    policies, Permissions-Policy.
  - No secrets reach the client.
  - Article links are protocol-checked.

---

## 6. Deployment: GitHub → Hostinger → Sanity

The site needs a **running Node.js server**: forms are handled by server actions, Sanity
refreshes pages through `/api/revalidate`, and some pages are cached on the server. It
cannot be uploaded as static files, so the Hostinger plan must support Node.js apps
(Business or Cloud web hosting with Node.js web apps, or a VPS). Check this on your plan
first. Hostinger's menu names can change; the steps below describe what to set.

### 6.1 GitHub
1. Create a **private** repository and push this project to it (branch `main`).
2. Never commit `.env` or `.env.local`; they are git-ignored. Only `.env.example` is committed.

### 6.2 Hostinger (Node.js web app)
1. In hPanel, add a Node.js web app and connect the GitHub repository (`main` branch).
2. Settings:
   - Framework / preset: **Next.js**
   - Node.js version: **20 or newer** (22 LTS recommended)
   - Install command: `npm ci` (or `npm install`)
   - Build command: `npm run build`
   - Start command: `npm start`
   - Root directory: the repository root (not `studio/`)
3. Add every variable from `.env.example` in the app's environment-variable settings.
   Leave `NEXT_PUBLIC_ALLOW_INDEXING=false` until the site is ready to launch.
4. Deploy, then attach the domain and enable SSL.
5. Set `NEXT_PUBLIC_SITE_URL=https://<your-domain>` and redeploy. `NEXT_PUBLIC_*` values are
   baked in at build time, so **any change to them needs a rebuild**.
6. Set up form delivery (Resend with a verified sender domain, or the webhook). Send a test
   from each of the six forms.

**On a VPS instead:** clone the repo, create `.env.production` with the same variables, run
`npm ci && npm run build`, keep it running with PM2 (`pm2 start npm --name kaachi -- start`),
and put Nginx in front as a reverse proxy to port 3000 with SSL.

### 6.3 Sanity
1. Create a project at sanity.io/manage. Note the **project ID**, use dataset `production`.
2. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` (and `SANITY_API_READ_TOKEN`
   only if the dataset is private) on Hostinger, then rebuild.
3. Deploy the Studio: `cd studio && npm ci && npx sanity deploy` (it is hosted by Sanity at
   `<name>.sanity.studio`). Add your domain under **API → CORS origins**.
4. Add a webhook under **API → Webhooks** pointing to
   `https://<your-domain>/api/revalidate`, with the same secret as `SANITY_REVALIDATE_SECRET`.
5. Enter the content. Until a document exists in Sanity, the site shows the built-in content.

### 6.4 Launch
1. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` and rebuild.
2. Submit `https://<your-domain>/sitemap.xml` in Google Search Console.
3. Add `NEXT_PUBLIC_GTM_ID` or `NEXT_PUBLIC_GA4_ID` if analytics is wanted, and rebuild.

The form rate limiter is in memory, per server process. That is fine for a single Hostinger
app; replace it with a shared store before running several instances.

---

## 7. Project structure

```
src/
  app/                 routes (one folder per URL), sitemap.ts, robots.ts, api/revalidate
  components/
    layout/            Header, Footer, Motion, WhatsAppButton, Analytics
    forms/             form hook + fields, the six forms, NRB time-zone helper
    projects/          development hero, gallery/lightbox, homes & plans
    sections/          home hero, development list, blog cards
    blog/              Portable Text renderer
    legal/             shared Privacy / Terms / Disclaimer layout
    ui/                Icon, Logo, ImageSlot, Img, Accordion, Deco
  config/              site.ts (brand & contact), navigation.ts (routes & menus)
  lib/                 content (Sanity + fallback), forms, seo, analytics, validation
  styles/kaachi.css    design system CSS ported from the approved design
public/images/         approved design assets
studio/                Sanity Studio (separate package)
```

---

## 8. Decisions taken where the brief and design differed

- **Buying Guide:** shows the brief's six stages. The homepage keeps the design's five-step
  summary.
- **Navigation:** follows the design's menu.
- **Authors page:** omitted, because it is not in the brief's route list.
- **Placeholder slots:** design placeholders ("Founder's message — to be supplied",
  "Google Maps embed — to be added") are not shown publicly. Values are listed below as
  client inputs.
- **Contact page social icons:** the design shows them, but they are hidden until real
  accounts are configured.
- **FAQ answers:** answers marked *to be confirmed* are not published.
- **Domain:** no domain is hard-coded, and the legal text says "this website".
- **Visualisations:** project images are labelled as architectural visualisations, and stock
  context photos are labelled as illustrative.

---

## 9. Client inputs still required before launch

1. **Form delivery:** a Resend account with a verified sending domain, or a CRM/webhook URL.
   Also confirm the recipient inbox.
2. **Domain:** confirm it, then set `NEXT_PUBLIC_SITE_URL` and enable indexing.
3. **Phone / WhatsApp:** confirm `+975 17537171`, taken from the design.
4. **Office:** confirm the address ("Near Druk PNB Bank Ltd., Paro") and the hours, and
   supply a Google Maps embed link.
5. **Social accounts:** supply the official URLs.
6. **NRB checklist:** supply the final PDF. Until then the form only records the request.
7. **Land ownership wording (conflict):**
   - The brief says the Babesa land is "owned by Kaachi Estates".
   - The design FAQ says it belongs to the founder, Sonam Tshering.
   - The site currently follows the brief. The Privacy Policy draft also names the founder.
     Please confirm the correct wording.
8. **Babesa facts:** verify progress (~70%), handover (April 2027), Thromde approval, home
   areas, unit list, specifications and brands, and nearby distances.
9. **Prices:** shown as "On request". Supply figures only if they should be published.
10. **Founder:**
    - The founder's personal message is not yet supplied.
    - Confirm the founder biography and the Kaachi Grand details used on Home and About.
11. **Banks:** the Buying Guide names Bank of Bhutan, BNB and Druk PNB as *examples* of
    Bhutanese banks, not as partners. Confirm, or remove.
12. **Legal review:** the Privacy Policy, Terms and Disclaimer are drafts from the design.
    They cite the ICM Act 2018 and the Consumer Protection Act 2012, and state 24-month
    retention and 30-day response times. They need review by a qualified adviser.
13. **Blog:** real, reviewed articles. Real author profiles too, if individual bylines are
    wanted.
14. **Analytics:** GA4 or GTM ID.
15. **Sanity:** create the project and supply its ID (optional; the site works without it).

---

## 10. Verification (last run)

- `npm run typecheck`, `npm run lint` and `npm run build` all pass. Every route is
  prerendered.
- Playwright, at 390 / 768 / 1440 px on all 16 public routes plus a 404:
  - no horizontal overflow, no console errors, one `h1` per page, no `img` without `alt`;
  - all internal links return 200.
- Forms:
  - client validation errors appear;
  - with no channel configured, the "not sent" state appears;
  - with a webhook configured, a real signed delivery was received, and Register Interest
    redirects to `/thank-you/`.
- Lightbox: keyboard navigation and Escape work.
- **Not yet measured:** Core Web Vitals and Lighthouse scores on production hosting. No
  performance claim is made until they are tested on the live domain.
