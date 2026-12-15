import type { MetadataRoute } from "next";
import { routes } from "@/config/navigation";
import { absoluteUrl } from "@/config/site";
import { getCategories, getDevelopments, getPosts } from "@/lib/content";

/** Indexable public pages only; /thank-you/ is excluded (noindex). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [devs, posts, cats] = await Promise.all([getDevelopments(), getPosts(), getCategories(1)]);
  const core: [string, number][] = [
    [routes.home, 1],
    [routes.about, 0.7],
    [routes.standard, 0.7],
    [routes.developments, 0.9],
    [routes.buyingGuide, 0.8],
    [routes.nrb, 0.8],
    [routes.partner, 0.6],
    [routes.blog, 0.6],
    [routes.faq, 0.6],
    [routes.contact, 0.7],
    [routes.register, 0.7],
    [routes.privacy, 0.2],
    [routes.terms, 0.2],
    [routes.disclaimer, 0.2],
  ];
  return [
    ...core.map(([p, priority]) => ({ url: absoluteUrl(p), priority })),
    ...devs.map((d) => ({ url: absoluteUrl(`${routes.developments}${d.slug}/`), priority: 0.9 })),
    ...posts.map((p) => ({ url: absoluteUrl(`${routes.blog}${p.slug}/`), lastModified: p.updatedAt ?? p.publishedAt, priority: 0.5 })),
    ...cats.map((c) => ({ url: absoluteUrl(`${routes.blog}category/${c.slug}/`), priority: 0.4 })),
  ];
}
