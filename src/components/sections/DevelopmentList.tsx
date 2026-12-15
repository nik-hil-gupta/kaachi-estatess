"use client";

import Link from "next/link";
import { useState } from "react";
import { Arrow, Icon } from "@/components/ui/Icon";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { routes } from "@/config/navigation";
import { STAGE_LABEL, type Development, type Stage } from "@/lib/content/types";

export type DevCard = Pick<Development, "slug" | "name" | "location" | "stage" | "buildingType" | "cardSummary" | "homesSummary" | "areaRange" | "price" | "handover" | "cardImage">;

const dd = { margin: "2px 0 0", fontWeight: 500 } as const;

export function DevelopmentList({ items }: { items: DevCard[] }) {
  const [f, setF] = useState<"all" | Stage>("all");
  const stages = Array.from(new Set(items.map((d) => d.stage)));
  const chips: { key: "all" | Stage; label: string; count: number }[] = [
    { key: "all", label: "All", count: items.length },
    ...stages.map((s) => ({ key: s, label: STAGE_LABEL[s][0] + STAGE_LABEL[s].slice(1).toLowerCase(), count: items.filter((d) => d.stage === s).length })),
  ];
  const shown = f === "all" ? items : items.filter((d) => d.stage === f);
  const noun = items.length === 1 ? "development" : "developments";

  return (
    <>
      <section aria-label="Filter developments" style={{ borderTop: "1px solid #DED9CF", borderBottom: "1px solid #DED9CF", background: "#F6F7F9" }}>
        <div className="ek-container" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16, paddingBlock: 18 }}>
          <div role="group" aria-label="Project stage" style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {chips.map((c) => (
              <button key={c.key} type="button" className={"ek-chip" + (f === c.key ? " is-active" : "")} aria-pressed={f === c.key} onClick={() => setF(c.key)}>
                {c.label} <small>{c.count}</small>
              </button>
            ))}
          </div>
          <p className="ek-small ek-muted" aria-live="polite">
            Showing {shown.length} of {items.length} {noun}
          </p>
        </div>
      </section>

      <section className="ek-section--tight" aria-label="Development list">
        <div className="ek-container" style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {shown.length ? (
            shown.map((d) => {
              const href = `${routes.developments}${d.slug}/`;
              return (
                <article key={d.slug} className="ek-card" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(520px, 100%), 1fr))", background: "#FFFFFF" }}>
                  <Link href={href} className="ek-zoom ek-plain" aria-label={`View the ${d.name} development`} style={{ display: "block" }}>
                    <ImageSlot radius="0" src={d.cardImage.src} pos={d.cardImage.pos} ratio="4/3.4" kind="render" label={d.cardImage.label} alt={d.cardImage.alt} />
                  </Link>
                  <div style={{ padding: "clamp(28px, 4vw, 56px)", display: "flex", flexDirection: "column", gap: 22, justifyContent: "center" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                      <span className={`ek-badge ek-badge--${d.stage}`}>{STAGE_LABEL[d.stage]}</span>
                      <span className="ek-tag">{d.buildingType}</span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <h2 className="ek-h2" style={{ color: "#2C3971", fontSize: "clamp(28px, 2.8vw, 36px)" }}>{d.name}</h2>
                      <p style={{ display: "flex", gap: 8, alignItems: "center", color: "#696B70" }}>
                        <Icon name="mappin" size={18} />
                        {d.location}
                      </p>
                    </div>
                    <p className="ek-muted">{d.cardSummary}</p>
                    <dl style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "0 24px", margin: 0 }}>
                      <div style={{ padding: "14px 0", borderTop: "1px solid #DED9CF" }}><dt className="ek-small ek-muted">Home types</dt><dd style={dd}>{d.homesSummary}</dd></div>
                      <div style={{ padding: "14px 0", borderTop: "1px solid #DED9CF" }}><dt className="ek-small ek-muted">Area range</dt><dd style={dd}>{d.areaRange ?? "To be confirmed"}</dd></div>
                      <div style={{ padding: "14px 0", borderTop: "1px solid #DED9CF", borderBottom: "1px solid #DED9CF" }}><dt className="ek-small ek-muted">Price</dt><dd style={dd}>{d.price}</dd></div>
                      <div style={{ padding: "14px 0", borderTop: "1px solid #DED9CF", borderBottom: "1px solid #DED9CF" }}><dt className="ek-small ek-muted">Expected handover</dt><dd style={dd}>{d.handover}</dd></div>
                    </dl>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                      <Link className="ek-btn ek-btn--navy" href={href}>View Details <Arrow /></Link>
                      <Link className="ek-btn ek-btn--secondary" href={routes.register}>Register Interest</Link>
                    </div>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="ek-slot-block" style={{ textAlign: "center", padding: 48 }}>No developments at this stage yet.</div>
          )}
          <WhatsNext />
        </div>
      </section>
    </>
  );
}

function WhatsNext() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: 32, alignItems: "center", padding: "clamp(32px, 4vw, 48px)", border: "1px dashed #A88B63", background: "#FBF9F4" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <p className="ek-eyebrow ek-pill">What&apos;s next</p>
        <h2 className="ek-h3" style={{ color: "#2C3971" }}>Future developments will appear here as they are announced.</h2>
        <p className="ek-muted">Register once and we&apos;ll let you know when a new development is published — with its location, stage and the details we can confirm.</p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "flex-start" }}>
        <Link className="ek-btn ek-btn--primary" href={routes.register}>Register for Priority Updates</Link>
        <Link className="ek-btn ek-btn--secondary" href={routes.partner}>Have land? Partner with us</Link>
      </div>
    </div>
  );
}
