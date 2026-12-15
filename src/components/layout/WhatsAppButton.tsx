"use client";

import { whatsappHref } from "@/config/site";
import { WhatsAppGlyph } from "@/components/ui/Icon";
import { track } from "@/lib/analytics/events";

export function WhatsAppButton() {
  const href = whatsappHref();
  if (!href) return null;
  return (
    <a className="ek-wa" href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with Kaachi Estates on WhatsApp" onClick={() => track("whatsapp_click", { location: "floating_button" })}>
      <WhatsAppGlyph />
      <span className="ek-wa-label">Chat with us</span>
    </a>
  );
}
