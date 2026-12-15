import type { Metadata } from "next";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Icon } from "@/components/ui/Icon";
import { sx } from "@/lib/sx";
import { RegisterInterestForm } from "@/components/forms/EnquiryForms";
import { JsonLd } from "@/lib/seo/jsonld";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Register Interest in New Homes in Bhutan | Kaachi Estates",
  description: "Register your interest in Kaachi Estates homes in Bhutan and receive priority updates on the Babesa Project and future developments.",
  path: "/register-interest/",
});

export default function RegisterPage() {
  return (
    <main id="main">
<JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Register Interest", path: "/register-interest/" }])} />
<section className="ek-pagehero" style={sx("padding: clamp(48px, 6vw, 88px) 0 clamp(72px, 9vw, 128px)")}>
<div className="ek-container ek-split ek-split--top" style={sx("grid-template-columns: minmax(0, 5fr) minmax(0, 6fr)")}>
<div style={sx("display: flex; flex-direction: column; gap: 26px; position: sticky; top: 120px")}>
<p className="ek-eyebrow ek-pill">Priority updates</p>
<h1 className="ek-h1 ek-reveal" style={sx("color: #2C3971")}>Be among the first to hear about Kaachi Estates homes.</h1>
<p className="ek-lead">Register your interest to receive relevant updates about upcoming residential developments.</p>
<ImageSlot radius="24px" src="ef12cc93bb7eb87033380d9656f99ea4" pos="center 35%" ratio="16/10" kind="render" label="Babesa apartment building" alt="Architectural visualisation of the Babesa apartment building" />
<ul style={sx("list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px")}>
<li style={sx("display: flex; gap: 12px")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Free, with no obligation to buy</li>
<li style={sx("display: flex; gap: 12px")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Only updates relevant to what you tell us</li>
<li style={sx("display: flex; gap: 12px")}><span style={sx("color: #8A6A43")}><Icon name="check" size={20} /></span>Unsubscribe whenever you like</li>
</ul>
</div>

<div className="ek-form-card">
<RegisterInterestForm />
</div>
</div>
</section>
    </main>
  );
}
