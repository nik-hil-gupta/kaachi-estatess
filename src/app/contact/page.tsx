import type { Metadata } from "next";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Icon } from "@/components/ui/Icon";
import { site, whatsappHref } from "@/config/site";
import { sx } from "@/lib/sx";
import { ContactForm } from "@/components/forms/EnquiryForms";
import { JsonLd } from "@/lib/seo/jsonld";
import { breadcrumbJsonLd } from "@/lib/seo/schema";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact Kaachi Estates | New Homes in Thimphu, Bhutan",
  description: `Contact Kaachi Estates about buying a home, the Babesa Project, buying from abroad or a landowner partnership. Email ${site.email}.`,
  path: "/contact/",
});

export default function ContactPage() {
  const wa = whatsappHref();
  return (
    <main id="main">
<JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact/" }])} />
<section className="ek-pagehero" style={sx("padding: clamp(48px, 6vw, 88px) 0 clamp(56px, 7vw, 96px)")}>
<div className="ek-container ek-split ek-split--top">
<div style={sx("display: flex; flex-direction: column; gap: 28px")}>
<p className="ek-eyebrow ek-pill">Contact</p>
<h1 className="ek-h1 ek-reveal" style={sx("color: #2C3971")}>Talk to a real person at Kaachi Estates.</h1>
<p className="ek-lead">Whether you&apos;re buying in Bhutan or from abroad, or have land to discuss, write to us and our team will reply.</p>
<dl style={sx("margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 0 32px; border-top: 1.5px solid #2C3971")}>
<div style={sx("padding: 22px 0; border-bottom: 1px solid #CFC8BA; display: flex; gap: 16px")}><span style={sx("color: #2C3971")}><Icon name="mail" /></span><div><dt className="ek-small ek-muted">Email</dt><dd style={sx("margin: 4px 0 0")}><a className="ek-link" href={`mailto:${site.email}`} style={sx("font-size: 17px")}>{site.email}</a></dd></div></div>
{site.phone ? <div style={sx("padding: 22px 0; border-bottom: 1px solid #CFC8BA; display: flex; gap: 16px")}><span style={sx("color: #2C3971")}><Icon name="phone" /></span><div><dt className="ek-small ek-muted">Phone</dt><dd style={sx("margin: 4px 0 0")}><a className="ek-link" href={site.phone.href} style={sx("font-size: 17px")}>{site.phone.display}</a></dd></div></div> : null}
{wa && site.whatsapp ? <div style={sx("padding: 22px 0; border-bottom: 1px solid #CFC8BA; display: flex; gap: 16px")}><span style={sx("color: #2C3971")}><Icon name="chat" /></span><div><dt className="ek-small ek-muted">WhatsApp</dt><dd style={sx("margin: 4px 0 0")}><a className="ek-link" href={wa} target="_blank" rel="noopener noreferrer" style={sx("font-size: 17px")}>{site.whatsapp.display}</a></dd></div></div> : null}
<div style={sx("padding: 22px 0; border-bottom: 1px solid #CFC8BA; display: flex; gap: 16px")}><span style={sx("color: #2C3971")}><Icon name="mappin" /></span><div><dt className="ek-small ek-muted">Office</dt><dd style={sx("margin: 4px 0 0")}><span style={sx("font-size: 17px")}>{site.office.address}</span></dd></div></div>
<div style={sx("padding: 22px 0; border-bottom: 1px solid #CFC8BA; display: flex; gap: 16px")}><span style={sx("color: #2C3971")}><Icon name="clock" /></span><div><dt className="ek-small ek-muted">Office hours</dt><dd style={sx("margin: 4px 0 0; font-size: 17px")}>{site.office.hours}</dd></div></div>
</dl>
</div>

<div className="ek-form-card">
<ContactForm />
</div>
</div>
</section>

<section className="ek-section--tight" style={sx("background: #F6F7F9; border-top: 1px solid #DED9CF")}>
<div className="ek-container" style={sx("display: grid; grid-template-columns: repeat(auto-fit, minmax(min(460px, 100%), 1fr)); gap: 24px")}>
{site.office.mapEmbedUrl ? (
<iframe src={site.office.mapEmbedUrl} title="Kaachi Estates office location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" style={sx("width: 100%; aspect-ratio: 16/10; border: 1px solid #CFC8BA")} />
) : (
<div style={sx("aspect-ratio: 16/10; position: relative; overflow: hidden; border: 1px solid #CFC8BA")}>
<ImageSlot src="488c073cba42229605f29593f5f60a35" ratio="16/10" kind="stock" label="Thimphu" alt="Thimphu town among forested hills" chip={false} />
<div style={sx("position: absolute; inset: 0; background: rgba(44,57,113,.55); display: grid; place-items: center; text-align: center; padding: 24px")}><div style={sx("display: flex; flex-direction: column; gap: 10px; align-items: center; color: #F5F2EB")}><Icon name="mappin" size={36} /><strong style={sx("font-size: 18px")}>Kaachi Estates · {site.office.shortLocation}</strong><span style={sx("font-size: 14px")}>{site.office.address}</span></div></div>
</div>
)}
<div className="on-navy" style={sx("padding: clamp(28px, 4vw, 48px); display: flex; flex-direction: column; gap: 18px; justify-content: center")}>
<span className="ek-icon-wrap"><Icon name="shield" /></span>
<p className="ek-eyebrow ek-pill">Official communication</p>
<h2 className="ek-h3">Protect yourself from fraud.</h2>
<p style={sx("color: #D5D9E8")}>Kaachi Estates contacts buyers only through the email address and numbers published on this page. If you receive a request for payment, confirm it with us through these official channels before transferring any money.</p>
<p className="ek-small" style={sx("color: #D5D9E8")}>Suspicious message? Forward it to <a className="ek-link" href={`mailto:${site.email}`}>{site.email}</a>.</p>
</div>
</div>
</section>
    </main>
  );
}
