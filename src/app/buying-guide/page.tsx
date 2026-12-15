import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { sx } from "@/lib/sx";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/lib/seo/jsonld";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/schema";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "How to Buy a Home in Bhutan: Step by Step | Kaachi Estates",
  description: "A plain-language guide to buying a home in Bhutan: site visit, reservation, agreement, milestone payments, housing loans, documents and handover.",
  path: "/buying-guide/",
});

const STAGES = [
  { t: "Explore developments and choose a home", d: "Browse developments, read these guides and send an enquiry. Tell us what kind of home you need, your timing, and whether you\u2019re buying from abroad. Visit the site in person, or ask a family member to visit for you.", need: "Nothing yet \u2014 just your questions." },
  { t: "Discuss availability, pricing and reservation", d: "Meet in person, or talk by phone or WhatsApp. We walk through which homes are available, the price of the home you are interested in, and the reservation terms that would apply. The price agreed in your agreement is fixed.", need: "A sense of your budget and preferences." },
  { t: "Review the sale and purchase agreement", d: "Before you commit, read the sale and purchase agreement, the area definitions and the payment schedule. Take your time, ask us anything, and seek independent legal advice if you wish.", need: "Time to read, and your questions." },
  { t: "Coordinate housing loan documents, if applicable", d: "If you are using a housing loan, apply with your bank. We can share the project documents your bank asks for. Loan eligibility, approval and terms are decided by your bank.", need: "Your bank\u2019s requirements." },
  { t: "Pay according to the agreed schedule", d: "Payments follow construction stages set out in your agreement, not the calendar. You receive a construction progress update every month until handover, wherever you live.", need: "The payment schedule in your agreement." },
  { t: "Inspection, handover and registration", d: "Inspect your home \u2014 yourself or through a nominated family member \u2014 receive the keys, and complete ownership registration.", need: "Final payment and registration documents." },
];

const FAQS = [
  { q: "Do I need to pay anything to enquire or register interest?", a: "No. Enquiring and registering interest are free and do not commit you to anything." },
  { q: "How do I know what the area figures include?", a: "Each agreement is intended to define every area term and how it is measured. Ask us to walk you through it before you reserve." },
  { q: "Can I use a housing loan?", a: "Many buyers do. Eligibility and terms are decided by your bank; we can share the project documents it requests." },
  { q: "Can someone else inspect the home for me?", a: "Yes. A family member you nominate can attend inspections and the handover walk-through on your behalf." },
  { q: "What happens if timelines change?", a: "Our approach is to communicate changes promptly and in writing. The specific terms will be set out in your agreement." },
];

export default function BuyingGuidePage() {
  return (
    <main id="main">
<JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Buying Guide", path: "/buying-guide/" }])} />
<JsonLd data={faqJsonLd(FAQS)} />
{/* HERO */}
<section className="ek-pagehero" style={sx("padding: clamp(48px, 6vw, 88px) 0 clamp(56px, 7vw, 96px)")}>
<div className="ek-container ek-split">
<div className="ek-reveal" style={sx("display: flex; flex-direction: column; gap: 24px")}>
<p className="ek-eyebrow ek-pill">Buying Guide</p>
<h1 className="ek-h1" style={sx("color: #2C3971")}>A clearer journey to owning your home.</h1>
<p className="ek-lead">What happens at each stage, what you&apos;ll need, and where a housing loan fits in — explained in plain language.</p>
<nav aria-label="Guide sections" style={sx("display: flex; flex-wrap: wrap; gap: 10px; padding-top: 4px")}>
<a className="ek-chip" href="#process">Buying process</a><a className="ek-chip" href="#finance">Financing &amp; loans</a><a className="ek-chip" href="#documents">Documentation</a><a className="ek-chip" href="#faqs">FAQs</a>
</nav>
</div>
<div className="ek-reveal-2 ek-frame ek-frame--right"><ImageSlot src="a7f10648353d39f4da1d919b2ef0b0a1" pos="center 40%" radius="28px" ratio="5/4" kind="stock" label="Reviewing an agreement" alt="A person signing a printed agreement at a wooden desk" /></div>
</div>
</section>

{/* PROCESS */}
<section id="process" className="ek-section ek-band-warm">
<div className="ek-container" style={sx("display: flex; flex-direction: column; gap: clamp(40px, 5vw, 64px)")}>
<div className="ek-split ek-split--top" style={sx("align-items: end")}>
<div style={sx("display: flex; flex-direction: column; gap: 16px")}><p className="ek-eyebrow ek-pill">The buying process</p><h2 className="ek-h2" style={sx("color: #2C3971")}>Six stages, one point of contact.</h2></div>
<p className="ek-lead">The exact steps and documents depend on the project and the requirements that apply to you. Your Kaachi Estates contact will confirm them at the start.</p>
</div>
<ol style={sx("list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column")}>
{STAGES.map((st, i) => (
<li key={st.t} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "16px 48px", padding: "32px 0", borderTop: i === 0 ? "1.5px solid #2C3971" : "1px solid #CFC8BA", borderBottom: i === STAGES.length - 1 ? "1px solid #CFC8BA" : undefined }}>
<div style={sx("display: flex; gap: 20px; align-items: flex-start")}><span className="ek-step-dot" style={sx("flex: none")}>{i + 1}</span><h3 className="ek-h3" style={sx("color: #2C3971")}>{st.t}</h3></div>
<p className="ek-muted">{st.d}</p>
<p className="ek-small" style={sx("display: flex; gap: 10px")}><strong style={sx("font-weight: 600; color: #5D4426")}>You&apos;ll need:</strong> {st.need}</p>
</li>
))}
</ol>
</div>
</section>

