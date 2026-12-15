import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { sx } from "@/lib/sx";
import { LandownerForm } from "@/components/forms/EnquiryForms";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/lib/seo/jsonld";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/schema";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Landowner Joint Ventures in Bhutan | Kaachi Estates",
  description: "Have land in Bhutan? Explore a transparent joint-venture approach to residential development with Kaachi Estates. Share a few details to begin.",
  path: "/partner-with-us/",
});

const FAQS = [
  { q: "What size of land are you interested in?", a: "There is no fixed minimum or preferred area. Every plot is assessed on its location, access, slope and approvals, so the best first step is a conversation." },
  { q: "Do I give up ownership of my land?", a: "Ownership arrangements differ between joint ventures and are set out in the written agreement. Nothing changes until both sides have agreed and signed." },
  { q: "How is the finished development shared?", a: "Each partnership is assessed individually. We will explain any proposal clearly and in writing; we do not publish a standard share or promise returns in advance." },
  { q: "Can I involve my family or my own lawyer?", a: "Yes, and we encourage it. Family members and your own advisers are welcome at every meeting." },
];

export default function PartnerPage() {
  return (
    <main id="main">
<JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Partner With Us", path: "/partner-with-us/" }])} />
<JsonLd data={faqJsonLd(FAQS)} />
<section className="ek-pagehero" style={sx("padding: clamp(48px, 6vw, 88px) 0 clamp(56px, 7vw, 96px)")}>
<div className="ek-container ek-split">
<div className="ek-reveal" style={sx("display: flex; flex-direction: column; gap: 24px")}>
<p className="ek-eyebrow ek-pill">For landowners</p>
<h1 className="ek-h1" style={sx("color: #2C3971")}>Your land. A shared vision for what comes next.</h1>
<p className="ek-lead">If you or your family own land in Bhutan, a joint venture with Kaachi Estates is one way to develop it into homes — with roles, responsibilities and terms discussed openly from the first meeting.</p>
<div style={sx("display: flex; flex-wrap: wrap; gap: 12px")}><a className="ek-btn ek-btn--primary" href="#enquire">Discuss a Partnership</a><a className="ek-btn ek-btn--secondary" href="#how">How it works</a></div>
</div>
<div className="ek-reveal-2 ek-frame ek-frame--right"><ImageSlot radius="28px" src="b074f4edc9854a47959c802d4a30e961" pos="center 70%" ratio="5/4" kind="stock" label="Fields in Paro" alt="Golden rice terraces in Paro with a dzong and forested mountains" /></div>
</div>
</section>

{/* HOW IT WORKS */}
<section id="how" className="ek-section on-navy ek-crescent">
<div className="ek-container" style={sx("display: flex; flex-direction: column; gap: clamp(48px, 6vw, 72px)")}>
<div className="ek-split ek-split--top" style={sx("align-items: end")}>
<div style={sx("display: flex; flex-direction: column; gap: 16px")}><p className="ek-eyebrow ek-pill">How a joint venture works</p><h2 className="ek-h2">You bring the land. We bring the development.</h2></div>
<p className="ek-lead">In a typical residential joint venture, the landowner contributes land and the developer plans, finances and builds. How the finished development is shared is agreed in writing before anything starts.</p>
</div>
<ol className="ek-steps ek-steps--4" style={sx("list-style: none; margin: 0; padding: 0")}>
<li className="ek-step" style={sx("display: flex; flex-direction: column; gap: 14px")}><span className="ek-step-dot">1</span><h3 className="ek-h4">First conversation</h3><p className="ek-small" style={sx("color: #D5D9E8")}>You share basic details about the land and what you hope for.</p></li>
<li className="ek-step" style={sx("display: flex; flex-direction: column; gap: 14px")}><span className="ek-step-dot">2</span><h3 className="ek-h4">Site visit &amp; assessment</h3><p className="ek-small" style={sx("color: #D5D9E8")}>We visit, review documents and assess what could be built.</p></li>
<li className="ek-step" style={sx("display: flex; flex-direction: column; gap: 14px")}><span className="ek-step-dot">3</span><h3 className="ek-h4">Proposal &amp; discussion</h3><p className="ek-small" style={sx("color: #D5D9E8")}>A written proposal covering roles, timelines and how outcomes are shared.</p></li>
<li className="ek-step" style={sx("display: flex; flex-direction: column; gap: 14px")}><span className="ek-step-dot">4</span><h3 className="ek-h4">Agreement &amp; development</h3><p className="ek-small" style={sx("color: #D5D9E8")}>Only once both sides agree terms does development begin.</p></li>
</ol>
</div>
</section>

{/* RESPONSIBILITIES */}
<section className="ek-section">
<div className="ek-container" style={sx("display: flex; flex-direction: column; gap: clamp(40px, 5vw, 56px)")}>
<div style={sx("display: flex; flex-direction: column; gap: 16px; max-width: 680px")}><p className="ek-eyebrow ek-pill">Responsibilities</p><h2 className="ek-h2" style={sx("color: #2C3971")}>Who typically does what.</h2><p className="ek-muted">An indicative outline. Actual responsibilities are set out in each agreement.</p></div>
<div className="ek-grid-2" style={sx("gap: 24px")}>
<div className="ek-form-card" style={sx("display: flex; flex-direction: column; gap: 18px")}>
<div style={sx("display: flex; gap: 14px; align-items: center")}><span className="ek-icon-wrap"><Icon name="land" /></span><h3 className="ek-h3" style={sx("color: #2C3971; font-size: 24px")}>The landowner</h3></div>
<ul style={sx("list-style: none; margin: 0; padding: 0")}>
<li style={sx("display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DED9CF")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Contributes the land under agreed terms</li>
<li style={sx("display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DED9CF")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Provides ownership documents for review</li>
<li style={sx("display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DED9CF")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Takes part in key decisions as agreed</li>
</ul>
</div>
<div className="ek-form-card" style={sx("display: flex; flex-direction: column; gap: 18px")}>
<div style={sx("display: flex; gap: 14px; align-items: center")}><span className="ek-icon-wrap"><Icon name="construction" /></span><h3 className="ek-h3" style={sx("color: #2C3971; font-size: 24px")}>Kaachi Estates</h3></div>
<ul style={sx("list-style: none; margin: 0; padding: 0")}>
<li style={sx("display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DED9CF")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Feasibility, design and approvals</li>
<li style={sx("display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DED9CF")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Construction to <Link href="/the-kaachi-standard/">the Kaachi Standard</Link></li>
<li style={sx("display: flex; gap: 12px; padding: 12px 0; border-top: 1px solid #DED9CF")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Sales, buyer guidance and regular updates to you</li>
</ul>
</div>
</div>
<p className="ek-small ek-muted" style={sx("display: flex; gap: 10px; align-items: center")}><Icon name="shield" size={20} />We don&apos;t publish a fixed revenue-sharing model. Every partnership is assessed individually, and no returns are promised before a written agreement.</p>
</div>
</section>

{/* DUE DILIGENCE */}
<section className="ek-section ek-band-warm">
<div className="ek-container ek-split ek-split--rev">
<ImageSlot src="6528eac4eb4323db75818123b35584b7" pos="45% 80%" ratio="4/3" kind="stock" label="Mountain landscape, Bhutan" alt="A traditional house on a misty green mountainside in Bhutan" />
<div style={sx("display: flex; flex-direction: column; gap: 22px")}>
<p className="ek-eyebrow ek-pill">Due diligence &amp; agreement</p>
<h2 className="ek-h2" style={sx("color: #2C3971")}>Careful on both sides.</h2>
<p className="ek-muted">Before proposing anything, we&apos;ll want to understand the land properly — and we&apos;d encourage you to understand us just as well.</p>
<ul style={sx("list-style: none; margin: 0; padding: 0")}>
<li style={sx("display: flex; gap: 18px; padding: 16px 0; border-top: 1px solid #CFC8BA")}><span className="ek-num">A</span>Ownership and title documents</li>
<li style={sx("display: flex; gap: 18px; padding: 16px 0; border-top: 1px solid #CFC8BA")}><span className="ek-num">B</span>Site access, slope, size and services</li>
<li style={sx("display: flex; gap: 18px; padding: 16px 0; border-top: 1px solid #CFC8BA")}><span className="ek-num">C</span>Planning and approval considerations</li>
<li style={sx("display: flex; gap: 18px; padding: 16px 0; border-top: 1px solid #CFC8BA; border-bottom: 1px solid #CFC8BA")}><span className="ek-num">D</span>Independent legal advice for you before signing</li>
</ul>
</div>
</div>
</section>

{/* FAQ + FORM */}
<section id="enquire" className="ek-section">
<div className="ek-container ek-split ek-split--top" style={sx("grid-template-columns: minmax(0, 6fr) minmax(0, 6fr)")}>
<div style={sx("display: flex; flex-direction: column; gap: 24px")}>
<p className="ek-eyebrow ek-pill">Landowner FAQs</p>
<h2 className="ek-h2" style={sx("color: #2C3971")}>Common questions</h2>
<div>
<Accordion items={FAQS} />
</div>
</div>
<div className="ek-form-card">
<LandownerForm />
</div>
</div>
</section>
    </main>
  );
}
