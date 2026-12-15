import type { MetadataRoute } from "next";
import { absoluteUrl, site } from "@/config/site";

/**
 * Crawling is blocked unless NEXT_PUBLIC_ALLOW_INDEXING=true, so preview and
 * staging deployments never get indexed by accident.
 */
export default function robots(): MetadataRoute.Robots {
  if (!site.allowIndexing) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/thank-you/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
