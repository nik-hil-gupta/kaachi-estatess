import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/sections/BlogCards";
import { routes } from "@/config/navigation";
import { getCategories, getPosts } from "@/lib/content";
import { JsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { sx } from "@/lib/sx";

type Props = { params: Promise<{ slug: string }> };

/** Category pages exist only once a category has at least one published article. */
const NONE = "no-populated-categories";

export async function generateStaticParams() {
  const cats = await getCategories(1);
  return cats.length ? cats.map((c) => ({ slug: c.slug })) : [{ slug: NONE }];
}

async function load(slug: string) {
  if (slug === NONE) return null;
  const cat = (await getCategories(1)).find((c) => c.slug === slug);
  if (!cat) return null;
  const posts = (await getPosts()).filter((p) => p.category?.slug === slug);
  return posts.length ? { cat, posts } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await load((await params).slug);
  if (!data) return { title: "Category not found", robots: { index: false } };
  return pageMetadata({
    title: `${data.cat.title}: Home Buying Guides | Kaachi Estates`,
    description: data.cat.description ?? `Kaachi Estates guides on ${data.cat.title.toLowerCase()}: practical advice for buying a home in Bhutan.`,
    path: `${routes.blog}category/${data.cat.slug}/`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const data = await load((await params).slug);
  if (!data) notFound();
  const { cat, posts } = data;
  const path = `${routes.blog}category/${cat.slug}/`;
  return (
    <main id="main">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Insights", path: routes.blog }, { name: cat.title, path }])} />
      <section className="ek-pagehero" style={sx("padding: clamp(48px, 6vw, 88px) 0 clamp(40px, 5vw, 56px)")}>
        <div className="ek-container" style={sx("display: flex; flex-direction: column; gap: 20px; max-width: 900px")}>
          <Link className="ek-link" href={routes.blog}>All insights</Link>
          <h1 className="ek-h1" style={sx("color: #2C3971")}>{cat.title}</h1>
          {cat.description ? <p className="ek-lead">{cat.description}</p> : null}
        </div>
      </section>
      <section className="ek-section ek-band-warm">
        <div className="ek-container ek-grid-3">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </section>
    </main>
  );
}
