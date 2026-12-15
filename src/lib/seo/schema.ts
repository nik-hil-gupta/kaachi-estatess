import { absoluteUrl, site, socialLinks } from "@/config/site";

/** Structured data limited to facts the client has supplied. No ratings, reviews or prices. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": absoluteUrl("/#organization"),
    name: site.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/images/53d8ebb96c296c0fa7ae45e10e3de3a6.png"),
    image: absoluteUrl("/images/619bbc6199c597db8cb7c88658c21d88.jpg"),
    email: site.email,
    ...(site.phone ? { telephone: `+${site.phone.digits}` } : {}),
    address: { "@type": "PostalAddress", addressLocality: "Paro", addressCountry: "BT" },
    areaServed: { "@type": "Country", name: "Bhutan" },
    ...(socialLinks.length ? { sameAs: socialLinks.map((s) => s.href) } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: site.name,
    url: absoluteUrl("/"),
    publisher: { "@id": absoluteUrl("/#organization") },
    inLanguage: "en",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
  };
}
