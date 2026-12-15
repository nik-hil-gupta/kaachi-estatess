import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { sx } from "@/lib/sx";
import { ChecklistForm } from "@/components/forms/EnquiryForms";
import { NrbConsult } from "@/components/forms/NrbConsult";
import { Accordion } from "@/components/ui/Accordion";
import { site, whatsappHref } from "@/config/site";
import { JsonLd } from "@/lib/seo/jsonld";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/schema";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "NRB Desk: Buy a Home in Bhutan from Abroad | Kaachi Estates",
  description: "Help for Non-Resident Bhutanese buying a home in Bhutan: calls in your time zone, family site visits, documents, Power of Attorney and housing loans.",
  path: "/nrb-desk/",
});

const CHECKS = [
  "Decide your budget, including taxes, fees and registration costs",
  "Speak to your bank about housing loan eligibility from abroad",
  "Gather your identity and overseas address documents",
  "Choose a trusted family member for site visits",
  "Ask whether any step may need a Power of Attorney",
  "Review the sale agreement, area definitions and payment schedule",
  "Confirm every payment request through official Kaachi Estates channels",
  "Plan who will attend inspection and handover",
];

const FAQS = [
  { q: "Can I buy a home in Bhutan while living abroad?", a: "Kaachi Estates welcomes enquiries from Bhutanese living overseas. What applies to you depends on your circumstances and applicable regulations; we will help you understand the steps and point you to the right authorities where needed." },
  { q: "Do I need to travel to Bhutan to complete the purchase?", a: "Not necessarily for every step. Some steps may be completed by a family member under a Power of Attorney. We will explain which steps may need you or your representative in person." },
  { q: "Can my parents inspect the home for me?", a: "Yes. Family-assisted visits are a core part of the NRB Desk, and we keep you updated by phone or WhatsApp." },
  { q: "Can I get a housing loan as an NRB?", a: "Banks set their own criteria for lending to Bhutanese living abroad, and approval is decided by the bank. We can share the project documents your bank asks for." },
  { q: "How do I know a message is really from Kaachi Estates?", a: "We only use the email address and numbers published on this website. Always confirm any payment request through these channels before sending money." },
];

export default function NrbPage() {
  const wa = whatsappHref("Hi Kaachi Estates, I live abroad and would like to know more about buying a home in Bhutan.");
  return (
    <main id="main">
<JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "NRB Desk", path: "/nrb-desk/" }])} />
<JsonLd data={faqJsonLd(FAQS)} />
{/* 1 HERO */}
<section className="on-navy" style={sx("position: relative")}>
<div className="ek-split" style={sx("gap: 0; align-items: stretch")}>
<div style={sx("display: flex; flex-direction: column; justify-content: center; gap: 24px; padding: clamp(40px, 6vw, 96px) clamp(20px, 4vw, 64px) clamp(48px, 6vw, 96px) max(clamp(20px, 4vw, 48px), calc((100vw - 1280px) / 2 + 48px))")}>
<p className="ek-eyebrow ek-pill">NRB &amp; Overseas Buyers Desk</p>
<h1 className="ek-h1 ek-reveal">A home in Bhutan, wherever life takes you.</h1>
<p className="ek-lead" style={sx("color: #F5F2EB")}>Build your home in Bhutan, without the worry of managing the process from abroad.</p>
<p className="ek-lead">For Bhutanese families in Australia, the Gulf, the United States and beyond: clear guidance on buying a home from abroad, with a real person to talk to.</p>
<div style={sx("display: flex; flex-wrap: wrap; gap: 12px; padding-top: 8px")}>
<a className="ek-btn ek-btn--primary" href="#consult">Book a Call in Your Time Zone</a>
<a className="ek-btn ek-btn--outline-light" href="#checklist">Get the NRB Checklist</a>
</div>
</div>
<div className="ek-reveal-2">
<ImageSlot src="6d6871cde38efbd0fc1d122e2c29d41b" pos="center" ratio="4/3.5" kind="stock" label="Paro valley" alt="Green fields and villages across the Paro valley" />
</div>
</div>
</section>

