import type { Metadata } from "next";
import { sx } from "@/lib/sx";
import { DevelopmentList, type DevCard } from "@/components/sections/DevelopmentList";
import { getDevelopments } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Residential Developments in Bhutan | Kaachi Estates",
  description: "Explore Kaachi Estates residential developments in Bhutan, including the Babesa Project in Thimphu: 4 BHK flats and duplexes, handover expected April 2027.",
  path: "/developments/",
});

export default async function DevelopmentsPage() {
  const devs = await getDevelopments();
  const items: DevCard[] = devs.map(({ slug, name, location, stage, buildingType, cardSummary, homesSummary, areaRange, price, handover, cardImage }) => ({ slug, name, location, stage, buildingType, cardSummary, homesSummary, areaRange, price, handover, cardImage }));
  return (
    <main id="main">
<section className="ek-pagehero" style={sx("padding: clamp(48px, 6vw, 88px) 0 clamp(40px, 5vw, 64px)")}>
<div className="ek-container ek-split ek-split--top ek-reveal" style={sx("align-items: end")}>
<div style={sx("display: flex; flex-direction: column; gap: 24px")}>
<p className="ek-eyebrow ek-pill">Our developments</p>
<h1 className="ek-h1" style={sx("color: #2C3971")}>Homes planned around the way families live.</h1>
</div>
<p className="ek-lead">Each Kaachi Estates development is listed with its verified stage and the details we can confirm today. More information is added as it is approved — never before.</p>
</div>
</section>

<DevelopmentList items={items} />

<section className="ek-section" aria-labelledby="stages-title" style={sx("background: #F6F7F9; border-top: 1px solid #DED9CF")}>
<div className="ek-container ek-aside">
<div style={sx("display: flex; flex-direction: column; gap: 14px")}><p className="ek-eyebrow ek-pill">How we label stages</p><h2 id="stages-title" className="ek-h3" style={sx("color: #2C3971")}>Every badge reflects a verified stage.</h2></div>
<dl style={sx("margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 0 32px")}>
<div style={sx("display: flex; gap: 16px; align-items: baseline; padding: 16px 0; border-top: 1px solid #CFC8BA")}><dt style={sx("flex: none; width: 170px")}><span className="ek-badge ek-badge--planning">In Planning</span></dt><dd className="ek-muted ek-small" style={sx("margin: 0")}>Design and approvals underway</dd></div>
<div style={sx("display: flex; gap: 16px; align-items: baseline; padding: 16px 0; border-top: 1px solid #CFC8BA")}><dt style={sx("flex: none; width: 170px")}><span className="ek-badge ek-badge--upcoming">Upcoming</span></dt><dd className="ek-muted ek-small" style={sx("margin: 0")}>Announced, launching soon</dd></div>
<div style={sx("display: flex; gap: 16px; align-items: baseline; padding: 16px 0; border-top: 1px solid #CFC8BA")}><dt style={sx("flex: none; width: 170px")}><span className="ek-badge ek-badge--construction">Under Construction</span></dt><dd className="ek-muted ek-small" style={sx("margin: 0")}>Building work in progress</dd></div>
<div style={sx("display: flex; gap: 16px; align-items: baseline; padding: 16px 0; border-top: 1px solid #CFC8BA")}><dt style={sx("flex: none; width: 170px")}><span className="ek-badge ek-badge--nearing">Nearing Completion</span></dt><dd className="ek-muted ek-small" style={sx("margin: 0")}>Finishing and inspections</dd></div>
<div style={sx("display: flex; gap: 16px; align-items: baseline; padding: 16px 0; border-top: 1px solid #CFC8BA; border-bottom: 1px solid #CFC8BA")}><dt style={sx("flex: none; width: 170px")}><span className="ek-badge ek-badge--completed">Completed</span></dt><dd className="ek-muted ek-small" style={sx("margin: 0")}>Handed over to owners</dd></div>
</dl>
</div>
</section>
    </main>
  );
}
