import type { Metadata } from "next";
import Link from "next/link";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Icon } from "@/components/ui/Icon";
import { sx } from "@/lib/sx";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "The Kaachi Standard | How We Build Homes in Bhutan",
  description: "How Kaachi Estates builds: seismic-resistant structure, thermal comfort for Bhutan's winters, honest materials, transparent areas and milestone payments.",
  path: "/the-kaachi-standard/",
});

export default function StandardPage() {
  return (
    <main id="main">
{/* HERO */}
<section className="ek-pagehero" style={sx("padding: clamp(48px, 6vw, 88px) 0 0")}>
<div className="ek-container" style={sx("display: flex; flex-direction: column; gap: clamp(40px, 5vw, 64px)")}>
<div className="ek-split ek-split--top ek-reveal" style={sx("align-items: end")}>
<div style={sx("display: flex; flex-direction: column; gap: 24px")}>
<p className="ek-eyebrow ek-pill">The Kaachi Standard</p>
<h1 className="ek-h1" style={sx("color: #2C3971")}>The standard behind every home.</h1>
</div>
<p className="ek-lead">How we intend to approach construction quality, transparency and ownership — written down, so you can hold us to it.</p>
</div>
<ImageSlot src="ef12cc93bb7eb87033380d9656f99ea4" pos="center 22%" ratio="21/8" kind="render" label="Babesa apartment building, View 04" alt="Architectural visualisation of the Babesa building's upper floors, timber detailing and green roofs" />
</div>
</section>

{/* IN THIS STANDARD */}
<section className="ek-section">
<div className="ek-container ek-aside">
<div style={sx("display: flex; flex-direction: column; gap: 16px; position: sticky; top: 120px")}>
<p className="ek-eyebrow">In this standard</p>
<nav aria-label="On this page" className="ek-toc">
<a href="#philosophy" className="is-active">Construction philosophy</a>
<a href="#structure">Structure &amp; engineering</a>
<a href="#thermal">Thermal comfort &amp; weather</a>
<a href="#materials">Materials &amp; workmanship</a>
<a href="#transparency">Areas, costs &amp; documents</a>
<a href="#payments">Payment milestones</a>
<a href="#quality">Quality checks &amp; handover</a>
</nav>
</div>
<div style={sx("display: flex; flex-direction: column; gap: 28px")}>
<p className="ek-h3" style={sx("color: #2C3971; font-weight: 600; line-height: 1.35")}>A home is often the largest decision a family makes. The Kaachi Standard sets out what we intend to do so that decision feels clear and safe.</p>
<div className="ek-alert ek-alert--info"><Icon name="document" size={22} /><span>Engineering specifications, materials and inspection processes are confirmed for each development and published on its page. Nothing on this page is a certification or warranty.</span></div>

<div id="philosophy" style={sx("display: flex; flex-direction: column; gap: 18px; padding-top: 40px")}>
<span className="ek-num">01</span>
<h2 className="ek-h2" style={sx("color: #2C3971")}>Construction philosophy</h2>
<p className="ek-muted ek-prose">We build homes for families who will live in them for decades and hand them on. That means choosing longevity over shortcuts: designing for Bhutan&apos;s terrain and seasons, building in its architectural language, and planning homes around how families actually live — together, across generations.</p>
</div>
</div>
</div>
</section>

{/* STRUCTURE */}
<section id="structure" className="ek-section on-navy ek-crescent">
<div className="ek-container ek-split">
<div style={sx("display: flex; flex-direction: column; gap: 22px")}>
<span className="ek-num">02</span>
<h2 className="ek-h2">Structural responsibility &amp; engineering</h2>
<p className="ek-lead">Bhutan lies in a seismically active region. Structural safety is the first thing we plan for, and the last thing we would compromise.</p>
<ul style={sx("list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column")}>
<li style={sx("display: flex; gap: 16px; padding: 18px 0; border-top: 1px solid rgba(245,242,235,.22)")}><span style={sx("color: #C9A97C")}><Icon name="land" size={22} /></span>Site and soil assessment before design begins</li>
<li style={sx("display: flex; gap: 16px; padding: 18px 0; border-top: 1px solid rgba(245,242,235,.22)")}><span style={sx("color: #C9A97C")}><Icon name="seismic" size={22} /></span>Structural design that accounts for seismic loads</li>
<li style={sx("display: flex; gap: 16px; padding: 18px 0; border-top: 1px solid rgba(245,242,235,.22); border-bottom: 1px solid rgba(245,242,235,.22)")}><span style={sx("color: #C9A97C")}><Icon name="search" size={22} /></span>Supervision of structural work at key stages</li>
</ul>
<p className="ek-small" style={sx("color: #D5D9E8")}>Babesa Project: seismic-resistant RCC frame built to the Bhutan Building Rules and seismic Zone IV/V standards, approved by Thimphu Thromde.</p>
</div>
<div className="ek-frame ek-frame--right" style={sx("position: relative")}>
<ImageSlot src="a82f04781116f3908b2ee946edb88e18" pos="center" ratio="1/1" kind="stock" label="Reinforcement before a concrete pour" alt="A construction worker in a hard hat inspecting steel reinforcement on a building site" radius="28px" />
<div className="ek-float hide-sm" style={sx("left: -36px; bottom: 44px; color: #302B27")}><span className="ek-icon-wrap" style={sx("width: 44px; height: 44px")}><Icon name="seismic" size={22} /></span><div style={sx("display: flex; flex-direction: column")}><strong style={sx("color: #2C3971; font-size: 15px")}>Seismic loads first</strong><span className="ek-small ek-muted">Planned before design</span></div></div>
</div>
</div>
</section>

{/* THERMAL */}
<section id="thermal" className="ek-section">
<div className="ek-container" style={sx("display: flex; flex-direction: column; gap: clamp(40px, 5vw, 56px)")}>
<div className="ek-split ek-split--top" style={sx("align-items: end")}>
<div style={sx("display: flex; flex-direction: column; gap: 18px")}><span className="ek-num">03</span><h2 className="ek-h2" style={sx("color: #2C3971")}>Thermal comfort &amp; weather protection</h2></div>
<p className="ek-lead">Cold winters, monsoon rain and strong sun shape how a home should be built. We design for warmth, dryness and daylight.</p>
</div>
<div className="ek-grid-4">
<div className="ek-card" style={sx("padding: 28px; gap: 16px; background: #FFFFFF")}><span className="ek-icon-wrap"><Icon name="heritage" /></span><h3 className="ek-h4" style={sx("color: #2C3971")}>Roof &amp; drainage</h3><p className="ek-muted ek-small">Pitched roofs and drainage planned for heavy seasonal rain.</p></div>
<div className="ek-card" style={sx("padding: 28px; gap: 16px; background: #FFFFFF")}><span className="ek-icon-wrap"><Icon name="thermo" /></span><h3 className="ek-h4" style={sx("color: #2C3971")}>Walls &amp; insulation</h3><p className="ek-muted ek-small">Wall build-ups chosen to keep warmth in through winter.</p></div>
<div className="ek-card" style={sx("padding: 28px; gap: 16px; background: #FFFFFF")}><span className="ek-icon-wrap"><Icon name="layers" /></span><h3 className="ek-h4" style={sx("color: #2C3971")}>Windows &amp; glazing</h3><p className="ek-muted ek-small">Openings placed for daylight, views and controlled heat loss.</p></div>
<div className="ek-card" style={sx("padding: 28px; gap: 16px; background: #FFFFFF")}><span className="ek-icon-wrap"><Icon name="shield" /></span><h3 className="ek-h4" style={sx("color: #2C3971")}>Damp protection</h3><p className="ek-muted ek-small">Detailing at foundations, wet areas and junctions to resist moisture.</p></div>
</div>
<p className="ek-small ek-muted">Babesa Project: AAC block walls, UPVC windows with insulating toughened glass, and laminated wood floors in living rooms and bedrooms.</p>
</div>
</section>

{/* MATERIALS */}
<section id="materials" className="ek-section ek-band-warm">
<div className="ek-container ek-split ek-split--rev">
<div style={sx("display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: 16px; align-items: end")}>
<ImageSlot src="515f626adbd4777b92c91f95dda331db" pos="45% center" ratio="3/4" kind="stock" label="Traditional timber craft" alt="Carved and painted timber windows on a traditional Bhutanese building" />
<ImageSlot src="ab61bf2e251985201b0720d6872f277a" pos="35% center" ratio="3/4" kind="stock" label="Masonry and scaffolding" alt="A traditional Bhutanese stone and timber building under restoration with scaffolding" chip={false} />
</div>
<div style={sx("display: flex; flex-direction: column; gap: 22px")}>
<span className="ek-num">04</span>
<h2 className="ek-h2" style={sx("color: #2C3971")}>Materials &amp; workmanship</h2>
<p className="ek-muted">Natural stone, timber and traditional detailing alongside modern systems — chosen for how they age, not just how they look on handover day.</p>
<ul style={sx("list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 14px")}>
<li style={sx("display: flex; gap: 12px")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Material schedules shared with buyers before agreement</li>
<li style={sx("display: flex; gap: 12px")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Traditional elements by skilled craftspeople where specified</li>
<li style={sx("display: flex; gap: 12px")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Finishes inspected before each home is handed over</li>
</ul>
</div>
</div>
</section>

{/* TRANSPARENCY */}
<section id="transparency" className="ek-section">
<div className="ek-container ek-split">
<div style={sx("display: flex; flex-direction: column; gap: 22px")}>
<span className="ek-num">05</span>
<h2 className="ek-h2" style={sx("color: #2C3971")}>Transparency in areas, costs &amp; documents</h2>
<p className="ek-muted">Floor-area terms are a common source of confusion. Before you commit, we intend to show in writing exactly what each area figure includes — and every cost you will pay.</p>
<ul style={sx("list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column")}>
<li style={sx("display: flex; justify-content: space-between; gap: 16px; padding: 16px 0; border-top: 1px solid #CFC8BA")}><span>Price of the home</span><span className="ek-muted">Itemised</span></li>
<li style={sx("display: flex; justify-content: space-between; gap: 16px; padding: 16px 0; border-top: 1px solid #CFC8BA")}><span>Applicable taxes and fees</span><span className="ek-muted">Listed</span></li>
<li style={sx("display: flex; justify-content: space-between; gap: 16px; padding: 16px 0; border-top: 1px solid #CFC8BA")}><span>Registration and documentation</span><span className="ek-muted">Explained</span></li>
<li style={sx("display: flex; justify-content: space-between; gap: 16px; padding: 16px 0; border-top: 1px solid #CFC8BA; border-bottom: 1px solid #CFC8BA")}><span>Optional extras, if any</span><span className="ek-muted">Separate</span></li>
</ul>
</div>
<figure style={sx("margin: 0; display: flex; flex-direction: column; gap: 14px")}>
<div style={sx("border: 1.5px dashed #8A6A43; padding: 28px; background: #FFFFFF; display: flex; flex-direction: column; gap: 12px")}>
<span className="ek-eyebrow">Total area figure (as defined in the agreement)</span>
<div style={sx("border: 1.5px solid #696B70; padding: 24px; display: flex; flex-direction: column; gap: 12px; background: #FFFFFF")}>
<span className="ek-eyebrow" style={sx("color: #4F5156")}>Built-up area · includes walls</span>
<div style={sx("background: #2C3971; color: #F5F2EB; padding: 40px 24px; display: flex; flex-direction: column; gap: 6px")}>
<strong style={sx("font-size: 18px")}>Usable floor area</strong>
<span style={sx("font-size: 14.5px; color: #D5D9E8")}>The floor you actually live on, wall to wall</span>
</div>
</div>
<span className="ek-small ek-muted">+ share of common areas, where applicable</span>
</div>
<figcaption className="ek-small ek-muted">Diagram — how area terms nest. Exact definitions and measurement method will be stated in each agreement.</figcaption>
</figure>
</div>
</section>

{/* PAYMENTS */}
<section id="payments" className="ek-section ek-band">
<div className="ek-container" style={sx("display: flex; flex-direction: column; gap: clamp(40px, 5vw, 56px)")}>
<div className="ek-split ek-split--top" style={sx("align-items: end")}>
<div style={sx("display: flex; flex-direction: column; gap: 18px")}><span className="ek-num">06</span><h2 className="ek-h2" style={sx("color: #2C3971")}>Payment milestones &amp; communication</h2></div>
<p className="ek-lead">Your price is fixed, payments follow construction stages rather than the calendar, and you receive a progress update every month.</p>
</div>
<ol style={sx("list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); gap: 0; border-top: 1.5px solid #2C3971")}>
<li style={sx("padding: 24px 20px 24px 0; display: flex; flex-direction: column; gap: 10px")}><span className="ek-num">A</span><strong>Booking</strong><span className="ek-small ek-muted">Reservation of your home</span></li>
<li style={sx("padding: 24px 20px; display: flex; flex-direction: column; gap: 10px; border-left: 1px solid #CFC8BA")}><span className="ek-num">B</span><strong>Agreement</strong><span className="ek-small ek-muted">Signed sale agreement</span></li>
<li style={sx("padding: 24px 20px; display: flex; flex-direction: column; gap: 10px; border-left: 1px solid #CFC8BA")}><span className="ek-num">C</span><strong>Construction stages</strong><span className="ek-small ek-muted">Linked to verified progress</span></li>
<li style={sx("padding: 24px 20px; display: flex; flex-direction: column; gap: 10px; border-left: 1px solid #CFC8BA")}><span className="ek-num">D</span><strong>Pre-handover</strong><span className="ek-small ek-muted">After inspection</span></li>
<li style={sx("padding: 24px 0 24px 20px; display: flex; flex-direction: column; gap: 10px; border-left: 1px solid #CFC8BA")}><span className="ek-num">E</span><strong>Handover</strong><span className="ek-small ek-muted">Keys and registration</span></li>
</ol>
<p className="ek-small ek-muted">The booking amount and the share paid at each stage are shared with you directly when you enquire, and set out in your agreement.</p>
</div>
</section>

{/* QUALITY */}
<section id="quality" className="ek-section">
<div className="ek-container ek-split">
<div style={sx("display: flex; flex-direction: column; gap: 22px")}>
<span className="ek-num">07</span>
<h2 className="ek-h2" style={sx("color: #2C3971")}>Quality checks &amp; the pre-handover process</h2>
<p className="ek-muted">Before you receive the keys, your home should be checked, walked through with you, and anything outstanding put right.</p>
</div>
<ol className="ek-steps ek-steps--v" style={sx("list-style: none; margin: 0; padding: 0")}>
<li className="ek-step" style={sx("display: grid; grid-template-columns: 44px minmax(0, 1fr); column-gap: 20px; padding: 0")}><span className="ek-step-dot">1</span><div style={sx("display: flex; flex-direction: column; gap: 4px")}><strong>Stage inspections</strong><span className="ek-muted ek-small">Checks during construction at agreed points.</span></div></li>
<li className="ek-step" style={sx("display: grid; grid-template-columns: 44px minmax(0, 1fr); column-gap: 20px; padding: 0")}><span className="ek-step-dot">2</span><div style={sx("display: flex; flex-direction: column; gap: 4px")}><strong>Pre-handover check</strong><span className="ek-muted ek-small">A room-by-room review before you are invited in.</span></div></li>
<li className="ek-step" style={sx("display: grid; grid-template-columns: 44px minmax(0, 1fr); column-gap: 20px; padding: 0")}><span className="ek-step-dot">3</span><div style={sx("display: flex; flex-direction: column; gap: 4px")}><strong>Walk-through with you</strong><span className="ek-muted ek-small">In person, or with a family member you nominate.</span></div></li>
<li className="ek-step" style={sx("display: grid; grid-template-columns: 44px minmax(0, 1fr); column-gap: 20px; padding: 0")}><span className="ek-step-dot">4</span><div style={sx("display: flex; flex-direction: column; gap: 4px")}><strong>Rectification &amp; handover</strong><span className="ek-muted ek-small">Outstanding items resolved, then keys and documents.</span></div></li>
</ol>
</div>
</section>

{/* CTA */}
<section className="on-navy ek-section--tight">
<div className="ek-container" style={sx("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 28px")}>
<div style={sx("display: flex; flex-direction: column; gap: 12px; max-width: 640px")}><h2 className="ek-h2">Questions about how we build?</h2><p className="ek-lead">Ask us about any part of this standard, or see how it applies to our first development.</p></div>
<div style={sx("display: flex; flex-wrap: wrap; gap: 12px")}><Link className="ek-btn ek-btn--light" href="/contact/">Talk to Us</Link><Link className="ek-btn ek-btn--outline-light" href="/developments/">View Developments</Link></div>
</div>
</section>
    </main>
  );
}
