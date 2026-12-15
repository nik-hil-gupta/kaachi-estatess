import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";

/**
 * Sanity webhook → on-demand revalidation.
 * Configure a GROQ-powered webhook in Sanity (POST, projection `{_type}`) pointing at
 * https://<domain>/api/revalidate/ with the secret set to SANITY_REVALIDATE_SECRET.
 */
const ALLOWED = new Set(["development", "faqGroup", "post", "category", "person"]);

function validSignature(body: string, header: string | null, secret: string): boolean {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.trim().split("=") as [string, string]));
  const t = parts.t;
  const v1 = parts.v1;
  if (!t || !v1) return false;
  if (Math.abs(Date.now() - Number(t)) > 5 * 60 * 1000) return false; // replay window
  const expected = createHmac("sha256", secret).update(`${t}.${body}`).digest("base64url");
  const a = Buffer.from(expected);
  const b = Buffer.from(v1);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ ok: false, error: "Revalidation is not configured." }, { status: 501 });
  const body = await req.text();
  if (!validSignature(body, req.headers.get("sanity-webhook-signature"), secret)) {
    return Response.json({ ok: false, error: "Invalid signature." }, { status: 401 });
  }
  let type = "";
  try {
    type = String((JSON.parse(body) as { _type?: string })._type ?? "");
  } catch {
    /* ignore */
  }
  if (type && ALLOWED.has(type)) revalidateTag(type, "max");
  revalidateTag("sanity", "max");
  return Response.json({ ok: true, revalidated: type || "sanity" });
}
