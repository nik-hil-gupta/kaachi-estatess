/**
 * Conversion event helper. Pushes to the GTM dataLayer and/or GA4 gtag when
 * those are configured (NEXT_PUBLIC_GTM_ID / NEXT_PUBLIC_GA4_ID). No-ops otherwise.
 * Never send personal data (names, emails, phone numbers) in event params.
 */
export type EventName =
  | "cta_click"
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "form_start"
  | "form_submit_success"
  | "form_submit_error"
  | "register_interest"
  | "project_enquiry"
  | "nrb_consultation"
  | "landowner_enquiry"
  | "checklist_request"
  | "contact_submit"
  | "gallery_open"
  | "floorplan_open";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: EventName, params: Params = {}): void {
  if (typeof window === "undefined") return;
  try {
    if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event, ...params });
    else if (typeof window.gtag === "function") window.gtag("event", event, params);
  } catch {
    /* analytics must never break the page */
  }
}
