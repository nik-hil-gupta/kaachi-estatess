export const routes = {
  home: "/",
  about: "/about/",
  standard: "/the-kaachi-standard/",
  developments: "/developments/",
  babesa: "/developments/babesa/",
  buyingGuide: "/buying-guide/",
  nrb: "/nrb-desk/",
  partner: "/partner-with-us/",
  blog: "/blog/",
  faq: "/faq/",
  contact: "/contact/",
  register: "/register-interest/",
  thankYou: "/thank-you/",
  privacy: "/privacy-policy/",
  terms: "/terms/",
  disclaimer: "/disclaimer/",
} as const;

export type NavKey = "home" | "about" | "standard" | "dev" | "guide" | "nrb" | "blog" | "partner" | "contact" | "none";

export type MenuLink = { label: string; desc: string; href: string };

export const menus: Record<"dev" | "guide" | "nrb", { menu: MenuLink[]; footLabel: string; footHref: string; mega?: boolean }> = {
  dev: {
    mega: true,
    menu: [
      { label: "All Developments", desc: "Every published Kaachi Estates development", href: routes.developments },
      { label: "Babesa, Thimphu", desc: "13 homes · 4 BHK flats and duplexes · handover April 2027", href: routes.babesa },
    ],
    footLabel: "Register for launch updates",
    footHref: routes.register,
  },
  guide: {
    menu: [
      { label: "Buying Process", desc: "Six stages from enquiry to handover", href: `${routes.buyingGuide}#process` },
      { label: "Financing & Home Loans", desc: "How payments and loans fit together", href: `${routes.buyingGuide}#finance` },
      { label: "Documentation", desc: "What to prepare and review", href: `${routes.buyingGuide}#documents` },
      { label: "FAQs", desc: "Answers to common questions", href: routes.faq },
    ],
    footLabel: "Talk to our team",
    footHref: routes.contact,
  },
  nrb: {
    menu: [
      { label: "Buying from Abroad", desc: "How the journey works from overseas", href: `${routes.nrb}#why` },
      { label: "Documentation", desc: "Documents overseas buyers usually need", href: `${routes.nrb}#documents` },
      { label: "Power of Attorney Guidance", desc: "When a family member acts for you", href: `${routes.nrb}#poa` },
      { label: "NRB Checklist", desc: "A home-buying checklist to read or keep", href: `${routes.nrb}#checklist` },
    ],
    footLabel: "Book a call in your time zone",
    footHref: `${routes.nrb}#consult`,
  },
};

export const mainNav: { key: NavKey; label: string; href: string }[] = [
  { key: "home", label: "Home", href: routes.home },
  { key: "about", label: "About", href: routes.about },
  { key: "standard", label: "The Kaachi Standard", href: routes.standard },
  { key: "dev", label: "Developments", href: routes.developments },
  { key: "guide", label: "Buying Guide", href: routes.buyingGuide },
  { key: "nrb", label: "NRB Desk", href: routes.nrb },
  { key: "blog", label: "Blog", href: routes.blog },
];

export const mobileExtra: { key: NavKey; label: string; href: string }[] = [
  { key: "partner", label: "Partner With Us", href: routes.partner },
  { key: "contact", label: "Contact", href: routes.contact },
];

export const megaLinks: MenuLink[] = [
  { label: "All developments", desc: "Current and upcoming", href: routes.developments },
  { label: "Babesa Project", desc: "Overview, progress and highlights", href: routes.babesa },
  { label: "Homes & floor plans", desc: "4 BHK flats and duplexes", href: `${routes.babesa}#homes` },
  { label: "Gallery & interiors", desc: "Visualisations of the building and homes", href: `${routes.babesa}#gallery` },
  { label: "Location", desc: "Babesa, south Thimphu", href: `${routes.babesa}#location` },
  { label: "Register interest", desc: "Hear first about new homes", href: routes.register },
];

export const footerGroups = [
  {
    key: "explore",
    title: "Explore",
    links: [
      { label: "Home", href: routes.home },
      { label: "About Kaachi Estates", href: routes.about },
      { label: "The Kaachi Standard", href: routes.standard },
      { label: "Developments", href: routes.developments },
      { label: "Babesa Project", href: routes.babesa },
      { label: "Blog", href: routes.blog },
    ],
  },
  {
    key: "home",
    title: "Homeownership",
    links: [
      { label: "Buying Guide", href: routes.buyingGuide },
      { label: "NRB & Overseas Buyers Desk", href: routes.nrb },
      { label: "FAQ", href: routes.faq },
      { label: "Register Interest", href: routes.register },
    ],
  },
  {
    key: "connect",
    title: "Connect",
    links: [
      { label: "Partner With Us", href: routes.partner },
      { label: "Contact", href: routes.contact },
    ],
  },
];

/** Map a pathname to the active nav key. */
export function navKeyFor(pathname: string): NavKey {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/the-kaachi-standard")) return "standard";
  if (pathname.startsWith("/developments")) return "dev";
  if (pathname.startsWith("/buying-guide") || pathname.startsWith("/faq")) return "guide";
  if (pathname.startsWith("/nrb-desk")) return "nrb";
  if (pathname.startsWith("/blog")) return "blog";
  if (pathname.startsWith("/partner-with-us")) return "partner";
  if (pathname.startsWith("/contact")) return "contact";
  return "none";
}