{/* JUMP NAV */}
<div style={sx("position: sticky; top: 72px; z-index: 40; background: rgba(245,242,235,.96); border-bottom: 1px solid #DED9CF")}>
<nav aria-label="On this page" className="ek-container" style={sx("display: flex; gap: 28px; overflow-x: auto; padding-block: 4px")}>
<a className="ek-nav-link" href="#why">Why it matters</a><a className="ek-nav-link" href="#consult">Phone consultation</a><a className="ek-nav-link" href="#visits">Family visits</a><a className="ek-nav-link" href="#documents">Documents</a><a className="ek-nav-link" href="#poa">Power of Attorney</a><a className="ek-nav-link" href="#loans">Home loans</a><a className="ek-nav-link" href="#checklist">Checklist</a><a className="ek-nav-link" href="#faqs">FAQs</a>
</nav>
</div>

{/* 2 WHY */}
<section id="why" className="ek-section">
<div className="ek-container" style={sx("display: flex; flex-direction: column; gap: clamp(40px, 5vw, 64px)")}>
<div className="ek-split ek-split--top" style={sx("align-items: end")}>
<div style={sx("display: flex; flex-direction: column; gap: 16px")}><p className="ek-eyebrow ek-pill">Why guidance matters</p><h2 className="ek-h2" style={sx("color: #2C3971")}>Buying from far away raises different questions.</h2></div>
<p className="ek-lead">You can&apos;t drop by the site on a weekend or sign papers in person. The NRB Desk is how we try to close that distance.</p>
</div>
<div className="ek-grid-3">
<div style={sx("display: flex; flex-direction: column; gap: 14px; padding-top: 24px; border-top: 1.5px solid #8A6A43")}><span style={sx("color: #2C3971")}><Icon name="globe" /></span><h3 className="ek-h4" style={sx("color: #2C3971")}>&ldquo;I can&apos;t see it myself.&rdquo;</h3><p className="ek-muted ek-small">Phone and WhatsApp consultations, and visits by family members you trust.</p></div>
<div style={sx("display: flex; flex-direction: column; gap: 14px; padding-top: 24px; border-top: 1.5px solid #8A6A43")}><span style={sx("color: #2C3971")}><Icon name="document" /></span><h3 className="ek-h4" style={sx("color: #2C3971")}>&ldquo;What paperwork do I need?&rdquo;</h3><p className="ek-muted ek-small">A clear overview of documents, and guidance when someone acts for you.</p></div>
<div style={sx("display: flex; flex-direction: column; gap: 14px; padding-top: 24px; border-top: 1.5px solid #8A6A43")}><span style={sx("color: #2C3971")}><Icon name="shield" /></span><h3 className="ek-h4" style={sx("color: #2C3971")}>&ldquo;Who am I really dealing with?&rdquo;</h3><p className="ek-muted ek-small">One official contact, and payment requests confirmed through official channels.</p></div>
</div>
</div>
</section>

{/* 3 REMOTE CONSULTATION + TIME ZONE */}
<section id="consult" className="ek-section ek-band-warm">
<NrbConsult hours={site.office.hours} intro={<>
<p className="ek-eyebrow ek-pill">Phone consultation</p>
<h2 className="ek-h2" style={sx("color: #2C3971")}>Talk to us at a time that works where you are.</h2>
<p className="ek-muted">Phone or WhatsApp calls to walk through developments, documents and next steps. Tell us where you are and when suits you, and we&apos;ll propose a time.</p>
</>} />
</section>

