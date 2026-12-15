import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText, headingsOf, wordCount } from "@/components/blog/PortableText";
import { PostCard, formatDate } from "@/components/sections/BlogCards";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Img } from "@/components/ui/Img";
import { routes } from "@/config/navigation";
import { absoluteUrl, site } from "@/config/site";
import { getPost, getPosts } from "@/lib/content";
import { IMG } from "@/lib/img";
import { JsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { sx } from "@/lib/sx";

type Props = { params: Promise<{ slug: string }> };

/** Placeholder param keeps the route statically analysable when no posts are published yet; it renders 404. */
const NO_POSTS = "no-published-posts";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: NO_POSTS }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = slug === NO_POSTS ? null : await getPost(slug);
  if (!post) return { title: "Article not found", robots: { index: false } };
  return pageMetadata({
    title: post.seoTitle ?? `${post.title} | Kaachi Estates`,
    description: post.metaDescription ?? post.excerpt,
    path: `${routes.blog}${post.slug}/`,
    canonical: post.canonicalUrl,
    type: "article",
    image: post.image ? { url: post.image.src, alt: post.image.alt } : undefined,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = slug === NO_POSTS ? null : await getPost(slug);
  if (!post) notFound();
  const path = `${routes.blog}${post.slug}/`;
  const toc = headingsOf(post.body);
  const minutes = post.readingMinutes ?? Math.max(1, Math.round(wordCount(post.body) / 220));

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription ?? post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: { "@type": post.author.name.includes("Kaachi Estates") ? "Organization" : "Person", name: post.author.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: absoluteUrl(path),
    ...(post.image ? { image: post.image.src.startsWith("http") ? post.image.src : absoluteUrl(post.image.src) } : {}),
  };

  return (
    <main id="main">
      <JsonLd data={articleLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Insights", path: routes.blog }, { name: post.title, path }])} />
      <article>
        <header className="ek-pagehero" style={sx("padding: clamp(48px, 6vw, 88px) 0 32px")}>
          <div className="ek-container" style={sx("max-width: 1000px; display: flex; flex-direction: column; gap: 22px")}>
            {post.category ? (
              <Link className="ek-tag" href={`${routes.blog}category/${post.category.slug}/`} style={sx("align-self: flex-start; text-decoration: none")}>{post.category.title}</Link>
            ) : null}
            <h1 className="ek-h1" style={sx("color: #2C3971")}>{post.title}</h1>
            <p className="ek-lead">{post.excerpt}</p>
            <div style={sx("display: flex; flex-wrap: wrap; gap: 8px 28px; font-size: 14.5px; color: #4F5156; border-top: 1px solid #DED9CF; padding-top: 18px")}>
              <span style={sx("display: inline-flex; align-items: center; gap: 10px")}>
                <span style={sx("width: 32px; height: 32px; border-radius: 50%; background: #FFFFFF; border: 1px solid #DED9CF; display: grid; place-items: center; overflow: hidden")}>
                  <Img id={IMG.logoLight} alt="" style={sx("width: 72%; height: 72%; object-fit: contain")} sizes="32px" />
                </span>
                By {post.author.name}
              </span>
              <span>Published <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time></span>
              {post.updatedAt && post.updatedAt !== post.publishedAt ? <span>Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time></span> : null}
              <span>{minutes} min read</span>
            </div>
          </div>
        </header>
        {post.image ? (
          <div className="ek-container" style={sx("max-width: 1240px")}>
            <ImageSlot src={post.image.src} pos={post.image.pos} ratio="21/9" kind="photo" alt={post.image.alt} chip={false} priority sizes="(max-width: 1240px) 100vw, 1240px" />
          </div>
        ) : null}

        <div className="ek-container ek-aside" style={sx("max-width: 1240px; padding-top: clamp(48px, 6vw, 80px); padding-bottom: clamp(48px, 6vw, 80px); grid-template-columns: minmax(0, 3fr) minmax(0, 9fr)")}>
          <aside className="hide-sm" style={sx("position: sticky; top: 110px; display: flex; flex-direction: column; gap: 14px")}>
            {toc.length ? (
              <>
                <p className="ek-eyebrow">In this guide</p>
                <nav aria-label="Table of contents" className="ek-toc">
                  {toc.map((h) => <a key={h.id} href={`#${h.id}`}>{h.title}</a>)}
                </nav>
              </>
            ) : null}
          </aside>
          <div className="ek-prose" style={sx("font-size: 18px; line-height: 1.75")}>
            <PortableText blocks={post.body} />
            <div style={sx("margin-top: 40px; padding: 24px; background: #FFFFFF; border: 1px solid #DED9CF; border-radius: 20px; display: flex; gap: 18px; align-items: flex-start")}>
              <span style={sx("width: 64px; height: 64px; flex: none; border-radius: 50%; background: #F5F2EB; border: 1px solid #DED9CF; display: grid; place-items: center; overflow: hidden")}>
                <Img id={IMG.logoLight} alt="Kaachi Estates emblem" style={sx("width: 72%; height: 72%; object-fit: contain")} sizes="64px" />
              </span>
              <span style={sx("display: flex; flex-direction: column; gap: 6px; font-size: 15.5px; line-height: 1.6")}>
                <span className="ek-eyebrow">Written by</span>
                <strong style={sx("color: #2C3971")}>{post.author.name}</strong>
                {post.author.role ? <span className="ek-small ek-muted">{post.author.role}</span> : null}
                {post.author.bio ? <span className="ek-muted">{post.author.bio}</span> : null}
              </span>
            </div>
            <p className="ek-small ek-muted" style={sx("margin-top: 24px; padding-top: 20px; border-top: 1px solid #DED9CF")}>This article is general information, not legal or financial advice. Requirements may change and may differ for your circumstances.</p>
          </div>
        </div>
      </article>

      <section className="ek-section ek-band-warm">
        <div className="ek-container" style={sx("display: flex; flex-direction: column; gap: 28px")}>
          <h2 className="ek-h3" style={sx("color: #2C3971")}>Related</h2>
          <div className="ek-grid-3">
            {post.related?.length ? (
              post.related.slice(0, 3).map((r) => <PostCard key={r.slug} post={{ ...r, excerpt: r.excerpt ?? "" }} />)
            ) : (
              <>
                <Link className="ek-card" href={routes.nrb} style={sx("padding: 28px; gap: 10px; background: #FFFFFF")}><span className="ek-eyebrow">Guide</span><h3 className="ek-h4" style={sx("color: #2C3971")}>Buying from abroad</h3><p className="ek-small ek-muted">The NRB &amp; Overseas Buyers Desk</p></Link>
                <Link className="ek-card" href={`${routes.buyingGuide}#finance`} style={sx("padding: 28px; gap: 10px; background: #FFFFFF")}><span className="ek-eyebrow">Guide</span><h3 className="ek-h4" style={sx("color: #2C3971")}>Financing &amp; home loans</h3><p className="ek-small ek-muted">From the Buying Guide</p></Link>
                <Link className="ek-card" href={routes.developments} style={sx("padding: 28px; gap: 10px; background: #FFFFFF")}><span className="ek-eyebrow">Developments</span><h3 className="ek-h4" style={sx("color: #2C3971")}>Our developments</h3><p className="ek-small ek-muted">Homes by Kaachi Estates</p></Link>
              </>
            )}
          </div>
        </div>
      </section>
      <section className="on-navy ek-section--tight">
        <div className="ek-container" style={sx("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 28px")}>
          <h2 className="ek-h2" style={sx("max-width: 620px")}>Have a question this guide didn&apos;t answer?</h2>
          <div style={sx("display: flex; flex-wrap: wrap; gap: 12px")}>
            <Link className="ek-btn ek-btn--light" href={routes.contact}>Talk to Us</Link>
            <Link className="ek-btn ek-btn--outline-light" href={routes.register}>Register Interest</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
