import type { Metadata } from "next";
import Link from "next/link";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Arrow, Icon } from "@/components/ui/Icon";
import { Img } from "@/components/ui/Img";
import { site } from "@/config/site";
import { sx } from "@/lib/sx";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About Kaachi Estates | Homes Built for Bhutanese Families",
  description: "Kaachi Estates builds thoughtfully designed homes in Bhutan. Read our vision, our mission, the story behind our name, and how we work.",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <main id="main">
{/* HERO */}
<section className="ek-pagehero" style={sx("padding: clamp(48px, 6vw, 88px) 0 clamp(64px, 8vw, 112px)")}>
<div className="ek-container ek-split">
<div className="ek-reveal" style={sx("display: flex; flex-direction: column; gap: 24px")}>
<p className="ek-eyebrow ek-pill">About Kaachi Estates</p>
<h1 className="ek-h1" style={sx("color: #2C3971")}>A home begins with more than walls.</h1>
<p className="ek-lead">Kaachi Estates is a Bhutanese residential real estate company creating thoughtfully designed homes and apartments for Bhutanese families — those living here, and those building lives abroad who want a permanent place to return to.</p>
</div>
<div className="ek-reveal-2 ek-frame ek-frame--right">
<ImageSlot src="d8946c0db3499aa651afe39b3c9aca46" radius="28px" pos="center 40%" ratio="4/3" kind="stock" label="Traditional Bhutanese home" alt="A traditional Bhutanese house with painted timber windows and cosmos flowers in the foreground" />
</div>
</div>
</section>

{/* WHO WE ARE */}
<section className="ek-section ek-band-warm">
<div className="ek-container ek-aside">
<div style={sx("display: flex; flex-direction: column; gap: 16px")}>
<p className="ek-eyebrow ek-pill">Who we are</p>
<h2 className="ek-h2" style={sx("color: #2C3971")}>A developer that guides you all the way home.</h2>
</div>
<div style={sx("display: flex; flex-direction: column; gap: 32px")}>
<p className="ek-lead" style={sx("color: #302B27")}>We acquire land, partner with landowners, build residential homes and apartments, and stay with buyers through the ownership process. Because we are new, we would rather show you how we work than ask you to take our word for it.</p>
<ul style={sx("list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); border-top: 1px solid #CFC8BA")}>
<li style={sx("display: flex; gap: 16px; padding: 20px 20px 20px 0; border-bottom: 1px solid #CFC8BA")}><span className="ek-num">01</span><span>Acquiring land directly</span></li>
<li style={sx("display: flex; gap: 16px; padding: 20px 20px 20px 0; border-bottom: 1px solid #CFC8BA")}><span className="ek-num">02</span><span>Joint ventures with landowners</span></li>
<li style={sx("display: flex; gap: 16px; padding: 20px 20px 20px 0; border-bottom: 1px solid #CFC8BA")}><span className="ek-num">03</span><span>Constructing homes and apartments</span></li>
<li style={sx("display: flex; gap: 16px; padding: 20px 20px 20px 0; border-bottom: 1px solid #CFC8BA")}><span className="ek-num">04</span><span>Selling residential units</span></li>
<li style={sx("display: flex; gap: 16px; padding: 20px 20px 20px 0; border-bottom: 1px solid #CFC8BA")}><span className="ek-num">05</span><span>Guiding buyers through ownership</span></li>
<li style={sx("display: flex; gap: 16px; padding: 20px 20px 20px 0; border-bottom: 1px solid #CFC8BA")}><span className="ek-num">06</span><span>Documentation and housing loan coordination support, where arrangements are confirmed</span></li>
</ul>
</div>
</div>
</section>

