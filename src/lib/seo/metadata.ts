import type { Metadata } from "next";
import { site } from "@/config/site";

type Args = {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string; width?: number; height?: number };
  noindex?: boolean;
  type?: "website" | "article";
  canonical?: string;
};

/** SEO length limits: titles stay under 60 characters, descriptions under 160. */
export const TITLE_MAX = 59;
export const DESCRIPTION_MAX = 159;

function cutAtWord(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:|–—-]+$/, "")}…`;
}

/** Keeps CMS-supplied titles within the limit: drops the brand suffix first, then trims at a word. */
export function fitTitle(title: string): string {
  const clean = title.replace(/\s+/g, " ").trim();
  if (clean.length <= TITLE_MAX) return clean;
  const suffix = ` | ${site.name}`;
  const bare = clean.endsWith(suffix) ? clean.slice(0, -suffix.length) : clean;
  return cutAtWord(bare, TITLE_MAX);
}

export function fitDescription(description: string): string {
  return cutAtWord(description.replace(/\s+/g, " ").trim(), DESCRIPTION_MAX);
}

/** Consistent per-page metadata: title, description, canonical, Open Graph and Twitter. */
export function pageMetadata({ title: rawTitle, description: rawDescription, path, image, noindex, type = "website", canonical }: Args): Metadata {
  const title = fitTitle(rawTitle);
  const description = fitDescription(rawDescription);
  const index = site.allowIndexing && !noindex;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonical || path },
    robots: index ? { index: true, follow: true } : { index: false, follow: !noindex },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      type,
      locale: "en_GB",
      ...(image ? { images: [{ url: image.url, alt: image.alt, width: image.width, height: image.height }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image.url] } : {}) },
  };
}
