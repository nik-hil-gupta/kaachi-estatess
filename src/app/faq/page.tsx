import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { sx } from "@/lib/sx";
import { Accordion } from "@/components/ui/Accordion";
import { getFaqGroups } from "@/lib/content";
import { JsonLd } from "@/lib/seo/jsonld";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/schema";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "FAQs: Buying a Home in Bhutan | Kaachi Estates",
  description: "Answers on buying a home with Kaachi Estates: the Babesa Project, buying from abroad, payments, housing loans, documents, quality and handover.",
  path: "/faq/",
});

export default async function FaqPage() {
  // Answers still awaiting client confirmation are not published.
  const groups = (await getFaqGroups()).map((g) => ({ ...g, items: g.items.filter((i) => !i.tbc) })).filter((g) => g.items.length);
  const all = groups.flatMap((g) => g.items);
  return (
    <main id="main">
<JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq/" }])} />
{all.length ? <JsonLd data={faqJsonLd(all)} /> : null}
<section className="ek-pagehero" style={sx("padding: clamp(48px, 6vw, 88px) 0 clamp(40px, 5vw, 64px)")}>
<div className="ek-container ek-split ek-split--top ek-reveal" style={sx("align-items: end")}>
<div style={sx("display: flex; flex-direction: column; gap: 24px")}>
<p className="ek-eyebrow ek-pill">Frequently asked questions</p>
<h1 className="ek-h1" style={sx("color: #2C3971")}>Answers, in plain language.</h1>
</div>
<p className="ek-lead">Can&apos;t find what you need? Email <a href={`mailto:${site.email}`}>{site.email}</a> and a member of our team will reply.</p>
</div>
</section>

<section className="ek-section--tight" style={sx("border-top: 1px solid #DED9CF; padding-bottom: clamp(72px, 9vw, 128px)")}>
<div className="ek-container ek-aside" style={sx("grid-template-columns: minmax(0, 3fr) minmax(0, 9fr)")}>
<nav aria-label="FAQ topics" style={sx("position: sticky; top: 110px; display: flex; flex-direction: column; gap: 6px")}>
<p className="ek-eyebrow" style={sx("margin-bottom: 8px")}>Topics</p>
{groups.map((g) => (<a key={g.id} className="ek-toc" href={`#${g.id}`} style={sx("display: block")}><span style={sx("display: block; padding: 8px 0 8px 14px; border-left: 1px solid #CFC8BA; color: #4F5156; font-size: 15px")}>{g.title}</span></a>))}
</nav>
<div style={sx("display: flex; flex-direction: column; gap: clamp(48px, 6vw, 72px)")}>
{groups.map((g) => (
<div key={g.id} id={g.id} style={sx("display: flex; flex-direction: column; gap: 12px; scroll-margin-top: 110px")}>
<h2 className="ek-h3" style={sx("color: #2C3971")}>{g.title}</h2>
<Accordion items={g.items} defaultOpen={null} />
</div>
))}
<div className="on-navy" style={sx("padding: clamp(28px, 4vw, 48px); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px")}>
<h2 className="ek-h3">Still have a question?</h2>
<div style={sx("display: flex; flex-wrap: wrap; gap: 12px")}><Link className="ek-btn ek-btn--light" href="/contact/">Contact us</Link><Link className="ek-btn ek-btn--outline-light" href="/nrb-desk/">NRB Desk</Link></div>
</div>
</div>
</div>
</section>
    </main>
  );
}