{/* OFFICIAL VISION */}
<section id="vision" className="ek-section on-navy ek-crescent" aria-labelledby="vision-title" style={sx("position: relative; overflow: hidden")}>
<span aria-hidden="true" style={sx("position: absolute; left: -60px; top: -80px; font-family: Jomolhari, serif; font-size: 480px; line-height: 1; color: rgba(245,242,235,.045)")}>ཀ</span>
<div className="ek-container" style={sx("position: relative; display: flex; flex-direction: column; gap: clamp(48px, 6vw, 72px)")}>
<div style={sx("display: flex; flex-direction: column; gap: 16px; max-width: 640px")}>
<p className="ek-eyebrow ek-pill">Our Vision</p>
<h2 id="vision-title" className="ek-h2">A permanent place in Bhutan for every generation of the family.</h2>
</div>
<div className="ek-grid-3" style={sx("gap: 0")}>
<article style={sx("display: flex; flex-direction: column; gap: 18px; padding: 32px 32px 0 0; border-top: 1px solid rgba(245,242,235,.3)")}>
<span className="ek-num">I</span>
<h3 className="ek-h3" style={sx("font-size: clamp(22px, 2vw, 26px)")}>Architectural &amp; Cultural Continuity</h3>
<p style={sx("color: #D5D9E8")}>Crafting homes that honor traditional Bhutanese design values and community warmth while integrating modern engineering, ensuring every residence feels unmistakably rooted in the Kingdom’s heritage.</p>
</article>
<article style={sx("display: flex; flex-direction: column; gap: 18px; padding: 32px 32px 0; border-top: 1px solid rgba(245,242,235,.3); border-left: 1px solid rgba(245,242,235,.14)")}>
<span className="ek-num">II</span>
<h3 className="ek-h3" style={sx("font-size: clamp(22px, 2vw, 26px)")}>A Bridge for the Global Bhutanese Family</h3>
<p style={sx("color: #D5D9E8")}>Creating a reliable, emotional, and physical anchor in Bhutan for both domestic residents and Non-Resident Bhutanese (NRBs) working abroad who want a permanent home to return to.</p>
</article>
<article style={sx("display: flex; flex-direction: column; gap: 18px; padding: 32px 0 0 32px; border-top: 1px solid rgba(245,242,235,.3); border-left: 1px solid rgba(245,242,235,.14)")}>
<span className="ek-num">III</span>
<h3 className="ek-h3" style={sx("font-size: clamp(22px, 2vw, 26px)")}>Generational Security &amp; Permanence</h3>
<p style={sx("color: #D5D9E8")}>Moving beyond short-term real estate construction to deliver structurally resilient, appreciating family assets designed to be passed down safely from one generation to the next.</p>
</article>
</div>
</div>
</section>

{/* OFFICIAL MISSION */}
<section id="mission" className="ek-section" aria-labelledby="mission-title">
<div className="ek-container ek-aside">
<div style={sx("display: flex; flex-direction: column; gap: 16px")}>
<p className="ek-eyebrow ek-pill">Our Mission</p>
<h2 id="mission-title" className="ek-h2" style={sx("color: #2C3971")}>The commitments we intend to be measured by.</h2>
<p className="ek-small ek-muted" style={sx("padding-top: 8px")}>These statements describe the standards and services Kaachi Estates intends to deliver. Specific processes are confirmed for each development.</p>
</div>
<div style={sx("display: flex; flex-direction: column")}>
<article style={sx("display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 8px 0; padding: 32px 0; border-top: 1.5px solid #2C3971")}>
<span className="ek-icon-wrap"><Icon name="transparency" /></span>
<div style={sx("display: flex; flex-direction: column; gap: 10px; padding-left: 8px")}><h3 className="ek-h3" style={sx("color: #2C3971; font-size: clamp(22px, 2vw, 26px)")}>End-to-End Transparency &amp; Integrity</h3><p className="ek-muted">Eliminating hidden costs, ambiguous floor-area calculations, and vague timelines through clear legal documentation, milestone-linked payments, and regular construction reporting.</p></div>
</article>
<article style={sx("display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 8px 0; padding: 32px 0; border-top: 1px solid #CFC8BA")}>
<span className="ek-icon-wrap"><Icon name="construction" /></span>
<div style={sx("display: flex; flex-direction: column; gap: 10px; padding-left: 8px")}><h3 className="ek-h3" style={sx("color: #2C3971; font-size: clamp(22px, 2vw, 26px)")}>Uncompromising Construction Standards</h3><p className="ek-muted">Protecting buyers&apos; life savings by enforcing strict quality control, seismic-resilient engineering, and superior thermal and finishing standards across every development.</p></div>
</article>
<article style={sx("display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 8px 0; padding: 32px 0; border-top: 1px solid #CFC8BA; border-bottom: 1px solid #CFC8BA")}>
<span className="ek-icon-wrap"><Icon name="key" /></span>
<div style={sx("display: flex; flex-direction: column; gap: 10px; padding-left: 8px")}><h3 className="ek-h3" style={sx("color: #2C3971; font-size: clamp(22px, 2vw, 26px)")}>Hassle-Free Ownership Experience</h3><p className="ek-muted">Streamlining the entire buying journey—from commercial bank housing loan coordination to remote digital updates and pre-handover quality audits—so owning a home is effortless and stress-free.</p></div>
</article>
</div>
</div>
</section>

