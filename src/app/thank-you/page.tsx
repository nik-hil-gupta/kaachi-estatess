import type { Metadata } from "next";
import Link from "next/link";
import { Img } from "@/components/ui/Img";
import { Icon } from "@/components/ui/Icon";
import { sx } from "@/lib/sx";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Thank You | Kaachi Estates",
  description: "Thank you for your interest in Kaachi Estates.",
  path: "/thank-you/",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <main id="main">
<section style={sx("padding: clamp(64px, 9vw, 128px) 0")}>
<div className="ek-container ek-split">
<div className="ek-reveal" style={sx("display: flex; flex-direction: column; gap: 24px; align-items: flex-start")}>
<span className="ek-icon-wrap" style={sx("width: 72px; height: 72px; background: #E2EEE7; border-color: #B5D2C2; color: #2F6B4F")}><Icon name="check" size={34} /></span>
<h1 className="ek-h1" style={sx("color: #2C3971")}>Thank you for your interest.</h1>
<p className="ek-lead">Your enquiry has been received. The Kaachi Estates team will follow up using the contact details you provided.</p>
<div style={sx("display: flex; flex-wrap: wrap; gap: 12px; padding-top: 8px")}><Link className="ek-btn ek-btn--primary" href="/">Return Home</Link><Link className="ek-btn ek-btn--secondary" href="/contact/">Contact Us</Link></div>
<div style={sx("display: flex; flex-direction: column; gap: 10px; padding-top: 24px; border-top: 1px solid #CFC8BA; width: 100%; max-width: 520px")}>
<p className="ek-eyebrow">While you wait</p>
<Link className="ek-link" href="/buying-guide/">Read the Buying Guide</Link>
<Link className="ek-link" href="/nrb-desk/">Buying from abroad? Visit the NRB Desk</Link>
</div>
</div>
<div className="ek-reveal-2" style={sx("background: #2C3971; padding: 24px 24px 0; display: flex; flex-direction: column; justify-content: flex-end")}>
<Img id="fd6325ff0354cab8194f576041b33519" alt="Evening architectural visualisation of the Babesa apartment building" style={sx("width: 100%; height: auto; display: block")} />
<span style={sx("font-size: 12px; color: #D5D9E8; padding: 10px 0 14px; text-align: right")}>Architectural visualisation · Babesa, Thimphu</span>
</div>
</div>
</section>
    </main>
  );
}