{/* RESERVATION & PAYMENTS */}
<section className="ek-section">
<div className="ek-container ek-grid-2">
<div style={sx("display: flex; flex-direction: column; gap: 20px; padding-top: 24px; border-top: 1.5px solid #8A6A43")}>
<p className="ek-eyebrow ek-pill">Reservation &amp; agreement</p>
<h2 className="ek-h3" style={sx("color: #2C3971")}>Know exactly what you are signing.</h2>
<p className="ek-muted">Your reservation secures a specific home. The sale agreement then sets out the home, its areas and how they&apos;re measured, the price and every applicable charge, the payment schedule and the expected timeline.</p>
<p className="ek-small ek-muted">The booking amount, payment schedule and cancellation terms are shared with you directly when you enquire.</p>
</div>
<div style={sx("display: flex; flex-direction: column; gap: 20px; padding-top: 24px; border-top: 1.5px solid #8A6A43")}>
<p className="ek-eyebrow ek-pill">Payment milestones</p>
<h2 className="ek-h3" style={sx("color: #2C3971")}>Pay as your home takes shape.</h2>
<p className="ek-muted">Payments are intended to be linked to construction milestones rather than fixed dates, so each instalment corresponds to visible progress.</p>
<div aria-hidden="true" style={sx("display: grid; grid-template-columns: 1fr 1fr 3fr 1fr 1fr; gap: 4px; height: 10px")}><span style={sx("background: #2C3971")}></span><span style={sx("background: #2C3971")}></span><span style={sx("background: #8A6A43")}></span><span style={sx("background: #C9A97C")}></span><span style={sx("background: #DED9CF")}></span></div>
<div className="ek-paylabels" style={sx("display: grid; grid-template-columns: 1fr 1fr 3fr 1fr 1fr; gap: 4px; font-size: 12.5px; color: #4F5156")}><span>Booking</span><span>Agreement</span><span>Construction stages</span><span>Pre-handover</span><span>Handover</span></div>
<Link className="ek-link" href="/the-kaachi-standard/">How milestones work in the Kaachi Standard</Link>
</div>
</div>
</section>

{/* FINANCE */}
<section id="finance" className="ek-section on-navy ek-crescent">
<div className="ek-container ek-split ek-split--top">
<div style={sx("display: flex; flex-direction: column; gap: 20px")}>
<p className="ek-eyebrow ek-pill">Financing &amp; home loans</p>
<h2 className="ek-h2">Planning a housing loan alongside your purchase.</h2>
<p className="ek-lead">Many buyers combine savings with a housing loan from a Bhutanese bank such as Bank of Bhutan, Bhutan National Bank (BNB) or Druk PNB Bank. Here is how the pieces usually fit together.</p>
<div className="ek-alert" style={sx("background: rgba(245,242,235,.08); border: 1px solid rgba(245,242,235,.25); color: #F5F2EB")}><Icon name="shield" size={22} /><span>Loan eligibility, amount, interest and approval are decided by your bank. Kaachi Estates does not arrange or guarantee loans. We share the project documents your bank asks for.</span></div>
</div>
<ol style={sx("list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column")}>
<li style={sx("display: grid; grid-template-columns: 56px minmax(0, 1fr); padding: 22px 0; border-top: 1px solid rgba(245,242,235,.22)")}><span className="ek-num">01</span><div style={sx("display: flex; flex-direction: column; gap: 6px")}><strong>Speak to your bank early</strong><span style={sx("color: #D5D9E8")}>Understand what you may be eligible for before you reserve.</span></div></li>
<li style={sx("display: grid; grid-template-columns: 56px minmax(0, 1fr); padding: 22px 0; border-top: 1px solid rgba(245,242,235,.22)")}><span className="ek-num">02</span><div style={sx("display: flex; flex-direction: column; gap: 6px")}><strong>Share project documents</strong><span style={sx("color: #D5D9E8")}>We provide the agreement and project documents your bank requests.</span></div></li>
<li style={sx("display: grid; grid-template-columns: 56px minmax(0, 1fr); padding: 22px 0; border-top: 1px solid rgba(245,242,235,.22)")}><span className="ek-num">03</span><div style={sx("display: flex; flex-direction: column; gap: 6px")}><strong>Align disbursements with milestones</strong><span style={sx("color: #D5D9E8")}>Your bank releases funds according to its own process.</span></div></li>
<li style={sx("display: grid; grid-template-columns: 56px minmax(0, 1fr); padding: 22px 0; border-top: 1px solid rgba(245,242,235,.22); border-bottom: 1px solid rgba(245,242,235,.22)")}><span className="ek-num">04</span><div style={sx("display: flex; flex-direction: column; gap: 6px")}><strong>Plan your own contribution</strong><span style={sx("color: #D5D9E8")}>Keep the portion not covered by the loan ready for each milestone.</span></div></li>
</ol>
</div>
</section>