{/* FOUNDER & LEADERSHIP */}
<section className="ek-section ek-band-warm ek-crescent" aria-labelledby="lead-title">
<div className="ek-container" style={sx("display: flex; flex-direction: column; gap: clamp(48px, 6vw, 72px)")}>
<div className="ek-split ek-split--top" style={sx("align-items: end")}>
<div style={sx("display: flex; flex-direction: column; gap: 16px")}><p className="ek-eyebrow ek-pill">Founder</p><h2 id="lead-title" className="ek-h2" style={sx("color: #2C3971")}>Built on relationships. Guided by responsibility.</h2></div>
<p className="ek-lead">Kaachi Estates is led by Sonam Tshering, who built Kaachi Grand, the four-star hotel in Paro.</p>
</div>
<div style={sx("position: relative")}>
<ImageSlot src="cfb3693d4b3c9d918a32bf1c74311b89" pos="center 35%" ratio="21/8" kind="photo" label="Sonam Tshering in his office" alt="Sonam Tshering, founder of Kaachi Estates, seated at his desk in a timber-panelled office, a sketch of his grandmother on the wall behind him" radius="28px" />
</div>
<div className="ek-grid-2" style={sx("gap: clamp(32px, 5vw, 80px)")}>
<div style={sx("display: flex; flex-direction: column; gap: 18px")}>
<h3 className="ek-h3" style={sx("color: #2C3971")}>Sonam Tshering</h3>
<p className="ek-small ek-muted" style={sx("margin-top: -10px")}>Founder &amp; CEO, Kaachi Estates · Owner, Kaachi Grand, Paro</p>
<p className="ek-muted">Sonam first set out to honour his grandmother by building a school. A dream reshaped that tribute into a place of hospitality: he planted the idea in 2017, set it in motion in 2018, and spent five years building a 44-room hotel in Bhutanese architectural style.</p>
<p className="ek-muted">His philosophy is to bring opportunity, training and skills to the local community. Kaachi Estates applies the same care and patience to building homes.</p>
</div>
<div style={sx("display: flex; flex-direction: column; gap: 16px")}>
<Link className="ek-link" href="/contact/">Talk to our team <Arrow /></Link>
</div>
</div>
</div>
</section>

{/* VALUES */}
<section className="ek-section" aria-labelledby="values-title">
<div className="ek-container" style={sx("display: flex; flex-direction: column; gap: clamp(40px, 5vw, 64px)")}>
<div className="ek-split ek-split--top" style={sx("align-items: end")}>
<div style={sx("display: flex; flex-direction: column; gap: 16px")}><p className="ek-eyebrow ek-pill">Values &amp; approach</p><h2 id="values-title" className="ek-h2" style={sx("color: #2C3971")}>Trust comes before the sale.</h2></div>
<p className="ek-lead">How we intend to behave with every buyer, landowner and family member we work with.</p>
</div>
<div className="ek-grid-4">
<div style={sx("display: flex; flex-direction: column; gap: 12px; padding-top: 20px; border-top: 1.5px solid #8A6A43")}><h3 className="ek-h4" style={sx("color: #2C3971")}>Clarity first</h3><p className="ek-muted ek-small">Plain explanations of areas, costs, documents and timelines.</p></div>
<div style={sx("display: flex; flex-direction: column; gap: 12px; padding-top: 20px; border-top: 1.5px solid #8A6A43")}><h3 className="ek-h4" style={sx("color: #2C3971")}>Built to last</h3><p className="ek-muted ek-small">Homes planned for the families who will live in them for decades.</p></div>
<div style={sx("display: flex; flex-direction: column; gap: 12px; padding-top: 20px; border-top: 1.5px solid #8A6A43")}><h3 className="ek-h4" style={sx("color: #2C3971")}>Rooted in place</h3><p className="ek-muted ek-small">Respect for Bhutanese architecture, community and landscape.</p></div>
<div style={sx("display: flex; flex-direction: column; gap: 12px; padding-top: 20px; border-top: 1.5px solid #8A6A43")}><h3 className="ek-h4" style={sx("color: #2C3971")}>A real person</h3><p className="ek-muted ek-small">Someone you can call, message or meet — wherever you are.</p></div>
</div>
</div>
</section>

