import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use | Kaachi Estates",
  description: "The terms that apply when you use the Kaachi Estates website, including project information, enquiries and payments.",
  path: "/terms/",
});

export default function TermsPage() {
  return <LegalDocument doc="terms" />;
}