{/* 4 VISITS + 5 DOCUMENTS */}
<section id="visits" className="ek-section">
<div className="ek-container ek-split ek-split--rev">
<ImageSlot src="59654d9533b7fbaf963a60a432752a09" pos="center 70%" ratio="4/3" kind="render" label="Babesa apartment building" alt="Architectural visualisation of the Babesa apartment building entrance" />
<div style={sx("display: flex; flex-direction: column; gap: 22px")}>
<p className="ek-eyebrow ek-pill">Family-assisted site visits</p>
<h2 className="ek-h2" style={sx("color: #2C3971")}>Send someone you trust to see it for you.</h2>
<p className="ek-muted">Parents, siblings or relatives in Bhutan can visit a development, meet our team and inspect a home on your behalf — and keep you updated by phone or WhatsApp.</p>
<ol style={sx("list-style: none; margin: 0; padding: 0")}>
<li style={sx("display: flex; gap: 18px; padding: 16px 0; border-top: 1px solid #CFC8BA")}><span className="ek-num">01</span>Tell us who will visit and when</li>
<li style={sx("display: flex; gap: 18px; padding: 16px 0; border-top: 1px solid #CFC8BA")}><span className="ek-num">02</span>We guide them through the site and the home</li>
<li style={sx("display: flex; gap: 18px; padding: 16px 0; border-top: 1px solid #CFC8BA; border-bottom: 1px solid #CFC8BA")}><span className="ek-num">03</span>You receive a summary and can ask follow-up questions</li>
</ol>
</div>
</div>
</section>

<section id="documents" className="ek-section on-navy ek-crescent">
<div className="ek-container" style={sx("display: flex; flex-direction: column; gap: clamp(40px, 5vw, 56px)")}>
<div className="ek-split ek-split--top" style={sx("align-items: end")}>
<div style={sx("display: flex; flex-direction: column; gap: 16px")}><p className="ek-eyebrow ek-pill">Documentation overview</p><h2 className="ek-h2">What overseas buyers usually prepare.</h2></div>
<p className="ek-lead">A general starting point. Your exact list depends on your circumstances, your bank and the development, and we&apos;ll confirm it with you.</p>
</div>
<div className="ek-grid-4" style={sx("gap: 0")}>
<div style={sx("padding: 28px 24px 0 0; display: flex; flex-direction: column; gap: 12px; border-top: 1px solid rgba(245,242,235,.25)")}><span className="ek-num">01</span><strong>Identity</strong><span className="ek-small" style={sx("color: #D5D9E8")}>Bhutanese citizenship identity documents</span></div>
<div style={sx("padding: 28px 24px 0; display: flex; flex-direction: column; gap: 12px; border-top: 1px solid rgba(245,242,235,.25); border-left: 1px solid rgba(245,242,235,.14)")}><span className="ek-num">02</span><strong>Overseas details</strong><span className="ek-small" style={sx("color: #D5D9E8")}>Current address and contact details abroad</span></div>
<div style={sx("padding: 28px 24px 0; display: flex; flex-direction: column; gap: 12px; border-top: 1px solid rgba(245,242,235,.25); border-left: 1px solid rgba(245,242,235,.14)")}><span className="ek-num">03</span><strong>Income &amp; finance</strong><span className="ek-small" style={sx("color: #D5D9E8")}>What your bank asks for, if using a loan</span></div>
<div style={sx("padding: 28px 0 0 24px; display: flex; flex-direction: column; gap: 12px; border-top: 1px solid rgba(245,242,235,.25); border-left: 1px solid rgba(245,242,235,.14)")}><span className="ek-num">04</span><strong>Authorisation</strong><span className="ek-small" style={sx("color: #D5D9E8")}>Power of Attorney, if someone acts for you</span></div>
</div>
</div>
</section>

