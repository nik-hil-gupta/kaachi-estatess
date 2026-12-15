import { z } from "zod";

/** Shared (client + server) validation for every enquiry form. */

const trimmed = (max: number) => z.string().trim().max(max, `Please keep this under ${max} characters.`);
const optionalText = (max: number) => trimmed(max).optional().default("");
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^[+()\-\s\d]{6,20}$/;
const consent = z.boolean().refine((v) => v === true, { message: "Please confirm so we can contact you." });

export const COUNTRY_CODES = ["+975", "+61", "+971", "+965", "+974", "+966", "+1", "+44", "+91"] as const;

/** Anti-spam fields present on every form (validated server-side only). */
export const spamFields = {
  website: z.string().max(200).optional().default(""), // honeypot – must stay empty
  startedAt: z.coerce.number().optional().default(0), // time-trap
};

export const registerSchema = z
  .object({
    name: trimmed(120).min(1, "Please enter your name."),
    cc: z.enum(COUNTRY_CODES).default("+975"),
    phone: optionalText(20).refine((v) => !v || phoneRe.test(v), "That phone number doesn't look right."),
    email: optionalText(160).refine((v) => !v || emailRe.test(v), "That email address doesn't look right."),
    country: optionalText(60),
    location: optionalText(60),
    propertyType: z.enum(["apartment", "house", "open"]).default("open"),
    method: z.enum(["whatsapp", "phone", "email"]).default("whatsapp"),
    message: optionalText(2000),
    consent,
  })
  .refine((d) => Boolean(d.phone || d.email), { path: ["phone"], message: "Please add a phone number or email so we can reach you." });

export const projectEnquirySchema = z.object({
  name: trimmed(120).min(1, "Please enter your name."),
  contact: trimmed(160)
    .min(1, "Please add a phone number or email so we can reply.")
    .refine((v) => emailRe.test(v) || phoneRe.test(v), "Please enter a valid phone number (with country code) or email."),
  message: optionalText(2000),
  development: optionalText(80),
  consent,
});

export const contactSchema = z.object({
  name: trimmed(120).min(1, "Please enter your name."),
  email: trimmed(160).regex(emailRe, "Please enter a valid email address."),
  phone: optionalText(20).refine((v) => !v || phoneRe.test(v), "That phone number doesn't look right."),
  topic: z.enum(["buy", "nrb", "babesa", "land", "other"]).default("buy"),
  message: trimmed(3000).min(1, "Please write a short message."),
  consent: z.boolean().refine((v) => v === true, { message: "Please confirm so we can reply." }),
});

export const nrbConsultSchema = z.object({
  name: trimmed(120).min(1, "Please enter your name."),
  email: trimmed(160).regex(emailRe, "Please enter a valid email address."),
  zone: optionalText(80),
  time: z.enum(["morning", "afternoon", "evening"]).default("evening"),
  consent,
});

export const landownerSchema = z
  .object({
    name: trimmed(120).min(1, "Please enter your name."),
    cc: z.enum(COUNTRY_CODES).default("+975"),
    phone: optionalText(20).refine((v) => !v || phoneRe.test(v), "That phone number doesn't look right."),
    email: optionalText(160).refine((v) => !v || emailRe.test(v), "That email address doesn't look right."),
    location: trimmed(160).min(1, "Please tell us roughly where the land is."),
    size: optionalText(80),
    meet: z.enum(["person", "phone", "whatsapp"]).default("person"),
    message: optionalText(2000),
    consent,
  })
  .refine((d) => Boolean(d.phone || d.email), { path: ["phone"], message: "Please add a phone number or an email below." });

export const checklistSchema = z.object({
  firstName: trimmed(80).min(1, "Please enter your first name."),
  email: trimmed(160).regex(emailRe, "Please enter a valid email address."),
  country: optionalText(60),
  consent: z.boolean().refine((v) => v === true, { message: "Please confirm so we can email you." }),
});

export const formSchemas = {
  register: registerSchema,
  project: projectEnquirySchema,
  contact: contactSchema,
  nrb: nrbConsultSchema,
  landowner: landownerSchema,
  checklist: checklistSchema,
} as const;

export type FormKind = keyof typeof formSchemas;

export type RegisterInput = z.input<typeof registerSchema>;
export type ProjectEnquiryInput = z.input<typeof projectEnquirySchema>;
export type ContactInput = z.input<typeof contactSchema>;
export type NrbConsultInput = z.input<typeof nrbConsultSchema>;
export type LandownerInput = z.input<typeof landownerSchema>;
export type ChecklistInput = z.input<typeof checklistSchema>;

/** Exact consent wording shown next to each form — stored with every submission. */
export const CONSENT_TEXT: Record<FormKind, string> = {
  register: "I agree that Kaachi Estates may contact me about its residential developments using the details above. I can withdraw at any time.",
  project: "I agree that Kaachi Estates may contact me about this enquiry, as described in the Privacy Policy.",
  contact: "I agree that Kaachi Estates may use these details to respond to me, as described in the Privacy Policy.",
  nrb: "I agree that Kaachi Estates may contact me about this request, as described in the Privacy Policy.",
  landowner: "I agree that Kaachi Estates may contact me about a possible partnership, as described in the Privacy Policy.",
  checklist: "Email me the checklist and occasional updates. I can unsubscribe at any time.",
};

export const FORM_LABEL: Record<FormKind, string> = {
  register: "Register Interest",
  project: "Project Enquiry",
  contact: "Contact",
  nrb: "NRB Consultation",
  landowner: "Landowner Partnership",
  checklist: "NRB Checklist Request",
};
