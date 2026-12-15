"use client";

import { useId, useState, type ReactNode } from "react";

export type AccordionItem = { q: string; a: ReactNode; num?: string; tbc?: boolean };

/** Accessible accordion matching the design's .ek-acc pattern. Content stays in the DOM for search engines. */
export function Accordion({ items, defaultOpen = 0 }: { items: AccordionItem[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();
  return (
    <div>
      {items.map((it, i) => {
        const isOpen = open === i;
        const btnId = `${base}-b${i}`;
        const panelId = `${base}-p${i}`;
        return (
          <div key={i} className={`ek-acc${isOpen ? " is-open" : ""}`}>
            <h3 style={{ margin: 0, font: "inherit" }}>
              <button type="button" id={btnId} className="ek-acc-btn" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? null : i)}>
                {it.num ? (
                  <span style={{ display: "flex", gap: 16, alignItems: "center" }}>
                    <span style={{ color: "#8A6A43" }}>{it.num}</span>
                    {it.q}
                  </span>
                ) : (
                  it.q
                )}
                <span className="ek-acc-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} className="ek-acc-body" hidden={!isOpen}>
              {it.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