{/* 6 POA + 7 LOANS + 8 COMMUNICATION */}
<section className="ek-section">
<div className="ek-container ek-grid-2" style={sx("gap: clamp(40px, 6vw, 96px)")}>
<div id="poa" style={sx("display: flex; flex-direction: column; gap: 18px; padding-top: 24px; border-top: 1.5px solid #2C3971")}>
<span className="ek-icon-wrap"><Icon name="signature" /></span>
<p className="ek-eyebrow ek-pill">Power of Attorney guidance</p>
<h2 className="ek-h3" style={sx("color: #2C3971")}>When a family member acts for you.</h2>
<p className="ek-muted">If you can&apos;t be in Bhutan to sign, a Power of Attorney can authorise someone you trust to act for you at agreed steps. We&apos;ll explain where it may be needed in the buying process.</p>
<p className="ek-small" style={sx("padding: 14px 16px; background: #EFE5D5; color: #5D4426")}>General information only, not legal advice. Please take independent legal advice on preparing and using a Power of Attorney.</p>
</div>
<div id="loans" style={sx("display: flex; flex-direction: column; gap: 18px; padding-top: 24px; border-top: 1.5px solid #2C3971")}>
<span className="ek-icon-wrap"><Icon name="loan" /></span>
<p className="ek-eyebrow ek-pill">Housing loan information</p>
<h2 className="ek-h3" style={sx("color: #2C3971")}>Financing while living abroad.</h2>
<p className="ek-muted">Banks such as Bank of Bhutan, BNB and Druk PNB offer housing loans to Bhutanese living abroad, each with its own criteria. Speak to your bank early, and we&apos;ll share the project documents it requests.</p>
<p className="ek-small" style={sx("padding: 14px 16px; background: #EFE5D5; color: #5D4426")}>Eligibility, approval and terms are decided by your bank. Kaachi Estates cannot promise loan approval.</p>
</div>
</div>
<div className="ek-container" style={sx("padding-top: clamp(40px, 5vw, 64px)")}>
<div className="ek-alert" style={sx("display: flex; gap: 16px; align-items: flex-start; background: #FFFFFF; border: 1px solid #DED9CF; border-radius: 20px; padding: 20px 24px")}><span style={sx("color: #2C3971")}><Icon name="chat" /></span><span><strong>Monthly construction updates.</strong> Wherever you live, you receive a progress update on your home every month, and your price stays fixed.</span></div>
</div>
</section>

{/* 10 CHECKLIST */}
<section id="checklist" className="ek-section ek-band">
<div className="ek-container ek-split ek-split--top">
<div style={sx("display: flex; flex-direction: column; gap: 22px")}>
<p className="ek-eyebrow ek-pill">NRB Home-Buying Checklist</p>
<h2 className="ek-h2" style={sx("color: #2C3971")}>The checklist, free to read here.</h2>
<p className="ek-muted">Everything below is yours to use without sharing any details. Leave your email only if you&apos;d like a printable copy.</p>
<ul style={sx("list-style: none; margin: 0; padding: 0")}>
{CHECKS.map((c) => (
<li key={c} style={sx("display: flex; gap: 14px; padding: 14px 0; border-top: 1px solid #CFC8BA")}><span style={sx("color: #8A6A43; flex: none")}><Icon name="check" size={20} /></span><span>{c}</span></li>
))}
</ul>
</div>
<div className="ek-form-card" style={sx("position: sticky; top: 140px")}>
<ChecklistForm />
</div>
</div>
</section>

{/* 11 FAQ */}
<section id="faqs" className="ek-section">
<div className="ek-container ek-aside">
<div style={sx("display: flex; flex-direction: column; gap: 14px")}><p className="ek-eyebrow ek-pill">FAQs</p><h2 className="ek-h2" style={sx("color: #2C3971")}>Questions from overseas families</h2><Link className="ek-link" href="/faq/">All FAQs</Link></div>
<div>
<Accordion items={FAQS} />
</div>
</div>
</section>

{/* 12 CTA */}
<section style={sx("padding-bottom: clamp(72px, 9vw, 128px)")}>
<div className="ek-container">
<div className="on-navy" style={sx("padding: clamp(36px, 6vw, 72px); display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 28px 64px; align-items: center")}>
<div style={sx("display: flex; flex-direction: column; gap: 14px")}><h2 className="ek-h2">Wherever you are, start with a conversation.</h2><p className="ek-lead">Email us any time, or book a call at an hour that suits you.</p></div>
<div style={sx("display: flex; flex-wrap: wrap; gap: 12px")}><a className="ek-btn ek-btn--light" href="#consult">Book a Call</a>{wa ? <a className="ek-btn ek-btn--outline-light" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp Us</a> : null}<a className="ek-btn ek-btn--outline-light" href={`mailto:${site.email}`}>{site.email}</a></div>
</div>
</div>
</section>
    </main>
  );
}
