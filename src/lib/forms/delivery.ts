import "server-only";
import { createHmac } from "node:crypto";
import { site } from "@/config/site";
import { FORM_LABEL, type FormKind } from "@/lib/validation/forms";

export type Submission = {
  form: FormKind;
  data: Record<string, unknown>;
  consentText: string;
  consentAt: string;
  page?: string;
  submittedAt: string;
};

export type DeliveryResult = { status: "sent" } | { status: "not_configured" } | { status: "error"; reason: string };

/** Which delivery channels are configured (env only — never exposed to the client). */
export function deliveryChannels() {
  return {
    resend: Boolean(process.env.RESEND_API_KEY && process.env.FORM_FROM_EMAIL),
    webhook: Boolean(process.env.FORM_WEBHOOK_URL),
  };
}

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

function summary(sub: Submission): { text: string; html: string } {
  const rows = Object.entries(sub.data).filter(([, v]) => v !== "" && v !== undefined && v !== null);
  const text = [
    `New ${FORM_LABEL[sub.form]} submission`,
    "",
    ...rows.map(([k, v]) => `${k}: ${String(v)}`),
    "",
    `Consent: "${sub.consentText}" (given ${sub.consentAt})`,
    sub.page ? `Page: ${sub.page}` : "",
  ].join("\n");
  const html = `<h2 style="font-family:Georgia,serif;color:#2C3971">New ${escapeHtml(FORM_LABEL[sub.form])} submission</h2><table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="color:#696B70;vertical-align:top">${escapeHtml(k)}</td><td>${escapeHtml(String(v)).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table><p style="font-family:Arial,sans-serif;font-size:12px;color:#696B70">Consent: “${escapeHtml(sub.consentText)}” — given ${escapeHtml(sub.consentAt)}${sub.page ? `<br>Page: ${escapeHtml(sub.page)}` : ""}</p>`;
  return { text, html };
}

async function sendResend(sub: Submission): Promise<boolean> {
  const { text, html } = summary(sub);
  const replyTo = typeof sub.data.email === "string" && sub.data.email ? sub.data.email : undefined;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.FORM_FROM_EMAIL,
      to: (process.env.FORM_TO_EMAIL || site.email).split(",").map((s) => s.trim()),
      subject: `[Website] ${FORM_LABEL[sub.form]}${typeof sub.data.name === "string" ? ` — ${sub.data.name}` : typeof sub.data.firstName === "string" ? ` — ${sub.data.firstName}` : ""}`,
      text,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) console.error("[forms] Resend responded", res.status);
  return res.ok;
}

async function sendWebhook(sub: Submission): Promise<boolean> {
  const body = JSON.stringify(sub);
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (process.env.FORM_WEBHOOK_SECRET) {
    headers["X-Kaachi-Signature"] = createHmac("sha256", process.env.FORM_WEBHOOK_SECRET).update(body).digest("hex");
  }
  const res = await fetch(process.env.FORM_WEBHOOK_URL as string, { method: "POST", headers, body, signal: AbortSignal.timeout(10_000) });
  if (!res.ok) console.error("[forms] Webhook responded", res.status);
  return res.ok;
}

/**
 * Delivers a submission to every configured channel. Success is reported only
 * when at least one channel confirms with a 2xx response.
 */
export async function deliver(sub: Submission): Promise<DeliveryResult> {
  const ch = deliveryChannels();
  const jobs: Promise<boolean>[] = [];
  if (ch.resend) jobs.push(sendResend(sub).catch((e) => (console.error("[forms] Resend failed", e), false)));
  if (ch.webhook) jobs.push(sendWebhook(sub).catch((e) => (console.error("[forms] Webhook failed", e), false)));
  if (jobs.length === 0) return { status: "not_configured" };
  const results = await Promise.all(jobs);
  return results.some(Boolean) ? { status: "sent" } : { status: "error", reason: "delivery_failed" };
}
