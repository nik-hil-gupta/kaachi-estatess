import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Disclaimer | Kaachi Estates",
  description: "What the information on the Kaachi Estates website is, and is not — images, project details, prices, and financial or legal matters.",
  path: "/disclaimer/",
});

export default function DisclaimerPage() {
  return <LegalDocument doc="disclaimer" />;
}
