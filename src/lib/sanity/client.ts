import "server-only";
import { createClient, type SanityClient } from "@sanity/client";

export const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01",
};

export const isSanityConfigured = Boolean(sanityConfig.projectId);

let client: SanityClient | null = null;

/** Read client (published content only). Returns null when Sanity is not configured. */
export function getSanityClient(): SanityClient | null {
  if (!isSanityConfigured) return null;
  if (!client) {
    client = createClient({
      ...sanityConfig,
      useCdn: true,
      perspective: "published",
      token: process.env.SANITY_API_READ_TOKEN || undefined,
    });
  }
  return client;
}

/** Fetch with graceful failure: content falls back to local data if Sanity is unreachable. */
export async function sanityFetch<T>(query: string, params: Record<string, unknown> = {}): Promise<T | null> {
  const c = getSanityClient();
  if (!c) return null;
  try {
    return await c.fetch<T>(query, params);
  } catch (err) {
    console.error("[sanity] fetch failed, using fallback content:", err instanceof Error ? err.message : err);
    return null;
  }
}
