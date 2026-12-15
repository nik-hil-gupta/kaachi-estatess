import type { IconName } from "@/components/ui/Icon";

/** `src` is either an approved design asset id (see lib/img.ts) or an absolute URL (e.g. Sanity CDN). */
export type ImageRef = { src: string; alt: string; label?: string; pos?: string; fit?: "cover" | "contain"; bg?: string; kind?: "render" | "interior" | "context" };

export type Stage = "planning" | "upcoming" | "construction" | "nearing" | "completed";

export const STAGE_LABEL: Record<Stage, string> = {
  planning: "In Planning",
  upcoming: "Upcoming",
  construction: "Under Construction",
  nearing: "Nearing Completion",
  completed: "Completed",
};

export type HomeType = {
  tab: string;
  kind: string;
  name: string;
  total: string;
  count: string;
  layout: string;
  desc: string;
  rows: [string, string][];
  rooms: string[];
  interiors: { src: string; label: string }[];
  plans: { src: string; cap: string; area: string }[];
};

export type Floor = { tab: string; name: string; plan: string; units: [string, string][]; note: string };

export type Development = {
  slug: string;
  name: string;
  shortName: string;
  location: string;
  locality: string;
  city: string;
  stage: Stage;
  buildingType: string;
  progressPercent?: number;
  progressLabel: string;
  handover: string;
  approval?: string;
  price: string;
  homesSummary: string;
  areaRange?: string;
  cardSummary: string;
  heroTitle: string;
  heroText: string;
  heroSlides: ImageRef[];
  eveningImage?: ImageRef;
  cardImage: ImageRef;
  overview: { title: string; lead: string; body: string; image: ImageRef };
  highlights: { icon: IconName; t: string; d: string }[];
  gallery: ImageRef[];
  interiorsGallery: ImageRef[];
  homesLead?: string;
  homeStats: { k: string; v: string }[];
  homeTypes: HomeType[];
  floors: Floor[];
  cutaways: { src: string; label: string }[];
  principles: { icon: IconName; t: string }[];
  specs: { title: string; body: string }[];
  locationIntro: string;
  nearby: { icon: IconName; name: string; distance: string }[];
  locationImage: ImageRef;
  mapEmbedUrl?: string;
  faqs: { q: string; a: string }[];
  seo: { title: string; description: string };
};

export type FaqGroup = { id: string; title: string; items: { q: string; a: string; tbc?: boolean }[] };

export type PortableBlock = {
  _type: string;
  _key?: string;
  style?: string;
  listItem?: string;
  level?: number;
  children?: { _type: string; text?: string; marks?: string[] }[];
  markDefs?: { _key: string; _type: string; href?: string }[];
  asset?: { url?: string };
  alt?: string;
};

export type Category = { slug: string; title: string; description?: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category?: Category;
  author: { name: string; role?: string; bio?: string };
  publishedAt: string;
  updatedAt?: string;
  image?: ImageRef;
  body: PortableBlock[];
  related?: { slug: string; title: string; excerpt?: string; category?: Category; image?: ImageRef }[];
  seoTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  readingMinutes?: number;
};

export type PlannedGuide = { cat: string; title: string; desc: string; image: string; alt: string };
