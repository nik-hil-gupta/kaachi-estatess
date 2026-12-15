import type { Metadata } from "next";
import Link from "next/link";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { sx } from "@/lib/sx";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Kaachi Estates" },
  description: "The page you were looking for could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main">
<section style={sx("position: relative; overflow: hidden")}>
<div className="ek-split" style={sx("gap: 0; align-items: stretch")}>
<div style={sx("display: flex; flex-direction: column; justify-content: center; gap: 24px; padding: clamp(56px, 8vw, 128px) clamp(20px, 4vw, 64px) clamp(56px, 8vw, 128px) max(clamp(20px, 4vw, 48px), calc((100vw - 1280px) / 2 + 48px))")}>
<p className="ek-eyebrow">Error 404</p>
<h1 className="ek-h1 ek-reveal" style={sx("color: #2C3971")}>This page seems to have taken a different route.</h1>
<p className="ek-lead">The link may be old, or the page may have moved. These will get you back on the path.</p>
<div style={sx("display: flex; flex-wrap: wrap; gap: 12px; padding-top: 8px")}>
<Link className="ek-btn ek-btn--primary" href="/">Return Home</Link>
<Link className="ek-btn ek-btn--secondary" href="/developments/">Explore Developments</Link>
<Link className="ek-btn ek-btn--secondary" href="/contact/">Contact</Link>
</div>
</div>
<div style={sx("position: relative")}>
<ImageSlot src="5589e55cd8f684e4b7094f6c2860c1fb" ratio="4/3.2" kind="stock" label="Thimphu valley" alt="Clouds over the mountains around Thimphu" />
<span aria-hidden="true" style={sx("position: absolute; right: 32px; top: 24px; font-family: 'Source Serif 4', Georgia, serif; font-weight: 600; font-size: clamp(96px, 12vw, 180px); line-height: 1; color: rgba(255,255,255,.9)")}>404</span>
</div>
</div>
</section>
    </main>
  );
}
