import type { Metadata } from "next";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | Kaachi Estates",
  description: "How Kaachi Estates collects, uses and protects the personal information you share through this website.",
  path: "/privacy-policy/",
});

export default function PrivacyPage() {
  return <LegalDocument doc="privacy" />;
}
