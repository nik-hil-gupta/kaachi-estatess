import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectEnquiryForm } from "@/components/forms/EnquiryForms";
import { ProjectGallery, ProjectHero, ProjectHomes, ProjectSubnav } from "@/components/projects/ProjectInteractive";
import { Accordion } from "@/components/ui/Accordion";
import { Arrow, Icon } from "@/components/ui/Icon";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { routes } from "@/config/navigation";
import { site } from "@/config/site";
import { getDevelopment, getDevelopments } from "@/lib/content";
import { STAGE_LABEL } from "@/lib/content/types";
import { IMG, resolveSrc } from "@/lib/img";
import { JsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/schema";
import Image from "next/image";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const devs = await getDevelopments();
  return devs.length ? devs.map((d) => ({ slug: d.slug })) : [{ slug: "babesa" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const dev = await getDevelopment(slug);
  if (!dev) return { title: "Development not found", robots: { index: false } };
  return pageMetadata({ title: dev.seo.title, description: dev.seo.description, path: `${routes.developments}${dev.slug}/`, image: dev.heroSlides[0] ? { url: resolveSrc(dev.heroSlides[0].src), alt: dev.heroSlides[0].alt } : undefined });
}

const SUBNAV = [
  { id: "overview", label: "Overview" },
  { id: "highlights", label: "Highlights" },
  { id: "gallery", label: "Gallery" },
  { id: "homes", label: "Homes & plans" },
  { id: "location", label: "Location" },
  { id: "specs", label: "Specifications" },
  { id: "enquire", label: "Enquire" },
];

export default async function DevelopmentPage({ params }: Props) {
  const { slug } = await params;
  const dev = await getDevelopment(slug);
  if (!dev) notFound();
  const path = `${routes.developments}${dev.slug}/`;
  const titleParts = dev.heroTitle.split(/(?<=address) /);

  return (
    <main id="main">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Developments", path: routes.developments }, { name: dev.name, path }])} />
      {dev.faqs.length ? <JsonLd data={faqJsonLd(dev.faqs)} /> : null}

      {/* 1 · HERO */}
      <ProjectHero dev={{ heroSlides: dev.heroSlides, eveningImage: dev.eveningImage }}>
        <div className="ek-container ek-phero-body ek-phero-body--project" style={{ position: "relative", zIndex: 2, minHeight: "clamp(620px, 62vw, 880px)", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 26, paddingTop: 150, paddingBottom: 104 }}>
          <div className="ek-reveal" style={{ maxWidth: 660, display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
              <span className="ek-glass" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "9px 16px", fontSize: 12, letterSpacing: ".18em", textTransform: "uppercase", color: "#F5F2EB" }}>
                <Icon name="mappin" size={16} />
                {dev.locality} · {dev.city}
              </span>
              <span className="ek-glass" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "9px 16px", fontSize: 12, letterSpacing: ".14em", textTransform: "uppercase", color: "#E9D7BC" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#E9D7BC" }} />
                {STAGE_LABEL[dev.stage]} · {dev.progressLabel}
              </span>
            </div>
            <h1 className="ek-h1" style={{ color: "#FFFFFF", fontSize: "clamp(42px, 5.4vw, 76px)", lineHeight: 1.02 }}>
              {titleParts.length === 2 ? (<>{titleParts[0]}<br />{titleParts[1]}</>) : dev.heroTitle}
            </h1>
            <p style={{ fontSize: "clamp(17px, 1.5vw, 20px)", lineHeight: 1.6, color: "#E6E8F1", maxWidth: 560 }}>{dev.heroText}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 4 }}>
              <a className="ek-btn ek-btn--primary" href="#enquire">Enquire now <Arrow /></a>
              <Link className="ek-btn ek-btn--outline-light" href={routes.contact}>Book a site visit</Link>
              <a className="ek-btn ek-btn--outline-light" href="#gallery">View gallery</a>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, paddingTop: 6, fontSize: 13.5, color: "#F5F2EB" }}>
              <span className="ek-glass" style={{ padding: "8px 14px" }}>{dev.shortName}</span>
              <span className="ek-glass" style={{ padding: "8px 14px" }}>Price {dev.price.toLowerCase()}</span>
              {dev.approval ? <span className="ek-glass" style={{ padding: "8px 14px" }}>{dev.approval}</span> : null}
            </div>
          </div>
        </div>
      </ProjectHero>

      {/* 2 · KEY FACTS */}
      <div className="ek-container" style={{ position: "relative", zIndex: 4, marginTop: -56 }}>
        <dl style={{ margin: 0, background: "#FFFFFF", borderRadius: 24, boxShadow: "0 30px 60px -36px rgba(44,57,113,.45)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(210px, 100%), 1fr))" }}>
          {[["Location", dev.locality], ["Homes", dev.homesSummary], ["Construction", dev.progressLabel], ["Handover", dev.handover]].map(([k, v], i) => (
            <div key={k} className="ek-stat" style={i ? { borderLeft: "1px solid #DED9CF" } : undefined}>
              <dt><span>{k}</span></dt>
              <dd style={{ margin: 0 }}><strong>{v}</strong></dd>
            </div>
          ))}
        </dl>
      </div>

      {/* 3 · STICKY TABS */}
      <ProjectSubnav items={SUBNAV} />

      {/* 4 · OVERVIEW */}
      <section id="overview" className="ek-section ek-crescent">
        <div className="ek-container ek-split">
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <p className="ek-eyebrow ek-pill">Overview</p>
            <h2 className="ek-h2" style={{ color: "#2C3971" }}>{dev.overview.title}</h2>
            <p className="ek-lead" style={{ color: "#302B27" }}>{dev.overview.lead}</p>
            <p style={{ color: "#302B27" }}>{dev.overview.body}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a className="ek-btn ek-btn--navy" href="#enquire">Enquire about a home</a>
              <Link className="ek-btn ek-btn--secondary" href={routes.register}>Register Interest</Link>
            </div>
          </div>
          <div className="ek-frame" style={{ position: "relative" }}>
            <ImageSlot src={dev.overview.image.src} pos={dev.overview.image.pos} ratio="4/3.3" kind="render" label={dev.overview.image.label} alt={dev.overview.image.alt} radius="24px" />
            <div className="ek-float hide-sm" style={{ right: -24, bottom: 40 }}>
              <span className="ek-icon-wrap" style={{ width: 44, height: 44 }}><Icon name="heritage" size={22} /></span>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <strong style={{ color: "#2C3971", fontSize: 15 }}>Bhutanese detailing</strong>
                <span className="ek-small ek-muted">Timber frames, deep eaves</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 · HIGHLIGHTS */}
      {dev.highlights.length ? (
        <section id="highlights" className="ek-section on-navy ek-crescent" style={{ position: "relative", overflow: "hidden" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: 0 }}>
            <Image src={resolveSrc(dev.heroSlides[2]?.src ?? IMG.babesaV4)} alt="" fill sizes="100vw" style={{ objectFit: "cover", filter: "blur(8px) brightness(.45) saturate(.8)", transform: "scale(1.06)" }} />
          </div>
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "rgba(20,26,56,.72)" }} />
          <div className="ek-container" style={{ position: "relative", display: "flex", flexDirection: "column", gap: 48 }}>
            <div className="ek-split ek-split--top" style={{ alignItems: "end" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <p className="ek-eyebrow ek-pill">Highlights</p>
                <h2 className="ek-h2">Shaped by Bhutanese craft.</h2>
              </div>
              <p className="ek-lead">Built for Thimphu&apos;s seasons and for everyday family life, with traditional detailing approved by Thimphu Thromde.</p>
            </div>
            <div className="ek-grid-3" style={{ gap: 16 }}>
              {dev.highlights.map((h) => (
                <div key={h.t} className="ek-glass-card" style={{ padding: 28, display: "flex", flexDirection: "column", gap: 14, position: "relative" }}>
                  <span aria-hidden="true" style={{ position: "absolute", left: 28, top: 0, width: 36, height: 2, background: "#B5875A" }} />
                  <span style={{ width: 46, height: 46, borderRadius: 14, display: "grid", placeItems: "center", background: "rgba(181,135,90,.18)", color: "#E9D7BC" }}><Icon name={h.icon} size={22} /></span>
                  <h3 className="ek-h4" style={{ color: "#FFFFFF", fontSize: 19 }}>{h.t}</h3>
                  <p style={{ color: "#D5D9E8", fontSize: 15 }}>{h.d}</p>
                </div>
              ))}
            </div>
            <p className="ek-small" style={{ color: "#C8CDE0" }}>Images are architectural visualisations. Specifications as confirmed by Kaachi Estates for the {dev.name}.</p>
          </div>
        </section>
      ) : null}

      {/* 6 · GALLERY */}
      {dev.gallery.length ? <ProjectGallery gallery={dev.gallery} interiors={dev.interiorsGallery} /> : null}

      {/* 7 · HOMES & PLANS */}
      <ProjectHomes dev={{ name: dev.name, homesLead: dev.homesLead, homeStats: dev.homeStats, homeTypes: dev.homeTypes, floors: dev.floors, cutaways: dev.cutaways, principles: dev.principles }} />

      {/* 9 · SPECIFICATIONS */}
      {dev.specs.length ? (
        <section id="specs" className="ek-section ek-band-warm">
          <div className="ek-container ek-aside">
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <p className="ek-eyebrow ek-pill">Specifications</p>
              <h2 className="ek-h2" style={{ color: "#2C3971" }}>What goes into every home.</h2>
              <p className="ek-muted ek-small">Specifications as confirmed by Kaachi Estates for the {dev.name}. Named brands are those specified for this building.</p>
            </div>
            <Accordion defaultOpen={null} items={dev.specs.map((s, i) => ({ num: `0${i + 1}`, q: s.title, a: s.body }))} />
          </div>
        </section>
      ) : null}

      {/* 10 · LOCATION */}
      <section id="location" className="ek-section ek-band">
        <div className="ek-container ek-split" style={{ gridTemplateColumns: "minmax(0, 5fr) minmax(0, 7fr)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <p className="ek-eyebrow ek-pill">Location</p>
            <h2 className="ek-h2" style={{ color: "#2C3971" }}>{dev.location}.</h2>
            <p className="ek-muted">{dev.locationIntro}</p>
            {dev.nearby.length ? (
              <ul style={{ listStyle: "none", margin: 0, background: "#FFFFFF", borderRadius: 20, padding: "8px 24px" }}>
                {dev.nearby.map((n, i) => (
                  <li key={n.name} style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "16px 0", borderBottom: i < dev.nearby.length - 1 ? "1px solid #E6E8F1" : undefined }}>
                    <span style={{ display: "flex", gap: 12, alignItems: "center" }}><span style={{ color: "#2C3971" }}><Icon name={n.icon} size={20} /></span>{n.name}</span>
                    <strong style={{ color: "#2C3971", fontWeight: 500, whiteSpace: "nowrap" }}>{n.distance}</strong>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div style={{ position: "relative" }}>
            {dev.mapEmbedUrl ? (
              <iframe src={dev.mapEmbedUrl} title={`Map of ${dev.location}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" style={{ width: "100%", aspectRatio: "16/11", border: 0, borderRadius: 24 }} />
            ) : (
              <>
                <ImageSlot src={dev.locationImage.src} ratio="16/11" kind="stock" label={dev.locationImage.label ?? "Context"} alt={dev.locationImage.alt} radius="24px" />
                <div className="ek-float" style={{ left: "50%", top: "42%", transform: "translate(-50%, -50%)", flexDirection: "column", gap: 6, textAlign: "center" }}>
                  <span style={{ width: 44, height: 44, borderRadius: "50%", background: "#2C3971", color: "#F5F2EB", display: "grid", placeItems: "center" }}><Icon name="mappin" size={22} /></span>
                  <strong style={{ color: "#2C3971" }}>{dev.locality}</strong>
                  <span className="ek-small ek-muted">Exact location shared on enquiry</span>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 11 · FAQ */}
      {dev.faqs.length ? (
        <section id="faqs" className="ek-section ek-band">
          <div className="ek-container ek-aside">
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <p className="ek-eyebrow ek-pill">FAQs</p>
              <h2 className="ek-h2" style={{ color: "#2C3971" }}>About this development</h2>
              <Link className="ek-link" href={routes.faq}>All FAQs</Link>
            </div>
            <Accordion items={dev.faqs} />
          </div>
        </section>
      ) : null}

      {/* 12 · ENQUIRY */}
      <section id="enquire" className="ek-section on-navy ek-crescent">
        <div className="ek-container ek-split ek-split--top">
          <div style={{ display: "flex", flexDirection: "column", gap: 22, position: "sticky", top: 160 }}>
            <p className="ek-eyebrow ek-pill">Enquire</p>
            <h2 className="ek-h2">Ask about a home in {dev.locality}.</h2>
            <p className="ek-lead">Tell us a little about what you&apos;re looking for. A member of the Kaachi Estates team will reply using your preferred contact method.</p>
            <a className="ek-link" href={`mailto:${site.email}`}>Or email {site.email}</a>
          </div>
          <div className="ek-form-card" style={{ color: "#302B27" }}>
            <ProjectEnquiryForm development={dev.name} />
          </div>
        </div>
      </section>

      {/* 13 · RELATED */}
      <section className="ek-section--tight" aria-labelledby="rel-title">
        <div className="ek-container" style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <h2 id="rel-title" className="ek-h3" style={{ color: "#2C3971" }}>Before you decide</h2>
          <div className="ek-grid-3">
            {[
              [routes.buyingGuide, "Guide", "How buying with Kaachi Estates works", "Buying Guide"],
              [routes.nrb, "Overseas buyers", "Buying from abroad", "NRB Desk"],
              [routes.standard, "Quality", "How we intend to build", "The Kaachi Standard"],
            ].map(([href, eb, t, l]) => (
              <Link key={href} className="ek-card" href={href} style={{ padding: 28, gap: 12 }}>
                <span className="ek-eyebrow">{eb}</span>
                <h3 className="ek-h4" style={{ color: "#2C3971" }}>{t}</h3>
                <span className="ek-link" style={{ marginTop: "auto" }}>{l} <Arrow size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
