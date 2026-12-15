"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { NrbConsultForm } from "./EnquiryForms";

/** Approximate standard-time offsets, as in the approved design. */
export const ZONES = [
  { key: "syd", label: "Australia — Sydney / Melbourne", off: 11, name: "Sydney (AEDT, UTC+11)" },
  { key: "per", label: "Australia — Perth", off: 8, name: "Perth (AWST, UTC+8)" },
  { key: "dxb", label: "UAE / Oman", off: 4, name: "Gulf Standard Time (UTC+4)" },
  { key: "kwi", label: "Kuwait / Qatar / Saudi Arabia", off: 3, name: "Arabia Standard Time (UTC+3)" },
  { key: "ldn", label: "United Kingdom", off: 0, name: "London (GMT, UTC+0)" },
  { key: "nyc", label: "USA — East Coast", off: -5, name: "New York (EST, UTC−5)" },
  { key: "sfo", label: "USA — West Coast", off: -8, name: "California (PST, UTC−8)" },
] as const;

function convert(off: number) {
  let h = 10 - 6 + off;
  let day = "";
  if (h >= 24) { h -= 24; day = " next day"; } else if (h < 0) { h += 24; day = " previous day"; }
  const ap = h >= 12 ? "PM" : "AM";
  const k = h % 12 === 0 ? 12 : h % 12;
  return `${k}:00 ${ap}${day}`;
}

export function NrbConsult({ intro, hours }: { intro: React.ReactNode; hours: string }) {
  const [tz, setTz] = useState<string>("syd");
  const z = ZONES.find((x) => x.key === tz) ?? ZONES[0];
  return (
    <div className="ek-container ek-split ek-split--top">
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {intro}
        <div className="ek-form-card" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="ek-field">
            <label className="ek-label" htmlFor="tz">Where are you based?</label>
            <div className="ek-select">
              <select id="tz" className="ek-input" value={tz} onChange={(e) => setTz(e.target.value)}>
                {ZONES.map((o) => <option key={o.key} value={o.key}>{o.label}</option>)}
              </select>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 16, alignItems: "center", padding: 18, background: "#F6F7F9", borderRadius: 16 }} aria-live="polite">
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span className="ek-small ek-muted">10:00 in Bhutan</span>
              <strong style={{ fontFamily: "var(--serif)", fontSize: 22, color: "#2C3971" }}>Bhutan Time</strong>
              <span className="ek-small ek-muted">UTC+6</span>
            </div>
            <span style={{ color: "#8A6A43" }}><Icon name="clock" /></span>
            <div style={{ display: "flex", flexDirection: "column", gap: 2, textAlign: "right" }}>
              <span className="ek-small ek-muted">is about</span>
              <strong style={{ fontFamily: "var(--serif)", fontSize: 22, color: "#2C3971" }}>{convert(z.off)}</strong>
              <span className="ek-small ek-muted">{z.name}</span>
            </div>
          </div>
          <p className="ek-help">Approximate; daylight saving shifts some regions by an hour. Our hours are {hours}. Outside these hours, tell us your time zone and we will find a time that suits you.</p>
        </div>
      </div>
      <div className="ek-form-card" style={{ background: "#FFFFFF" }}>
        <NrbConsultForm zone={z.name} />
      </div>
    </div>
  );
}
