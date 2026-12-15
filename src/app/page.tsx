import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HomeHero, type HeroSlide } from "@/components/sections/HomeHero";
import { Deco } from "@/components/ui/Deco";
import { Arrow, Icon } from "@/components/ui/Icon";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Img } from "@/components/ui/Img";
import { routes } from "@/config/navigation";
import { site, whatsappHref } from "@/config/site";
import { getDevelopments } from "@/lib/content";
import { STAGE_LABEL } from "@/lib/content/types";
import { IMG } from "@/lib/img";
import { pageMetadata } from "@/lib/seo/metadata";
import { sx } from "@/lib/sx";

export const metadata: Metadata = pageMetadata({
  title: "Kaachi Estates | New Homes and Flats in Thimphu, Bhutan",
  description: "Thoughtfully designed homes for Bhutanese families at home and abroad. Explore the Babesa Project in Thimphu: 4 BHK flats and duplexes by Kaachi Estates.",
  path: "/",
});

export default async function HomePage() {
  const devs = await getDevelopments();
  const dev = devs[0];
  if (!dev) notFound();
  const devHref = `${routes.developments}${dev.slug}/`;
  const wa = whatsappHref();
  const slides: HeroSlide[] = [
    { src: IMG.babesaV1, pos: "center 42%", tab: "Kaachi Estates", eyebrow: "Kaachi Estates · Bhutan", title: "Homes in Bhutan, built to be passed down.", text: "Thoughtfully designed homes for Bhutanese families, at home and abroad.", cta1: "Register interest", href1: routes.register, cta2: wa ? "Talk to us on WhatsApp" : "Talk to our team", href2: wa ?? routes.contact, credit: "Visualisation · Babesa Project", alt: "" },
    { src: IMG.interiorLiving, pos: "center 55%", tab: "The Babesa Project", eyebrow: "The Babesa Project · Thimphu", title: "Thirteen homes, made for family life.", text: "4 BHK flats and duplexes from 1,425 to 2,070 sq ft, each with its own chhoesham.", cta1: "Explore homes & plans", href1: `${routes.babesa}#homes`, cta2: "Enquire now", href2: `${routes.babesa}#enquire`, credit: "Interior visualisation", alt: "" },
    { src: IMG.babesaV3, pos: "center 45%", tab: "Built to last", eyebrow: "~70% built · Handover April 2027", title: "Seismic-safe, Thromde-approved, fixed price.", text: "Built to the Bhutan Building Rules, with a progress update every month until handover.", cta1: "See how we build", href1: routes.standard, cta2: "Book a site visit", href2: routes.contact, credit: "Visualisation · Babesa Project", alt: "" },
  ];
  return (
    <main id="main">
      <HomeHero slides={slides} />
{/* 2 · BRAND INTRODUCTION */}
<section className="ek-section ek-crescent" aria-labelledby="intro-title">
<div className="ek-container ek-split ek-split--rev">
<div className="ek-frame" style={sx("position: relative")}>
<ImageSlot radius="28px" src="6528eac4eb4323db75818123b35584b7" pos="55% 75%" ratio="5/4" kind="stock" label="A traditional home in the Bhutanese mountains" alt="A traditional Bhutanese house on a green mountainside beneath drifting mist" />
<div className="hide-sm" style={sx("position: absolute; right: -40px; bottom: -48px; width: 38%; border: 8px solid #F5F2EB; border-radius: 26px; overflow: hidden")}>
<ImageSlot src="515f626adbd4777b92c91f95dda331db" pos="center 30%" ratio="1/1" kind="stock" label="Rabsel detail" alt="Carved and painted timber rabsel windows on a traditional Bhutanese building" chip={false} />
</div>
</div>
<div style={sx("display: flex; flex-direction: column; gap: 24px; position: relative")}>
<span aria-hidden="true" style={sx("position: absolute; right: 0; top: -60px; font-family: Jomolhari, serif; font-size: 220px; line-height: 1; color: #E6DFD2; z-index: 0")}>ཀ</span>
<p className="ek-eyebrow ek-pill" style={sx("position: relative")}>A home that connects generations</p>
<h2 id="intro-title" className="ek-h2" style={sx("position: relative; color: #2C3971")}>Rooted in Bhutan. Designed for the way families live today.</h2>
<p className="ek-lead" style={sx("position: relative")}>Kaachi Estates brings together Bhutanese architectural values and modern residential thinking to create homes with a lasting sense of place.</p>
<div style={sx("position: relative; padding-top: 8px")}><Link className="ek-link" href="/about/">Discover Kaachi Estates <Arrow /></Link></div>
</div>
</div>
</section>

{/* 3 · VISION & MISSION */}
<section className="ek-section ek-band ek-crescent ek-crescent--left" aria-label="Vision and Mission">
<div className="ek-container" style={sx("display: flex; flex-direction: column; gap: clamp(40px, 5vw, 64px)")}>
<div style={sx("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 24px")}>
<div style={sx("display: flex; flex-direction: column; gap: 16px; max-width: 620px")}>
<p className="ek-eyebrow ek-pill">Vision &amp; Mission</p>
<h2 className="ek-h2" style={sx("color: #2C3971")}>Where we are headed, and how we intend to get there.</h2>
</div>
<Link className="ek-link" href="/about/">Explore Our Vision &amp; Mission <Arrow /></Link>
</div>
<div className="ek-grid-2" style={sx("gap: 0")}>
<div style={sx("padding-right: clamp(0px, 4vw, 64px); display: flex; flex-direction: column")}>
<div style={sx("display: flex; align-items: baseline; gap: 16px; padding-bottom: 20px; border-bottom: 1.5px solid #2C3971")}>
<h3 className="ek-h3" style={sx("color: #2C3971")}>Our Vision</h3><span className="ek-muted ek-small">A permanent place to belong</span>
</div>
<div style={sx("display: grid; grid-template-columns: 56px minmax(0, 1fr); gap: 4px 0; padding: 24px 0; border-bottom: 1px solid #CFC8BA")}><span className="ek-num">01</span><div style={sx("display: flex; flex-direction: column; gap: 6px")}><p className="ek-h4">Architectural &amp; Cultural Continuity</p><p className="ek-muted">Homes that honour Bhutanese design values and community warmth, made with modern engineering.</p></div></div>
<div style={sx("display: grid; grid-template-columns: 56px minmax(0, 1fr); gap: 4px 0; padding: 24px 0; border-bottom: 1px solid #CFC8BA")}><span className="ek-num">02</span><div style={sx("display: flex; flex-direction: column; gap: 6px")}><p className="ek-h4">A Bridge for the Global Bhutanese Family</p><p className="ek-muted">A reliable anchor in Bhutan for families living here and for Non-Resident Bhutanese abroad.</p></div></div>
<div style={sx("display: grid; grid-template-columns: 56px minmax(0, 1fr); gap: 4px 0; padding: 24px 0")}><span className="ek-num">03</span><div style={sx("display: flex; flex-direction: column; gap: 6px")}><p className="ek-h4">Generational Security &amp; Permanence</p><p className="ek-muted">Resilient family homes, designed to be passed down from one generation to the next.</p></div></div>
</div>
<div style={sx("padding-left: clamp(0px, 4vw, 64px); border-left: 1px solid #CFC8BA; display: flex; flex-direction: column")}>
<div style={sx("display: flex; align-items: baseline; gap: 16px; padding-bottom: 20px; border-bottom: 1.5px solid #8A6A43")}>
<h3 className="ek-h3" style={sx("color: #2C3971")}>Our Mission</h3><span className="ek-muted ek-small">How we intend to work</span>
</div>
<div style={sx("display: grid; grid-template-columns: 56px minmax(0, 1fr); gap: 4px 0; padding: 24px 0; border-bottom: 1px solid #CFC8BA")}><span className="ek-num">01</span><div style={sx("display: flex; flex-direction: column; gap: 6px")}><p className="ek-h4">End-to-End Transparency &amp; Integrity</p><p className="ek-muted">Clear documentation, milestone-linked payments and regular construction reporting.</p></div></div>
<div style={sx("display: grid; grid-template-columns: 56px minmax(0, 1fr); gap: 4px 0; padding: 24px 0; border-bottom: 1px solid #CFC8BA")}><span className="ek-num">02</span><div style={sx("display: flex; flex-direction: column; gap: 6px")}><p className="ek-h4">Uncompromising Construction Standards</p><p className="ek-muted">Strict quality control and resilient engineering, protecting the savings families invest.</p></div></div>
<div style={sx("display: grid; grid-template-columns: 56px minmax(0, 1fr); gap: 4px 0; padding: 24px 0")}><span className="ek-num">03</span><div style={sx("display: flex; flex-direction: column; gap: 6px")}><p className="ek-h4">Hassle-Free Ownership Experience</p><p className="ek-muted">A guided journey, from housing loan coordination to pre-handover quality checks.</p></div></div>
</div>
</div>
</div>
</section>

{/* 4 · THE KAACHI STANDARD */}
<section className="ek-section on-navy ek-crescent" aria-labelledby="std-title" style={sx("position: relative; overflow: hidden")}>
<span aria-hidden="true" style={sx("position: absolute; right: -40px; bottom: -120px; font-family: Jomolhari, serif; font-size: 520px; line-height: 1; color: rgba(245,242,235,.045)")}>ཀ</span>
<div className="ek-container" style={sx("position: relative; display: flex; flex-direction: column; gap: clamp(48px, 6vw, 80px)")}>
<div className="ek-split ek-split--top" style={sx("align-items: end")}>
<div style={sx("display: flex; flex-direction: column; gap: 18px")}>
<p className="ek-eyebrow ek-pill">The Kaachi Standard</p>
<h2 id="std-title" className="ek-h2">Building with purpose. Delivering with integrity.</h2>
</div>
<div style={sx("display: flex; flex-direction: column; gap: 24px; align-items: flex-start")}>
<p className="ek-lead">An approach to homeownership centred on quality, transparency and a lasting sense of belonging.</p>
<Link className="ek-btn ek-btn--outline-light" href="/the-kaachi-standard/">Explore Our Standard <Arrow /></Link>
</div>
</div>
<div className="ek-grid-4" style={sx("gap: 0")}>
<div style={sx("display: flex; flex-direction: column; gap: 18px; padding: 32px 28px 8px 0; border-top: 1px solid rgba(245,242,235,.25)")}>
<span className="ek-num">01</span><span className="ek-icon-wrap"><Icon name="construction" /></span>
<h3 className="ek-h4" style={sx("color: #F5F2EB")}>Responsible Construction</h3>
<p className="ek-muted ek-small">Considered engineering and careful workmanship, planned for Bhutan&apos;s terrain and seasons.</p>
</div>
<div style={sx("display: flex; flex-direction: column; gap: 18px; padding: 32px 28px 8px; border-top: 1px solid rgba(245,242,235,.25); border-left: 1px solid rgba(245,242,235,.14)")}>
<span className="ek-num">02</span><span className="ek-icon-wrap"><Icon name="transparency" /></span>
<h3 className="ek-h4" style={sx("color: #F5F2EB")}>Transparent Process</h3>
<p className="ek-muted ek-small">Areas, costs, documents and milestones explained clearly, before you commit.</p>
</div>
<div style={sx("display: flex; flex-direction: column; gap: 18px; padding: 32px 28px 8px; border-top: 1px solid rgba(245,242,235,.25); border-left: 1px solid rgba(245,242,235,.14)")}>
<span className="ek-num">03</span><span className="ek-icon-wrap"><Icon name="heritage" /></span>
<h3 className="ek-h4" style={sx("color: #F5F2EB")}>Bhutanese Heritage</h3>
<p className="ek-muted ek-small">Rooflines, materials and proportions that belong in the Kingdom&apos;s landscape.</p>
</div>
<div style={sx("display: flex; flex-direction: column; gap: 18px; padding: 32px 0 8px 28px; border-top: 1px solid rgba(245,242,235,.25); border-left: 1px solid rgba(245,242,235,.14)")}>
<span className="ek-num">04</span><span className="ek-icon-wrap"><Icon name="key" /></span>
<h3 className="ek-h4" style={sx("color: #F5F2EB")}>Guided Ownership</h3>
<p className="ek-muted ek-small">One clear point of contact to walk you from first enquiry to handover.</p>
</div>
</div>
</div>
</section>

{/* 5 · FEATURED DEVELOPMENT */}
<section className="ek-section" aria-labelledby="dev-title">
<div className="ek-container" style={sx("display: flex; flex-direction: column; gap: clamp(40px, 5vw, 64px)")}>
<div style={sx("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 24px")}>
<div style={sx("display: flex; flex-direction: column; gap: 16px; max-width: 640px")}>
<p className="ek-eyebrow ek-pill">Our Developments</p>
<h2 id="dev-title" className="ek-h2" style={sx("color: #2C3971")}>Thoughtfully planned. Beautifully built.</h2>
<p className="ek-lead">Explore Kaachi Estates&apos; residential developments and discover a home designed around the way families live.</p>
</div>
<Link className="ek-link" href="/developments/">All developments <Arrow /></Link>
</div>
<article className="ek-card" style={sx("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(460px, 100%), 1fr)); background: #FFFFFF")}>
<Link href={devHref} className="ek-zoom ek-plain" aria-label="View the Babesa development" style={sx("display: block; min-height: 100%")}>
<ImageSlot radius="0" src="77f282d66057f7bcbd83a9f2f5c23154" pos="center 40%" ratio="3/2.2" kind="render" label="Babesa apartment building, View 03" alt="Architectural visualisation of the Babesa apartment building with forested hills and the river valley behind" />
</Link>
<div style={sx("padding: clamp(28px, 4vw, 56px); display: flex; flex-direction: column; gap: 22px; justify-content: center")}>
<div style={sx("display: flex; flex-wrap: wrap; gap: 10px; align-items: center")}>
<span className={`ek-badge ek-badge--${dev.stage}`}>{STAGE_LABEL[dev.stage]}</span>
<span className="ek-tag">{dev.buildingType}</span>
</div>
<div style={sx("display: flex; flex-direction: column; gap: 8px")}>
<h3 className="ek-h3" style={sx("color: #2C3971")}>{dev.name}</h3>
<p style={sx("display: flex; gap: 8px; align-items: center; color: #696B70")}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>{dev.location}</p>
</div>
<p className="ek-muted">{dev.cardSummary}</p>
<dl style={sx("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(130px, 100%), 1fr)); gap: 16px; margin: 0; padding: 20px 0; border-top: 1px solid #DED9CF; border-bottom: 1px solid #DED9CF")}>
<div><dt className="ek-eyebrow" style={sx("color: #696B70")}>Built</dt><dd style={sx("margin: 6px 0 0; font-weight: 500")}>{dev.progressPercent ? `~${dev.progressPercent}%` : dev.progressLabel}</dd></div>
<div><dt className="ek-eyebrow" style={sx("color: #696B70")}>Homes</dt><dd style={sx("margin: 6px 0 0; font-weight: 500")}>{dev.homesSummary}</dd></div>
<div><dt className="ek-eyebrow" style={sx("color: #696B70")}>Handover</dt><dd style={sx("margin: 6px 0 0; font-weight: 500")}>{dev.handover}</dd></div>
</dl>
<div style={sx("display: flex; flex-wrap: wrap; gap: 12px")}>
<Link className="ek-btn ek-btn--navy" href={devHref}>View Details <Arrow /></Link>
<Link className="ek-btn ek-btn--secondary" href="/register-interest/">Register Interest</Link>
</div>
</div>
</article>
<p className="ek-small ek-muted" style={sx("display: flex; gap: 10px; align-items: center")}><span style={sx("display: block; width: 28px; height: 1px; background: #8A6A43")}></span>Further developments will be listed here as they are announced.</p>
</div>
</section>

{/* 6 · BUYING JOURNEY */}
<section className="ek-section ek-band-warm" aria-labelledby="journey-title" style={sx("position: relative; overflow: hidden")}>
<div aria-hidden="true" className="hide-sm" style={sx("position: absolute; right: 0; top: 36px; width: 46%; height: 70px")}><Deco kind="flags" color="#8A6A43" opacity={0.45} /></div>
<div className="ek-container" style={sx("display: flex; flex-direction: column; gap: clamp(48px, 6vw, 72px)")}>
<div className="ek-split ek-split--top" style={sx("align-items: end")}>
<div style={sx("display: flex; flex-direction: column; gap: 16px")}>
<p className="ek-eyebrow ek-pill">A clearer way home</p>
<h2 id="journey-title" className="ek-h2" style={sx("color: #2C3971")}>From first conversation to the keys in your hand.</h2>
</div>
<p className="ek-lead">Five stages, explained in plain language. The exact steps and documents depend on the project and the requirements that apply to you — our team will confirm them with you.</p>
</div>
<ol className="ek-steps" style={sx("list-style: none; margin: 0; padding: 0")}>
<li className="ek-step" style={sx("display: flex; flex-direction: column; gap: 14px")}><span className="ek-step-dot">1</span><h3 className="ek-h4">Explore and enquire</h3><p className="ek-muted ek-small">Browse developments, read the guides and tell us what you&apos;re looking for.</p></li>
<li className="ek-step" style={sx("display: flex; flex-direction: column; gap: 14px")}><span className="ek-step-dot">2</span><h3 className="ek-h4">Discuss your home</h3><p className="ek-muted ek-small">Talk through your requirements, budget and timing — in person or remotely.</p></li>
<li className="ek-step" style={sx("display: flex; flex-direction: column; gap: 14px")}><span className="ek-step-dot">3</span><h3 className="ek-h4">Review documents</h3><p className="ek-muted ek-small">Go through the agreement, areas and payment schedule before you commit.</p></li>
<li className="ek-step" style={sx("display: flex; flex-direction: column; gap: 14px")}><span className="ek-step-dot">4</span><h3 className="ek-h4">Arrange payment &amp; financing</h3><p className="ek-muted ek-small">Plan milestone payments and any housing loan with your bank.</p></li>
<li className="ek-step" style={sx("display: flex; flex-direction: column; gap: 14px")}><span className="ek-step-dot">5</span><h3 className="ek-h4">Inspection &amp; handover</h3><p className="ek-muted ek-small">Inspect your home, receive the keys and complete registration.</p></li>
</ol>
<div><Link className="ek-btn ek-btn--secondary" href="/buying-guide/">Explore the Buying Guide <Arrow /></Link></div>
</div>
</section>

{/* 7 · NRB DESK */}
<section className="on-navy" aria-labelledby="nrb-title" style={sx("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(520px, 100%), 1fr))")}>
<div style={sx("position: relative; min-height: 100%")}>
<ImageSlot src="9a39cfc1e1b36c77772e2a60c31b8968" pos="center" ratio="4/4.2" kind="stock" label="Thimphu valley through prayer flags" alt="Prayer flags framing a view down into the Thimphu valley" />
</div>
<div style={sx("padding: clamp(56px, 7vw, 112px) clamp(20px, 6vw, 96px); display: flex; flex-direction: column; gap: 28px; justify-content: center; max-width: 760px")}>
<p className="ek-eyebrow ek-pill">NRB &amp; Overseas Buyers Desk</p>
<h2 id="nrb-title" className="ek-h2">Your home in Bhutan, even when you&apos;re far away.</h2>
<p className="ek-lead">Distance should not make the journey to owning a home more uncertain. Explore guidance on documentation, family-assisted visits, financing and phone and WhatsApp consultations.</p>
<ul style={sx("list-style: none; margin: 0; padding: 8px 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 18px 32px")}>
<li style={sx("display: flex; gap: 14px; align-items: center")}><span style={sx("color: #C9A97C")}><Icon name="phone" size={24} /></span>Phone &amp; WhatsApp consultations</li>
<li style={sx("display: flex; gap: 14px; align-items: center")}><span style={sx("color: #C9A97C")}><Icon name="family" size={24} /></span>Family-assisted property visits</li>
<li style={sx("display: flex; gap: 14px; align-items: center")}><span style={sx("color: #C9A97C")}><Icon name="document" size={24} /></span>Documentation guidance</li>
<li style={sx("display: flex; gap: 14px; align-items: center")}><span style={sx("color: #C9A97C")}><Icon name="loan" size={24} /></span>Housing loan information</li>
<li style={sx("display: flex; gap: 14px; align-items: center")}><span style={sx("color: #C9A97C")}><Icon name="signature" size={24} /></span>Power of Attorney guidance</li>
<li style={sx("display: flex; gap: 14px; align-items: center")}><span style={sx("color: #C9A97C")}><Icon name="chat" size={24} /></span>Communication through your journey*</li>
</ul>
<div style={sx("display: flex; flex-wrap: wrap; gap: 12px")}>
<Link className="ek-btn ek-btn--light" href="/nrb-desk/">Explore the NRB Desk <Arrow /></Link>
<Link className="ek-btn ek-btn--outline-light" href="/nrb-desk/#consult">Book a Call in Your Time Zone</Link>
</div>
<p className="ek-small ek-muted">*Communication cadence and update formats will be confirmed per development.</p>
<div aria-hidden="true" style={sx("height: 56px; max-width: 520px; margin-top: 8px")}><Deco kind="ridge" color="#C9A97C" opacity={0.6} /></div>
</div>
</section>

{/* 8 · LANDOWNER PARTNERSHIPS */}
<section className="ek-section ek-crescent ek-crescent--left" aria-labelledby="partner-title">
<div className="ek-container ek-split">
<div style={sx("display: flex; flex-direction: column; gap: 24px")}>
<p className="ek-eyebrow ek-pill">Partner with us</p>
<h2 id="partner-title" className="ek-h2" style={sx("color: #2C3971")}>Have land in Bhutan? Let&apos;s build something together.</h2>
<p className="ek-lead">Explore a transparent joint-venture approach to developing residential property with Kaachi Estates.</p>
<ol style={sx("list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column")}>
<li style={sx("display: flex; gap: 20px; padding: 16px 0; border-top: 1px solid #CFC8BA")}><span className="ek-num">01</span><span>Share a few details about your land</span></li>
<li style={sx("display: flex; gap: 20px; padding: 16px 0; border-top: 1px solid #CFC8BA")}><span className="ek-num">02</span><span>Meet our team for a site visit and conversation</span></li>
<li style={sx("display: flex; gap: 20px; padding: 16px 0; border-top: 1px solid #CFC8BA; border-bottom: 1px solid #CFC8BA")}><span className="ek-num">03</span><span>Discuss roles, responsibilities and terms openly</span></li>
</ol>
<div><Link className="ek-btn ek-btn--primary" href="/partner-with-us/">Discuss a Partnership <Arrow /></Link></div>
</div>
<div className="ek-frame ek-frame--right">
<ImageSlot radius="28px" src="6d6871cde38efbd0fc1d122e2c29d41b" pos="center" ratio="7/6" kind="stock" label="Paro valley fields and settlements" alt="Green rice fields and settlements across the Paro valley" />
</div>
</div>
</section>

{/* 9 · FOUNDER */}
<section className="ek-section ek-band-warm ek-crescent" aria-labelledby="founder-title">
<div className="ek-container ek-aside" style={sx("align-items: center; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr)")}>
<div className="ek-frame" style={sx("position: relative; max-width: 460px")}>
<ImageSlot src="a693ce57beb44fe6ee4e57c9dae3f1d8" pos="center 30%" ratio="3/4" kind="photo" label="Sonam Tshering, Founder" alt="Sonam Tshering, founder of Kaachi Estates, at his desk in a traditional gho" radius="24px" />
<div className="ek-float hide-sm" style={sx("right: -48px; bottom: 56px; padding: 10px; flex-direction: column; align-items: stretch; gap: 8px; width: 168px")}>
<Img id="2509461ae4afe4dec9585f52bfc25f8d" alt="Aum Kaachi (Dechen Zam), the founder's grandmother" style={sx("width: 100%; aspect-ratio: 1/1; object-fit: cover; object-position: center 20%; border-radius: 12px; display: block")} />
<span style={sx("font-size: 12.5px; line-height: 1.35; color: #302B27; padding: 0 4px 4px")}><strong style={sx("color: #2C3971")}>Aum Kaachi</strong><br />The grandmother behind the name</span>
</div>
</div>
<div style={sx("display: flex; flex-direction: column; gap: 24px; max-width: 700px")}>
<p className="ek-eyebrow ek-pill">About the founder</p>
<h2 id="founder-title" className="ek-h2" style={sx("color: #2C3971")}>Built on relationships. Guided by responsibility.</h2>
<p className="ek-lead" style={sx("color: #302B27")}>Sonam Tshering built Kaachi Grand in Paro as a tribute to his grandmother, Aum Kaachi, who was remembered for welcoming everyone who passed her door. Kaachi Estates carries her name, and that same care, into homes for Bhutanese families.</p>
<p className="ek-muted">He first set out to honour her by building a school. The idea became a hotel: planned from 2017, started in 2018, and built over five years with Bhutanese architecture and a commitment to training and work for the local community.</p>
<div style={sx("display: flex; flex-wrap: wrap; gap: 14px 40px; align-items: center; padding-top: 18px; border-top: 1px solid #D9CBB5")}>
<div style={sx("display: flex; flex-direction: column; gap: 2px")}><p style={sx("font-family: 'Source Serif 4', Georgia, serif; font-weight: 600; font-size: 22px; color: #2C3971")}>Sonam Tshering</p><p className="ek-small ek-muted">Founder &amp; CEO, Kaachi Estates · Owner, Kaachi Grand, Paro</p></div>
<Link className="ek-link" href="/about/">Read our story <Arrow /></Link>
</div>
</div>
</div>
</section>

{/* 10 · INSIGHTS */}
<section className="ek-section" aria-labelledby="insights-title">
<div className="ek-container" style={sx("display: flex; flex-direction: column; gap: clamp(40px, 5vw, 56px)")}>
<div style={sx("display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 24px")}>
<div style={sx("display: flex; flex-direction: column; gap: 16px; max-width: 640px")}>
<p className="ek-eyebrow ek-pill">Insights &amp; Guides</p>
<h2 id="insights-title" className="ek-h2" style={sx("color: #2C3971")}>Knowledge for a more confident home-buying journey.</h2>
</div>
<Link className="ek-link" href="/blog/">View all insights <Arrow /></Link>
</div>
<div className="ek-grid-3">
<div className="ek-card">
<div className="ek-zoom"><ImageSlot radius="0" src="488c073cba42229605f29593f5f60a35" ratio="4/3" kind="stock" label="Thimphu" alt="Homes and apartment buildings on the hillsides of Thimphu" chip={false} /></div>
<div style={sx("padding: 26px 26px 30px; display: flex; flex-direction: column; gap: 12px; flex: 1")}>
<p className="ek-eyebrow">Buying a Home</p>
<h3 className="ek-h4" style={sx("font-family: 'Source Serif 4', Georgia, serif; font-size: 23px; color: #2C3971")}>Buying a Home in Bhutan: Understanding the Process</h3>
<p className="ek-small ek-muted" style={sx("margin-top: auto")}>Planned guide · publishing soon</p>
</div>
</div>
<div className="ek-card">
<div className="ek-zoom"><ImageSlot radius="0" src="5589e55cd8f684e4b7094f6c2860c1fb" ratio="4/3" kind="stock" label="Thimphu valley" alt="Clouds over the mountains surrounding the Thimphu valley" chip={false} /></div>
<div style={sx("padding: 26px 26px 30px; display: flex; flex-direction: column; gap: 12px; flex: 1")}>
<p className="ek-eyebrow">NRB &amp; Overseas Buyers</p>
<h3 className="ek-h4" style={sx("font-family: 'Source Serif 4', Georgia, serif; font-size: 23px; color: #2C3971")}>A Guide for Bhutanese Living Abroad</h3>
<p className="ek-small ek-muted" style={sx("margin-top: auto")}>Planned guide · publishing soon</p>
</div>
</div>
<div className="ek-card">
<div className="ek-zoom"><ImageSlot radius="0" src="b074f4edc9854a47959c802d4a30e961" ratio="4/3" kind="stock" label="Paro" alt="Golden rice fields in Paro with a dzong and mountains beyond" chip={false} /></div>
<div style={sx("padding: 26px 26px 30px; display: flex; flex-direction: column; gap: 12px; flex: 1")}>
<p className="ek-eyebrow">Buying a Home</p>
<h3 className="ek-h4" style={sx("font-family: 'Source Serif 4', Georgia, serif; font-size: 23px; color: #2C3971")}>Understanding Home Loans and Property Documentation</h3>
<p className="ek-small ek-muted" style={sx("margin-top: auto")}>Planned guide · publishing soon</p>
</div>
</div>
</div>
</div>
</section>

{/* 11 · FINAL CTA */}
<section aria-labelledby="cta-title" style={sx("padding-bottom: clamp(72px, 9vw, 128px)")}>
<div className="ek-container">
<div className="on-navy" style={sx("padding: clamp(36px, 5vw, 72px) clamp(28px, 5vw, 72px) 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(440px, 100%), 1fr)); gap: 32px 48px; align-items: end; position: relative; overflow: hidden")}>
<span aria-hidden="true" style={sx("position: absolute; left: -30px; top: -60px; font-family: Jomolhari, serif; font-size: 320px; line-height: 1; color: rgba(245,242,235,.05)")}>ཀ</span>
<div style={sx("display: flex; flex-direction: column; gap: 20px; position: relative; padding-bottom: clamp(36px, 5vw, 72px)")}>
<h2 id="cta-title" className="ek-h2">Let&apos;s find the right way to bring you home.</h2>
<p className="ek-lead">Whether you&apos;re exploring your first home, buying from abroad or considering a land partnership, start a conversation with Kaachi Estates.</p>
<div style={sx("display: flex; flex-wrap: wrap; gap: 12px; padding-top: 8px")}>
<Link className="ek-btn ek-btn--primary" href="/register-interest/">Register for Priority Updates <Arrow /></Link>
<a className="ek-btn ek-btn--outline-light" href={`mailto:${site.email}`}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m4 7 8 6 8-6" /></svg>Email Our Team</a>
</div>
</div>
<figure style={sx("margin: 0; position: relative; display: flex; flex-direction: column; align-items: flex-end")}>
<Img id="fd6325ff0354cab8194f576041b33519" alt="Evening architectural visualisation of the Babesa apartment building with warm lights in its windows" style={sx("width: 100%; max-width: 640px; height: auto; display: block")} />
<figcaption style={sx("font-size: 12px; color: #D5D9E8; padding: 10px 0 16px")}>Architectural visualisation · Babesa, Thimphu</figcaption>
</figure>
</div>
</div>
</section>



    </main>
  );
}
