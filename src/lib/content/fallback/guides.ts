import type { PlannedGuide } from "../types";
import { IMG } from "@/lib/img";

/**
 * Guides planned in the approved design. They are shown as "publishing soon"
 * topics only — they are NOT published as placeholder articles.
 */
export const plannedGuides: PlannedGuide[] = [
  { cat: "Home Buying", title: "Buying a Home in Bhutan: Understanding the Process", desc: "The stages from first enquiry to registration, and what to prepare for each.", image: IMG.thimphuHills, alt: "Homes and apartment buildings on the hillsides of Thimphu" },
  { cat: "NRB Homeownership", title: "A Guide for Bhutanese Living Abroad", desc: "Phone consultations, family visits and documents for overseas buyers.", image: IMG.thimphuClouds, alt: "Clouds over the mountains surrounding the Thimphu valley" },
  { cat: "Home Buying", title: "Understanding Home Loans and Property Documentation", desc: "How housing loans, milestone payments and agreements fit together.", image: IMG.paroFields, alt: "Golden rice fields in Paro with a dzong and mountains beyond" },
];

export const blogCategories = [
  { slug: "home-buying", title: "Home Buying" },
  { slug: "nrb-homeownership", title: "NRB Homeownership" },
  { slug: "construction-and-quality", title: "Construction and Quality" },
  { slug: "bhutan-real-estate", title: "Bhutan Real Estate" },
  { slug: "homeownership-guidance", title: "Homeownership Guidance" },
];
