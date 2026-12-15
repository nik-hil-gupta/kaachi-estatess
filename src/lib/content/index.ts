import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { sanityFetch } from "@/lib/sanity/client";
import { categoriesQuery, developmentsQuery, faqGroupsQuery, postQuery, postsQuery } from "@/lib/sanity/queries";
import { babesa } from "./fallback/babesa";
import { faqGroups as fallbackFaqs } from "./fallback/faqs";
import type { Category, Development, FaqGroup, Post } from "./types";

/**
 * Content layer. Every loader reads published content from Sanity when it is
 * configured and falls back to the approved local content otherwise.
 * Results are cached ("use cache") and revalidated by tag through
 * /api/revalidate (Sanity webhook).
 */

const FALLBACK_DEVELOPMENTS: Development[] = [babesa];

type Loose<T> = { [K in keyof T]?: T[K] | null };

function stripNulls<T extends object>(o: Loose<T>): Partial<T> {
  const out: Partial<T> = {};
  for (const [k, v] of Object.entries(o) as [keyof T, unknown][]) {
    if (v === null || v === undefined) continue;
    if (Array.isArray(v) && v.length === 0) continue;
    out[k] = v as T[keyof T];
  }
  return out;
}

type RawDevelopment = Loose<Omit<Development, "homeTypes" | "floors">> & {
  homeTypes?: (Loose<Omit<Development["homeTypes"][number], "rows">> & { rows?: { k: string; v: string }[] })[] | null;
  floors?: (Loose<Omit<Development["floors"][number], "units">> & { units?: { n: string; t: string }[] })[] | null;
};

function normaliseDevelopment(raw: RawDevelopment): Development | null {
  const slug = raw.slug;
  if (!slug || !raw.name) return null;
  const base = FALLBACK_DEVELOPMENTS.find((d) => d.slug === slug);
  const homeTypes = raw.homeTypes?.map((h) => ({ ...(stripNulls(h) as unknown as Development["homeTypes"][number]), rows: (h.rows ?? []).map((r) => [r.k, r.v] as [string, string]), rooms: h.rooms ?? [], interiors: h.interiors ?? [], plans: h.plans ?? [] }));
  const floors = raw.floors?.map((f) => ({ ...(stripNulls(f) as unknown as Development["floors"][number]), units: (f.units ?? []).map((u) => [u.n, u.t] as [string, string]) }));
  const merged = { ...(base ?? {}), ...stripNulls(raw as Loose<Development>) } as Development;
  if (homeTypes?.length) merged.homeTypes = homeTypes;
  if (floors?.length) merged.floors = floors;
  // Required arrays default to empty so pages can render partially filled CMS entries.
  for (const k of ["heroSlides", "highlights", "gallery", "interiorsGallery", "homeStats", "homeTypes", "floors", "cutaways", "principles", "specs", "nearby", "faqs"] as const) {
    if (!Array.isArray(merged[k])) (merged as Record<string, unknown>)[k] = [];
  }
  if (!merged.seo?.title) merged.seo = { title: `${merged.name}, ${merged.location} | Kaachi Estates`, description: merged.cardSummary ?? "" };
  return merged;
}

export async function getDevelopments(): Promise<Development[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity", "development");
  const raw = await sanityFetch<RawDevelopment[]>(developmentsQuery);
  if (!raw || raw.length === 0) return FALLBACK_DEVELOPMENTS;
  const list = raw.map(normaliseDevelopment).filter((d): d is Development => d !== null);
  return list.length ? list : FALLBACK_DEVELOPMENTS;
}

export async function getDevelopment(slug: string): Promise<Development | null> {
  const all = await getDevelopments();
  return all.find((d) => d.slug === slug) ?? null;
}

export async function getFaqGroups(): Promise<FaqGroup[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity", "faqGroup");
  const raw = await sanityFetch<FaqGroup[]>(faqGroupsQuery);
  const groups = (raw ?? []).filter((g) => g.id && g.title && g.items?.length);
  return groups.length ? groups : fallbackFaqs;
}

export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity", "post");
  const raw = await sanityFetch<Post[]>(postsQuery);
  return (raw ?? []).map((p) => ({ ...p, body: [], author: p.author ?? { name: "Kaachi Estates Editorial Team" } }));
}

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity", "post");
  const raw = await sanityFetch<Post>(postQuery, { slug });
  if (!raw) return null;
  return { ...raw, body: raw.body ?? [], author: raw.author ?? { name: "Kaachi Estates Editorial Team" } };
}

/** Categories with at least `min` published posts (the brief: category pages only when populated). */
export async function getCategories(min = 1): Promise<(Category & { count: number })[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("sanity", "category", "post");
  const raw = await sanityFetch<(Category & { count: number })[]>(categoriesQuery);
  return (raw ?? []).filter((c) => c.count >= min);
}
