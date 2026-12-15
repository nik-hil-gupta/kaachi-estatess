"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { footerGroups, routes } from "@/config/navigation";
import { site, socialLinks, whatsappHref } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { track } from "@/lib/analytics/events";

const SOCIAL_LABEL: Record<string, string> = { facebook: "Facebook", instagram: "Instagram", youtube: "YouTube", linkedin: "LinkedIn" };

export function Footer({ year }: { year: number }) {
  const [narrow, setNarrow] = useState(false);
  const [wideTop, setWideTop] = useState(true);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 759.98px)");
    const mqTop = window.matchMedia("(min-width: 960px)");
    const sync = () => {
      setNarrow(mq.matches);
      setWideTop(mqTop.matches);
    };
    sync();
    mq.addEventListener("change", sync);
    mqTop.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      mqTop.removeEventListener("change", sync);
    };
  }, []);

  const wa = whatsappHref();
  const linkStyle = { color: "#F5F2EB", fontWeight: 400, fontSize: 15, display: "inline-flex", alignItems: "center", gap: 8 } as const;

  return (
    <footer className="on-navy" style={{ background: "#2C3971", color: "#F5F2EB", padding: "clamp(36px, 4.5vw, 56px) 0 18px", borderTop: "1px solid rgba(245,242,235,.15)" }}>
      <div className="ek-container" style={{ display: "flex", flexDirection: "column", gap: "clamp(22px, 3vw, 32px)" }}>
        <div style={{ display: "grid", gridTemplateColumns: wideTop ? "minmax(0, 1fr) minmax(0, 1.9fr)" : "minmax(0, 1fr)", gap: "24px 56px", alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Link href="/" aria-label="Kaachi Estates — home" style={{ display: "inline-flex", textDecoration: "none", alignSelf: "flex-start" }}>
              <Logo tone="dark" scale="md" />
            </Link>
            <p style={{ fontFamily: "var(--serif)", fontSize: 18, lineHeight: 1.35, fontWeight: 600, maxWidth: 300 }}>{site.tagline}</p>
            <p style={{ fontSize: 14.5, lineHeight: 1.55, color: "#D5D9E8", maxWidth: 340 }}>
              A Bhutanese residential developer building homes for families in Bhutan and Bhutanese living abroad.
            </p>
            {socialLinks.length > 0 ? (
              <ul aria-label="Social media" style={{ listStyle: "none", margin: 0, display: "flex", gap: 10, paddingTop: 4 }}>
                {socialLinks.map((s) => (
                  <li key={s.network}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" style={{ minWidth: 36, height: 36, padding: "0 12px", borderRadius: 999, display: "grid", placeItems: "center", color: "#F5F2EB", background: "rgba(245,242,235,.06)", border: "1px solid rgba(245,242,235,.28)", fontSize: 13 }}>
                      {SOCIAL_LABEL[s.network]}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: narrow ? "minmax(0, 1fr)" : "repeat(3, minmax(0, 1fr))", gap: "0 32px" }}>
            {footerGroups.map((g) => {
              const isOpen = open === g.key;
              const show = !narrow || isOpen;
              return (
                <nav key={g.key} aria-label={g.title} className={isOpen ? "is-open" : ""} style={{ display: "flex", flexDirection: "column", gap: 10, borderTop: narrow ? "1px solid rgba(245,242,235,.2)" : 0 }}>
                  {narrow ? (
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`f-${g.key}`}
                      onClick={() => setOpen(isOpen ? null : g.key)}
                      style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", minHeight: 48, background: "none", border: 0, color: "#F5F2EB", font: "500 12.5px/1 var(--sans)", letterSpacing: ".16em", textTransform: "uppercase", cursor: "pointer", padding: 0 }}
                    >
                      {g.title}
                      <span aria-hidden="true" style={{ fontSize: 18, lineHeight: 1, color: "#C9A97C" }}>
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                  ) : (
                    <h2 className="ek-eyebrow" style={{ fontSize: 11.5 }}>
                      {g.title}
                    </h2>
                  )}
                  <ul id={`f-${g.key}`} hidden={!show} style={{ listStyle: "none", margin: 0, padding: `0 0 ${narrow ? "12px" : "0"}`, display: "flex", flexDirection: "column", gap: 0 }}>
                    {g.links.map((l) => (
                      <li key={l.label}>
                        <Link className="ek-link" href={l.href} style={{ color: "#E6E8F1", fontWeight: 400, padding: "5px 0", fontSize: 15, display: "inline-block" }}>
                          {l.label}
                        </Link>
                      </li>
                    ))}
                    {g.key === "connect" ? (
                      <li>
                        <a className="ek-link" href={`mailto:${site.email}`} style={{ color: "#E6E8F1", fontWeight: 400, padding: "5px 0", fontSize: 15, display: "inline-block" }}>
                          Email us
                        </a>
                      </li>
                    ) : null}
                  </ul>
                </nav>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px 28px", padding: "16px 0", borderTop: "1px solid rgba(245,242,235,.18)", borderBottom: "1px solid rgba(245,242,235,.18)" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 28px" }}>
            <a href={`mailto:${site.email}`} className="ek-link" style={linkStyle} onClick={() => track("email_click", { location: "footer" })}>
              <span style={{ color: "#C9A97C" }}>
                <Icon name="mail" size={16} />
              </span>
              {site.email}
            </a>
            {site.phone ? (
              <a href={site.phone.href} className="ek-link" style={linkStyle} onClick={() => track("phone_click", { location: "footer" })}>
                <span style={{ color: "#C9A97C" }}>
                  <Icon name="phone" size={16} />
                </span>
                {site.phone.display}
              </a>
            ) : null}
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="ek-link" style={linkStyle} onClick={() => track("whatsapp_click", { location: "footer" })}>
                <span style={{ color: "#C9A97C" }}>
                  <WhatsAppGlyph size={16} />
                </span>
                WhatsApp
              </a>
            ) : null}
            <span style={{ color: "#D5D9E8", fontSize: 15, display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span style={{ color: "#C9A97C" }}>
                <Icon name="mappin" size={16} />
              </span>
              {site.office.shortLocation} · {site.office.hoursShort}
            </span>
          </div>
          <a href="#top" className="ek-backtop" style={{ minHeight: 38, fontSize: 13.5, textDecoration: "none" }}>
            Back to top
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </a>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "8px 24px", fontSize: 13, color: "#C8CDE0" }}>
          <span>
            © {year} {site.name} · We contact buyers only through the email and numbers above. Always confirm payment requests through these official channels.
          </span>
          <nav aria-label="Legal" style={{ display: "flex", flexWrap: "wrap", gap: "6px 20px" }}>
            <Link className="ek-link" href={routes.privacy} style={{ color: "#C8CDE0", fontWeight: 400 }}>
              Privacy Policy
            </Link>
            <Link className="ek-link" href={routes.terms} style={{ color: "#C8CDE0", fontWeight: 400 }}>
              Terms
            </Link>
            <Link className="ek-link" href={routes.disclaimer} style={{ color: "#C8CDE0", fontWeight: 400 }}>
              Disclaimer
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
