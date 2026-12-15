"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { CONSENT_TEXT, formSchemas, spamFields, type FormKind } from "@/lib/validation/forms";
import { deliver } from "./delivery";
import { rateLimit } from "./rate-limit";

export type FormResult =
  | { ok: true; status: "sent" }
  | { ok: false; status: "invalid"; fieldErrors: Record<string, string> }
  | { ok: false; status: "not_configured" | "error" | "rate_limited" | "spam" };

const spamSchema = z.object(spamFields);

/**
 * Single server entry point for all six forms. Validates on the server
 * (never trusting the client), filters spam, rate-limits, then delivers.
 */
export async function submitForm(kind: FormKind, input: unknown, page?: string): Promise<FormResult> {
  const schema = formSchemas[kind];
  if (!schema || typeof input !== "object" || input === null) return { ok: false, status: "error" };

  const spam = spamSchema.safeParse(input);
  if (!spam.success || spam.data.website) return { ok: false, status: "spam" };
  if (spam.data.startedAt && Date.now() - spam.data.startedAt < 2500) return { ok: false, status: "spam" };

  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { ok: false, status: "invalid", fieldErrors };
  }

  const h = await headers();
  const ip = (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (!rateLimit(`${kind}:${ip}`)) return { ok: false, status: "rate_limited" };

  const now = new Date().toISOString();
  const data = { ...(parsed.data as Record<string, unknown>) };
  delete data.consent;
  const safePage = typeof page === "string" && page.startsWith("/") ? page.slice(0, 200) : undefined;

  const result = await deliver({ form: kind, data, consentText: CONSENT_TEXT[kind], consentAt: now, page: safePage, submittedAt: now });
  if (result.status === "sent") return { ok: true, status: "sent" };
  if (result.status === "not_configured") {
    console.warn(`[forms] ${kind} submission received but no delivery channel is configured — it was NOT delivered.`);
    return { ok: false, status: "not_configured" };
  }
  return { ok: false, status: "error" };
}
