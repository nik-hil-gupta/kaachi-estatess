import type { Metadata, Viewport } from "next";
import { Jomolhari, Jost, Source_Serif_4 } from "next/font/google";
import { cacheLife } from "next/cache";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Motion } from "@/components/layout/Motion";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Analytics } from "@/components/layout/Analytics";
import { JsonLd } from "@/lib/seo/jsonld";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo/schema";
import { site } from "@/config/site";

const serif = Source_Serif_4({ subsets: ["latin"], axes: ["opsz"], variable: "--font-source-serif", display: "swap" });
const sans = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });
const dz = Jomolhari({ subsets: ["tibetan"], weight: "400", variable: "--font-jomolhari", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Kaachi Estates | Homes in Bhutan, built to be passed down", template: "%s" },
  description: site.description,
  applicationName: site.name,
  robots: site.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: "website", siteName: site.name, locale: "en_GB", images: [{ url: "/images/619bbc6199c597db8cb7c88658c21d88.jpg", width: 1600, height: 900, alt: "Architectural visualisation of the Babesa Project by Kaachi Estates" }] },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.ico" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#2C3971", width: "device-width", initialScale: 1 };

async function copyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const year = await copyrightYear();
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${dz.variable}`}>
      <body>
        <div id="top" style={{ background: "#FFFFFF", color: "#302B27", fontFamily: "var(--sans)" }}>
          <a className="ek-skip" href="#main">
            Skip to content
          </a>
          <div style={{ position: "sticky", top: 0, zIndex: 50 }}>
            <Header />
          </div>
          {children}
          <Footer year={year} />
        </div>
        <WhatsAppButton />
        <Motion />
        <Analytics />
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      </body>
    </html>
  );
}