{/* THE NAME: AUM KAACHI */}
<section className="ek-section" aria-labelledby="kg-title">
<div className="ek-container ek-split">
<div className="ek-frame" style={sx("position: relative; max-width: 520px")}>
<ImageSlot src="2509461ae4afe4dec9585f52bfc25f8d" pos="center 25%" ratio="4/4.6" kind="photo" label="Aum Kaachi (Dechen Zam)" alt="Aum Kaachi, Dechen Zam, standing in a traditional kira beside a stone wall in her village in Paro" radius="24px" />
</div>
<div style={sx("display: flex; flex-direction: column; gap: 22px")}>
<p className="ek-eyebrow ek-pill">The name Kaachi</p>
<h2 id="kg-title" className="ek-h2" style={sx("color: #2C3971")}>A name that stands for welcome.</h2>
<p className="ek-lead" style={sx("color: #302B27")}>Dechen Zam, known as Aum Kaachi, was the founder&apos;s grandmother. Her home in Paro was the gate to her village, and no one passed it without being offered tea or a meal.</p>
<p className="ek-muted">Kaachi Grand was built as a living tribute to her. Kaachi Estates, its sister brand, carries the same name and the same promise: that every family should feel at home.</p>
<div style={sx("display: flex; align-items: center; gap: 18px; padding-top: 12px; border-top: 1px solid #DED9CF")}>
<Img id="53d8ebb96c296c0fa7ae45e10e3de3a6" alt="Kaachi Estates logo" style={sx("height: 54px; width: auto; display: block")} />
<span className="ek-small ek-muted">The emblem&apos;s calligraphic ཀ (Ka) is the first letter of the Dzongkha alphabet.</span>
</div>
</div>
</div>
</section>

{/* CORPORATE INFORMATION */}
<section className="ek-section--tight" aria-labelledby="corp-title" style={sx("background: #F6F7F9; border-top: 1px solid #DED9CF")}>
<div className="ek-container ek-aside">
<div style={sx("display: flex; flex-direction: column; gap: 12px")}><p className="ek-eyebrow ek-pill">Corporate information</p><h2 id="corp-title" className="ek-h3" style={sx("color: #2C3971")}>Company details</h2></div>
<dl style={sx("margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 0 32px")}>
<div style={sx("padding: 18px 0; border-bottom: 1px solid #CFC8BA")}><dt className="ek-small ek-muted">Name</dt><dd style={sx("margin: 4px 0 0; font-weight: 500")}>Kaachi Estates</dd></div>
<div style={sx("padding: 18px 0; border-bottom: 1px solid #CFC8BA")}><dt className="ek-small ek-muted">Office</dt><dd style={sx("margin: 4px 0 0")}>{site.office.address}</dd></div>
<div style={sx("padding: 18px 0; border-bottom: 1px solid #CFC8BA")}><dt className="ek-small ek-muted">Official email</dt><dd style={sx("margin: 4px 0 0")}><a href={`mailto:${site.email}`} className="ek-link">{site.email}</a></dd></div>
{site.phone ? <div style={sx("padding: 18px 0; border-bottom: 1px solid #CFC8BA")}><dt className="ek-small ek-muted">Phone &amp; WhatsApp</dt><dd style={sx("margin: 4px 0 0")}><a href={site.phone.href} className="ek-link">{site.phone.display}</a></dd></div> : null}
</dl>
</div>
</section>

{/* CTA */}
<section className="on-navy ek-section--tight">
<div className="ek-container" style={sx("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 28px")}>
<div style={sx("display: flex; flex-direction: column; gap: 12px; max-width: 620px")}><h2 className="ek-h2">Get to know us before you decide.</h2><p className="ek-lead">Ask us anything about our approach, our first development or how buying works.</p></div>
<div style={sx("display: flex; flex-wrap: wrap; gap: 12px")}><Link className="ek-btn ek-btn--light" href="/contact/">Talk to Us</Link><Link className="ek-btn ek-btn--outline-light" href="/the-kaachi-standard/">See the Kaachi Standard</Link></div>
</div>
</section>
    </main>
  );
}