{/* DOCUMENTS */}
<section id="documents" className="ek-section">
<div className="ek-container" style={sx("display: flex; flex-direction: column; gap: clamp(40px, 5vw, 56px)")}>
<div className="ek-split ek-split--top" style={sx("align-items: end")}>
<div style={sx("display: flex; flex-direction: column; gap: 16px")}><p className="ek-eyebrow ek-pill">Documentation</p><h2 className="ek-h2" style={sx("color: #2C3971")}>What usually changes hands.</h2></div>
<p className="ek-lead">A general overview. Requirements differ by buyer, bank and project, and we&apos;ll give you a confirmed list.</p>
</div>
<div className="ek-grid-2" style={sx("gap: 24px")}>
<div className="ek-form-card" style={sx("display: flex; flex-direction: column; gap: 18px")}>
<div style={sx("display: flex; gap: 14px; align-items: center")}><span className="ek-icon-wrap"><Icon name="family" /></span><h3 className="ek-h4" style={sx("color: #2C3971")}>Usually from you</h3></div>
<ul style={sx("list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px")}>
<li style={sx("display: flex; gap: 12px")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Proof of identity</li>
<li style={sx("display: flex; gap: 12px")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Contact and address details</li>
<li style={sx("display: flex; gap: 12px")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Income documents, if using a loan</li>
<li style={sx("display: flex; gap: 12px")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Power of Attorney, if someone acts for you</li>
</ul>
</div>
<div className="ek-form-card" style={sx("display: flex; flex-direction: column; gap: 18px")}>
<div style={sx("display: flex; gap: 14px; align-items: center")}><span className="ek-icon-wrap"><Icon name="document" /></span><h3 className="ek-h4" style={sx("color: #2C3971")}>Usually from Kaachi Estates</h3></div>
<ul style={sx("list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px")}>
<li style={sx("display: flex; gap: 12px")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Reservation confirmation</li>
<li style={sx("display: flex; gap: 12px")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Sale agreement with area definitions</li>
<li style={sx("display: flex; gap: 12px")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Payment schedule and receipts</li>
<li style={sx("display: flex; gap: 12px")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Handover and registration documents</li>
</ul>
</div>
</div>
</div>
</section>

{/* HANDOVER */}
<section className="ek-section ek-band">
<div className="ek-container ek-split ek-split--rev">
<ImageSlot src="81c9d056715ee18e1c32b8b20ccde1cf" pos="center 60%" radius="24px" ratio="4/3" kind="stock" label="Keys to a new home" alt="House keys on a key ring beside a small model house on a wooden table" />
<div style={sx("display: flex; flex-direction: column; gap: 20px")}>
<p className="ek-eyebrow ek-pill">Handover &amp; registration</p>
<h2 className="ek-h2" style={sx("color: #2C3971")}>The day the keys are yours.</h2>
<p className="ek-muted">Before handover your home is inspected and walked through with you or a family member you nominate. Once any outstanding items are resolved and final payments made, you receive the keys and complete ownership registration.</p>
<Link className="ek-link" href="/the-kaachi-standard/#quality">Our pre-handover process</Link>
</div>
</div>
</section>

{/* FAQ */}
<section id="faqs" className="ek-section">
<div className="ek-container ek-aside">
<div style={sx("display: flex; flex-direction: column; gap: 14px")}><p className="ek-eyebrow ek-pill">FAQs</p><h2 className="ek-h2" style={sx("color: #2C3971")}>Buying questions</h2><Link className="ek-link" href="/faq/">See all FAQs</Link></div>
<div>
<Accordion items={FAQS} />
</div>
</div>
</section>

{/* CTA */}
<section style={sx("padding-bottom: clamp(72px, 9vw, 128px)")}>
<div className="ek-container">
<div className="on-navy" style={sx("padding: clamp(36px, 6vw, 72px); display: grid; grid-template-columns: repeat(auto-fit, minmax(min(420px, 100%), 1fr)); gap: 28px 64px; align-items: center")}>
<div style={sx("display: flex; flex-direction: column; gap: 14px")}><h2 className="ek-h2">Have a question about your situation?</h2><p className="ek-lead">Every buyer&apos;s path is slightly different. Talk it through with our team.</p></div>
<div style={sx("display: flex; flex-wrap: wrap; gap: 12px")}><Link className="ek-btn ek-btn--light" href="/contact/">Contact Kaachi Estates</Link><Link className="ek-btn ek-btn--outline-light" href="/nrb-desk/">Buying from abroad?</Link></div>
</div>
</div>
</section>
    </main>
  );
}
