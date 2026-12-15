/**
 * Central business configuration. Everything public-facing about the company
 * (brand, contact channels, domain, socials) is read from here so it can be
 * changed without touching page code. Values can be overridden with
 * NEXT_PUBLIC_* environment variables at build time.
 *
 * NOTE: Phone, WhatsApp, office and hours defaults come from the approved
 * Claude Design. They must be confirmed by the client before launch
 * (see README → "Remaining client inputs").
 */

const env = (key: string, fallback = ""): string => {
  const v = process.env[key];
  return v === undefined || v === "" ? fallback : v;
};

const rawSiteUrl = env("NEXT_PUBLIC_SITE_URL", "http://localhost:3000").replace(/\/+$/, "");

/** Digits only, international format without "+" (used for tel: and wa.me). */
const phoneDigits = env("NEXT_PUBLIC_PHONE", "+97517537171").replace(/[^\d]/g, "");
const whatsappDigits = env("NEXT_PUBLIC_WHATSAPP", "+97517537171").replace(/[^\d]/g, "");

function formatBhutanNumber(d: string): string {
  if (!d) return "";
  if (d.startsWith("975")) return `+975 ${d.slice(3)}`;
  return `+${d}`;
}

export const site = {
  name: "Kaachi Estates",
  legalName: env("NEXT_PUBLIC_LEGAL_NAME", "Kaachi Estates"),
  tagline: "Homes in Bhutan, built to be passed down.",
  description:
    "Kaachi Estates is a Bhutanese residential developer creating thoughtfully designed homes for Bhutanese families, at home and abroad.",
  url: rawSiteUrl,
  /** Only allow search engines to index when explicitly enabled for the production domain. */
  allowIndexing: env("NEXT_PUBLIC_ALLOW_INDEXING", "false") === "true",
  locale: "en",
  email: env("NEXT_PUBLIC_CONTACT_EMAIL", "info@kaachiestates.com"),
  phone: phoneDigits
    ? { digits: phoneDigits, display: env("NEXT_PUBLIC_PHONE_DISPLAY", formatBhutanNumber(phoneDigits)), href: `tel:+${phoneDigits}` }
    : null,
  whatsapp: whatsappDigits
    ? {
        digits: whatsappDigits,
        display: formatBhutanNumber(whatsappDigits),
        message: env(
          "NEXT_PUBLIC_WHATSAPP_MESSAGE",
          "Hi Kaachi Estates, I'd like to know more about the Babesa Project homes in Thimphu. Please share the details.",
        ),
      }
    : null,
  office: {
    /** Shown on Contact/About when set. */
    address: env("NEXT_PUBLIC_OFFICE_ADDRESS", "Near Druk PNB Bank Ltd., Paro, Bhutan"),
    shortLocation: env("NEXT_PUBLIC_OFFICE_SHORT", "Paro, Bhutan"),
    hours: env("NEXT_PUBLIC_OFFICE_HOURS", "Monday–Friday, 9:00 AM – 5:00 PM (Bhutan Time)"),
    hoursShort: env("NEXT_PUBLIC_OFFICE_HOURS_SHORT", "Mon–Fri, 9–5"),
    /** Google Maps embed URL — leave empty until the location is confirmed. */
    mapEmbedUrl: env("NEXT_PUBLIC_MAP_EMBED_URL"),
  },
  /** Leave empty until official accounts are supplied. Empty links are never rendered. */
  socials: {
    facebook: env("NEXT_PUBLIC_SOCIAL_FACEBOOK"),
    instagram: env("NEXT_PUBLIC_SOCIAL_INSTAGRAM"),
    youtube: env("NEXT_PUBLIC_SOCIAL_YOUTUBE"),
    linkedin: env("NEXT_PUBLIC_SOCIAL_LINKEDIN"),
  },
  /** URL of the final NRB checklist PDF (e.g. /downloads/nrb-checklist.pdf). Empty until supplied. */
  nrbChecklistUrl: env("NEXT_PUBLIC_NRB_CHECKLIST_URL"),
} as const;

export function whatsappHref(message?: string): string | null {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp.digits}?text=${encodeURIComponent(message ?? site.whatsapp.message)}`;
}

export function absoluteUrl(path = "/"): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export const socialLinks = (Object.entries(site.socials) as [keyof typeof site.socials, string][])
  .filter(([, href]) => Boolean(href))
  .map(([network, href]) => ({ network, href }));
