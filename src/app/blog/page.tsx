import type { Metadata } from "next";
import Link from "next/link";
import { PlannedGuideCard, PostCard } from "@/components/sections/BlogCards";
import { Arrow } from "@/components/ui/Icon";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { routes } from "@/config/navigation";
import { getCategories, getPosts } from "@/lib/content";
import { plannedGuides } from "@/lib/content/fallback/guides";
import { JsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { sx } from "@/lib/sx";

export const metadata: Metadata = pageMetadata({
  title: "Guides to Buying a Home in Bhutan | Kaachi Estates",
  description: "Guides on buying a home in Bhutan, buying from abroad, housing loans, property documents and how Kaachi Estates builds.",
  path: "/blog/",
});

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories(1)]);
  const [featured, ...rest] = posts;

  return (
    <main id="main">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Insights", path: routes.blog }])} />
      <section className="ek-pagehero" style={sx("padding: clamp(48px, 6vw, 88px) 0 clamp(40px, 5vw, 56px)")}>
        <div className="ek-container ek-split ek-split--top ek-reveal" style={sx("align-items: end")}>
          <div style={sx("display: flex; flex-direction: column; gap: 24px")}>
            <p className="ek-eyebrow ek-pill">Insights &amp; Guides</p>
            <h1 className="ek-h1" style={sx("color: #2C3971")}>Knowledge for a more confident home-buying journey.</h1>
          </div>
          <p className="ek-lead">Plain-language guides on buying a home in Bhutan, buying from abroad, financing and construction quality.</p>
        </div>
      </section>

      {featured ? (
        <section aria-label="Featured guide" style={sx("padding-bottom: clamp(48px, 6vw, 80px)")}>
          <div className="ek-container">
            <Link className="ek-card" href={`${routes.blog}${featured.slug}/`} style={sx("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(520px, 100%), 1fr)); background: #FFFFFF")}>
              <div className="ek-zoom">
                {featured.image ? <ImageSlot radius="0" src={featured.image.src} ratio="16/11" kind="photo" alt={featured.image.alt} chip={false} /> : <ImageSlot radius="0" src="9a39cfc1e1b36c77772e2a60c31b8968" ratio="16/11" kind="stock" alt="" chip={false} />}
              </div>
              <div style={sx("padding: clamp(28px, 4vw, 56px); display: flex; flex-direction: column; gap: 18px; justify-content: center")}>
                <div style={sx("display: flex; gap: 10px; flex-wrap: wrap")}>
                  <span className="ek-tag">Featured</span>
                  {featured.category ? <span className="ek-tag">{featured.category.title}</span> : null}
                </div>
                <h2 className="ek-h2" style={sx("color: #2C3971")}>{featured.title}</h2>
                <p className="ek-muted">{featured.excerpt}</p>
                <p className="ek-small ek-muted">
                  <time dateTime={featured.publishedAt}>{new Date(featured.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time> · By {featured.author.name}
                </p>
                <span className="ek-link" style={sx("align-self: flex-start")}>Read the guide <Arrow /></span>
              </div>
            </Link>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="latest" className="ek-section ek-band-warm">
        <div className="ek-container" style={sx("display: flex; flex-direction: column; gap: 32px")}>
          <div style={sx("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px")}>
            <h2 id="latest" className="ek-h3" style={sx("color: #2C3971")}>{posts.length ? "Latest guides" : "Guides in preparation"}</h2>
            {categories.length ? (
              <nav aria-label="Categories" style={sx("display: flex; flex-wrap: wrap; gap: 10px")}>
                <span className="ek-chip is-active" aria-current="page">All <small>{posts.length}</small></span>
                {categories.map((c) => (
                  <Link key={c.slug} className="ek-chip" href={`${routes.blog}category/${c.slug}/`}>{c.title} <small>{c.count}</small></Link>
                ))}
              </nav>
            ) : null}
          </div>
          <div className="ek-grid-3">
            {posts.length ? rest.map((p) => <PostCard key={p.slug} post={p} />) : plannedGuides.map((g) => <PlannedGuideCard key={g.title} guide={g} />)}
          </div>
          {!posts.length ? (
            <p className="ek-small ek-muted">These guides are being written and reviewed. They will appear here once published — in the meantime, the Buying Guide, NRB Desk and FAQs cover the essentials.</p>
          ) : null}
        </div>
      </section>

      <section className="on-navy ek-section--tight">
        <div className="ek-container" style={sx("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 28px")}>
          <div style={sx("display: flex; flex-direction: column; gap: 12px; max-width: 620px")}>
            <h2 className="ek-h2">Prefer to ask a person?</h2>
            <p className="ek-lead">Our team can answer questions the guides don&apos;t cover.</p>
          </div>
          <div style={sx("display: flex; flex-wrap: wrap; gap: 12px")}>
            <Link className="ek-btn ek-btn--light" href={routes.contact}>Talk to Us</Link>
            <Link className="ek-btn ek-btn--outline-light" href={routes.faq}>Read the FAQs</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
