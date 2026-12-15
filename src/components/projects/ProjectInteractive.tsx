"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { CloseIcon, Icon } from "@/components/ui/Icon";
import { routes } from "@/config/navigation";
import { track } from "@/lib/analytics/events";
import type { Development, ImageRef } from "@/lib/content/types";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { img, resolveSrc } from "@/lib/img";

const ChevL = ({ s = 18 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
const ChevR = ({ s = 18 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

/* ---------- Accessible overlay (lightbox / plan viewer) ---------- */
function Overlay({ label, onClose, onPrev, onNext, children }: { label: string; onClose: () => void; onPrev?: () => void; onNext?: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && onPrev) onPrev();
      else if (e.key === "ArrowRight" && onNext) onNext();
      else if (e.key === "Tab" && ref.current) {
        const f = Array.from(ref.current.querySelectorAll<HTMLElement>("button, a[href]"));
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus();
    };
  }, [onClose, onPrev, onNext]);
  return (
    <div ref={ref} className="ek-overlay" role="dialog" aria-modal="true" aria-label={label} onClick={(e) => e.target === e.currentTarget && onClose()}>
      {children}
    </div>
  );
}

/* ---------- 1 · Hero: slider + day / evening ---------- */
export function ProjectHero({ dev, children }: { dev: Pick<Development, "heroSlides" | "eveningImage">; children: ReactNode }) {
  const slides = dev.heroSlides;
  const [i, setI] = useState(0);
  const [eve, setEve] = useState(false);
  const reduced = useReducedMotion();
  const n = slides.length;
  useEffect(() => {
    if (reduced || eve || n < 2) return;
    const t = setInterval(() => setI((k) => (k + 1) % n), 6500);
    return () => clearInterval(t);
  }, [reduced, eve, n]);
  const slide = slides[i % Math.max(n, 1)];
  const label = eve ? dev.eveningImage?.label ?? "Evening view" : slide?.label;

  return (
    <section className="ek-phero" aria-label="Development introduction">
      <div className="ek-phero-media">
        {!eve || !dev.eveningImage ? (
          slides.map((s, k) => (
            <Image key={s.src} src={resolveSrc(s.src)} alt={k === i ? s.alt : ""} aria-hidden={k !== i} fill priority={k === 0} sizes="100vw" style={{ objectFit: "cover", objectPosition: s.pos, opacity: k === i ? 1 : 0, transition: "opacity 1s ease" }} />
          ))
        ) : (
          <>
            <div style={{ position: "absolute", inset: 0, background: "#121734" }} />
            <Image src={resolveSrc(dev.eveningImage.src)} alt={dev.eveningImage.alt} fill sizes="100vw" style={{ objectFit: "contain", objectPosition: "88% 100%", padding: "110px 3% 0 34%", boxSizing: "border-box" }} />
          </>
        )}
      </div>
      <div className="ek-phero-scrim" />
      {dev.eveningImage ? (
        <div className="ek-glass ek-toggle" role="group" aria-label="Lighting" style={{ position: "absolute", zIndex: 3, right: "clamp(20px, 4vw, 48px)", top: 112 }}>
          <button type="button" className={eve ? "" : "is-active"} aria-pressed={!eve} onClick={() => setEve(false)}>Day</button>
          <button type="button" className={eve ? "is-active" : ""} aria-pressed={eve} onClick={() => setEve(true)}>Evening</button>
        </div>
      ) : null}
      {children}
      <div className="ek-phero-ctrl" style={{ position: "absolute", zIndex: 3, right: "clamp(20px, 4vw, 48px)", bottom: 104, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 12, color: "#F5F2EB" }}>
        {!eve && n > 1 ? (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontFamily: "var(--serif)", fontSize: 20 }}>{`0${i + 1}`}</span>
              <span style={{ opacity: 0.6 }}>/ {`0${n}`}</span>
              <button type="button" className="ek-icon-btn" aria-label="Previous view" onClick={() => setI((i - 1 + n) % n)}><ChevL /></button>
              <button type="button" className="ek-icon-btn" aria-label="Next view" onClick={() => setI((i + 1) % n)}><ChevR /></button>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {slides.map((s, k) => (
                <button key={s.src} type="button" aria-label={`Show ${s.label ?? `view ${k + 1}`}`} aria-current={k === i} onClick={() => setI(k)} style={{ width: k === i ? 28 : 10, height: 4, border: 0, padding: 0, borderRadius: 4, background: k === i ? "#F5F2EB" : "rgba(245,242,235,.45)", cursor: "pointer", transition: "width .3s" }} />
              ))}
            </div>
          </>
        ) : null}
        <span className="ek-glass ek-phero-cap" style={{ padding: "7px 14px", fontSize: 12, color: "#F5F2EB" }}>Architectural visualisation · {label}</span>
      </div>
    </section>
  );
}

/* ---------- Sticky sub-navigation with active section ---------- */
export function ProjectSubnav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    const els = items.map((it) => document.getElementById(it.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-140px 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  return (
    <div style={{ position: "sticky", top: 76, zIndex: 40, padding: "18px 0 0" }}>
      <nav aria-label="On this page" className="ek-container" style={{ display: "flex", justifyContent: "center" }}>
        <div className="ek-subnav" style={{ display: "inline-flex", gap: 2, padding: 6, maxWidth: "100%", overflowX: "auto", background: "rgba(255,255,255,.92)", border: "1px solid #DED9CF", borderRadius: 999, boxShadow: "0 14px 30px -20px rgba(44,57,113,.4)", backdropFilter: "blur(8px)" }}>
          {items.map((it) => (
            <a key={it.id} href={`#${it.id}`} className={active === it.id ? "is-active" : undefined} aria-current={active === it.id ? "location" : undefined}>
              {it.label}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}

/* ---------- 6 · Gallery (bento + lightbox) ---------- */
const BENTO_A = ["b-big", "", "", "b-wide", "b-wide", "b-wide"];
const BENTO_B = ["b-big", "", "", "b-wide", "", ""];

function BentoButton({ g, cls, k, onOpen }: { g: ImageRef; cls: string; k: number; onOpen: (k: number) => void }) {
  return (
    <button type="button" onClick={() => onOpen(k)} aria-label={`Open image ${k + 1}: ${g.label ?? g.alt}`} className={cls} style={{ padding: 0, border: 0, cursor: "zoom-in", background: g.bg ?? "#E8E3D8" }}>
      <span className="ek-zoom" style={{ position: "absolute", inset: 0, display: "block" }}>
        <Image src={resolveSrc(g.src)} alt={g.alt} fill sizes={cls === "b-big" ? "(max-width: 860px) 100vw, 50vw" : "(max-width: 860px) 100vw, 33vw"} style={{ objectFit: g.fit ?? "cover", objectPosition: g.pos ?? "center" }} />
      </span>
      {g.label ? <span style={{ position: "absolute", left: 14, bottom: 14, padding: "7px 13px", borderRadius: 999, background: "rgba(251,249,244,.94)", fontSize: 12.5, color: "#302B27" }}>{g.label}</span> : null}
    </button>
  );
}

export function ProjectGallery({ gallery, interiors }: { gallery: ImageRef[]; interiors: ImageRef[] }) {
  const all = [...gallery, ...interiors];
  const [lb, setLb] = useState(-1);
  const open = (k: number) => { setLb(k); track("gallery_open", { index: k + 1 }); };
  const close = useCallback(() => setLb(-1), []);
  const prev = useCallback(() => setLb((k) => (k - 1 + all.length) % all.length), [all.length]);
  const next = useCallback(() => setLb((k) => (k + 1) % all.length), [all.length]);
  const cur = lb >= 0 ? all[lb] : null;

  return (
    <section id="gallery" className="ek-section" style={{ background: "#F3EBDF" }}>
      <div className="ek-container" style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <p className="ek-eyebrow ek-pill">Gallery</p>
            <h2 className="ek-h2" style={{ color: "#2C3971" }}>See the development.</h2>
          </div>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: "8px 20px", fontSize: 13.5, color: "#4F5156" }}>
            <li style={{ display: "flex", gap: 8, alignItems: "center" }}><span style={{ width: 10, height: 10, borderRadius: "50%", background: "#2C3971" }} />Architectural visualisation</li>
            <li style={{ display: "flex", gap: 8, alignItems: "center" }}><span style={{ width: 10, height: 10, borderRadius: "50%", background: "#B5875A" }} />Interior visualisation</li>
            <li style={{ display: "flex", gap: 8, alignItems: "center" }}><span style={{ width: 10, height: 10, borderRadius: "50%", border: "1px solid #696B70" }} />Context photograph</li>
          </ul>
        </div>
        <div className="ek-bento">
          {gallery.map((g, k) => <BentoButton key={g.src + k} g={g} cls={BENTO_A[k % 6]} k={k} onOpen={open} />)}
        </div>
        {interiors.length ? (
          <>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 16 }}>
              <span className="ek-eyebrow">Inside the homes</span>
              <h3 className="ek-h3" style={{ color: "#2C3971" }}>Warm timber, wide windows, calm rooms.</h3>
            </div>
            <div className="ek-bento">
              {interiors.map((g, k) => <BentoButton key={g.src + k} g={g} cls={BENTO_B[k % 6]} k={gallery.length + k} onOpen={open} />)}
            </div>
          </>
        ) : null}
      </div>
      {cur ? (
        <Overlay label="Image viewer" onClose={close} onPrev={prev} onNext={next}>
          <div style={{ width: "min(1100px, 100%)", display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#F5F2EB" }}>
              <span style={{ fontSize: 14 }} aria-live="polite">{`${lb + 1} / ${all.length} · ${cur.label ?? ""}`}</span>
              <button type="button" className="ek-icon-btn" aria-label="Close viewer" onClick={close}><CloseIcon /></button>
            </div>
            <div style={{ position: "relative", aspectRatio: "3/2", borderRadius: 20, overflow: "hidden", background: cur.bg ?? "#E8E3D8", maxHeight: "74vh" }}>
              <Image src={resolveSrc(cur.src)} alt={cur.alt} fill sizes="(max-width: 1100px) 100vw, 1100px" style={{ objectFit: cur.fit ?? "cover" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: 12 }}>
              <button type="button" className="ek-icon-btn" aria-label="Previous image" onClick={prev}><ChevL s={20} /></button>
              <button type="button" className="ek-icon-btn" aria-label="Next image" onClick={next}><ChevR s={20} /></button>
            </div>
          </div>
        </Overlay>
      ) : null}
    </section>
  );
}

/* ---------- 7 · Homes & plans ---------- */
type Zoom = { src: string; cap: string; alt: string } | null;

const zoomIcon = (
  <span style={{ position: "absolute", right: 10, top: 10, width: 34, height: 34, borderRadius: "50%", background: "rgba(251,249,244,.94)", display: "grid", placeItems: "center", color: "#2C3971" }}>
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5M11 8.5v5M8.5 11h5" /></svg>
  </span>
);

function Thumb({ src, alt, label, aria, onZoom }: { src: string; alt: string; label: string; aria: string; onZoom: () => void }) {
  return (
    <button type="button" onClick={onZoom} aria-label={aria} className="ek-zoom" style={{ padding: 0, border: 0, borderRadius: 18, overflow: "hidden", cursor: "zoom-in", position: "relative", aspectRatio: "4/3", background: "#E8E3D8", display: "block" }}>
      <Image src={resolveSrc(src)} alt={alt} fill sizes="(max-width: 860px) 100vw, 33vw" style={{ objectFit: "cover" }} />
      <span style={{ position: "absolute", left: 12, bottom: 12, padding: "6px 12px", borderRadius: 999, background: "rgba(251,249,244,.94)", fontSize: 12.5, color: "#302B27" }}>{label}</span>
    </button>
  );
}

export function ProjectHomes({ dev }: { dev: Pick<Development, "name" | "homesLead" | "homeStats" | "homeTypes" | "floors" | "cutaways" | "principles"> }) {
  const [hi, setHi] = useState(0);
  const [fi, setFi] = useState(0);
  const [pz, setPz] = useState<Zoom>(null);
  const closePz = useCallback(() => setPz(null), []);
  const zoom = (z: NonNullable<Zoom>) => () => { setPz(z); track("floorplan_open", { item: z.cap }); };
  const h = dev.homeTypes[Math.min(hi, dev.homeTypes.length - 1)];
  const f = dev.floors[Math.min(fi, dev.floors.length - 1)];

  return (
    <section id="homes" className="ek-section ek-crescent ek-crescent--left">
      <div className="ek-container" style={{ display: "flex", flexDirection: "column", gap: "clamp(28px, 3vw, 40px)" }}>
        <div className="ek-split ek-split--top" style={{ alignItems: "end" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <p className="ek-eyebrow ek-pill" style={{ alignSelf: "flex-start" }}>Homes &amp; floor plans</p>
            <h2 className="ek-h2" style={{ color: "#2C3971" }}>{dev.homeStats.length ? `${dev.homeStats[0].v} homes: 4 BHK flats and duplexes.` : "Homes and floor plans."}</h2>
          </div>
          {dev.homesLead ? <p className="ek-lead">{dev.homesLead}</p> : null}
        </div>

        {dev.homeStats.length ? (
          <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: 12 }}>
            {dev.homeStats.map((s) => (
              <div key={s.k} style={{ background: "#FFFFFF", border: "1px solid #DED9CF", borderRadius: 20, padding: "20px 24px", display: "flex", flexDirection: "column", gap: 4 }}>
                <dt className="ek-small ek-muted">{s.k}</dt>
                <dd style={{ margin: 0, fontFamily: "var(--serif)", fontSize: "clamp(26px, 2.4vw, 32px)", color: "#2C3971" }}>{s.v}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {h ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div role="tablist" aria-label="Home types" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {dev.homeTypes.map((t, k) => (
                <button key={t.tab} type="button" role="tab" id={`ht-tab-${k}`} aria-controls="ht-panel" aria-selected={k === hi} className={"ek-chip" + (k === hi ? " is-active" : "")} onClick={() => setHi(k)}>{t.tab}</button>
              ))}
            </div>
            <div id="ht-panel" role="tabpanel" aria-labelledby={`ht-tab-${hi}`} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: 16, alignItems: "stretch" }}>
                <div style={{ background: "#FFFFFF", border: "1px solid #DED9CF", borderRadius: 24, padding: "clamp(14px, 2vw, 24px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: 14, alignContent: "center" }}>
                  {h.plans.map((p) => (
                    <figure key={p.src + p.cap} style={{ margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                      <button type="button" onClick={zoom({ src: p.src, cap: `${h.name} · ${p.cap} · ${p.area}`, alt: `${h.name} ${p.cap} plan` })} aria-label={`Enlarge ${h.name} ${p.cap.toLowerCase()} plan`} style={{ padding: 0, border: 0, background: "#F5F2EB", borderRadius: 16, overflow: "hidden", cursor: "zoom-in", display: "block", position: "relative", height: "clamp(260px, 30vw, 440px)" }}>
                        <Image src={resolveSrc(p.src)} alt={`${h.name} ${p.cap.toLowerCase()} plan`} fill sizes="(max-width: 860px) 100vw, 33vw" style={{ objectFit: "contain" }} />
                        {zoomIcon}
                      </button>
                      <figcaption className="ek-small" style={{ display: "flex", justifyContent: "space-between", gap: 10, color: "#4F5156" }}>
                        <span>{p.cap}</span>
                        <strong style={{ color: "#2C3971", fontWeight: 500 }}>{p.area}</strong>
                      </figcaption>
                    </figure>
                  ))}
                </div>
                <div style={{ background: "#2C3971", color: "#F5F2EB", borderRadius: 24, padding: "clamp(24px, 3vw, 36px)", display: "flex", flexDirection: "column", gap: 20, position: "relative", overflow: "hidden" }}>
                  <span aria-hidden="true" style={{ position: "absolute", right: -60, top: -60, width: 200, height: 200, borderRadius: "50%", border: "1px solid rgba(201,169,124,.35)" }} />
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, position: "relative" }}>
                    <span className="ek-eyebrow" style={{ color: "#C9A97C" }}>{h.kind}</span>
                    <h3 style={{ fontFamily: "var(--serif)", fontWeight: 500, fontSize: "clamp(28px, 2.6vw, 36px)", lineHeight: 1.15, margin: 0 }}>{h.name}</h3>
                    <p style={{ color: "#D5D9E8", fontSize: 15.5, lineHeight: 1.6, margin: 0 }}>{h.desc}</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 10, padding: "16px 0", borderTop: "1px solid rgba(245,242,235,.18)", borderBottom: "1px solid rgba(245,242,235,.18)" }}>
                    <span style={{ fontFamily: "var(--serif)", fontSize: "clamp(36px, 3.4vw, 46px)", lineHeight: 1 }}>{h.total}</span>
                    <span style={{ color: "#C9A97C", fontSize: 15 }}>sq ft total</span>
                  </div>
                  <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 8, fontSize: 15 }}>
                    {h.rows.map(([k, v]) => (
                      <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 12 }}><dt style={{ color: "#C8CDE0" }}>{k}</dt><dd style={{ margin: 0 }}>{v}</dd></div>
                    ))}
                  </dl>
                  {h.rooms.length ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      <span className="ek-eyebrow" style={{ color: "#C9A97C" }}>Rooms</span>
                      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>
                        {h.rooms.map((r) => <li key={r} style={{ padding: "6px 12px", borderRadius: 999, border: "1px solid rgba(245,242,235,.28)", fontSize: 13.5 }}>{r}</li>)}
                      </ul>
                    </div>
                  ) : null}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: "auto", paddingTop: 6 }}>
                    <a className="ek-btn ek-btn--primary" href="#enquire">Enquire about this home</a>
                    <Link className="ek-btn ek-btn--outline-light" href={routes.register}>Register interest</Link>
                  </div>
                </div>
              </div>
              {h.interiors.length ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <span className="ek-eyebrow">Inside this home · interior visualisations</span>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: 12 }}>
                    {h.interiors.map((x) => (
                      <Thumb key={x.src + x.label} src={x.src} label={x.label} alt={`Interior visualisation of the ${h.name} ${x.label.toLowerCase()}`} aria={`Enlarge interior: ${x.label}`} onZoom={zoom({ src: x.src, cap: `${h.name} · ${x.label} · interior visualisation`, alt: `${h.name} ${x.label}` })} />
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
            <p className="ek-small ek-muted">Areas as shown on the architect&apos;s plans. Plans and interiors are visualisations; furniture is shown for illustration only. Prices are shared on request.</p>
          </div>
        ) : null}

        {f ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingTop: 8 }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span className="ek-eyebrow">Floor by floor</span>
                <h3 className="ek-h3" style={{ color: "#2C3971" }}>Where each home sits.</h3>
              </div>
              <div role="tablist" aria-label="Floors" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {dev.floors.map((t, k) => (
                  <button key={t.tab} type="button" role="tab" id={`fl-tab-${k}`} aria-controls="fl-panel" aria-selected={k === fi} className={"ek-chip" + (k === fi ? " is-active" : "")} onClick={() => setFi(k)}>{t.tab}</button>
                ))}
              </div>
            </div>
            <div id="fl-panel" role="tabpanel" aria-labelledby={`fl-tab-${fi}`} style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
              <button type="button" onClick={zoom({ src: f.plan, cap: `${f.name} plan`, alt: `${f.name} plan` })} aria-label={`Enlarge the ${f.name.toLowerCase()} plan`} style={{ padding: "clamp(12px, 2vw, 20px)", border: "1px solid #DED9CF", background: "#F5F2EB", borderRadius: 24, cursor: "zoom-in", display: "block", flex: "2 1 480px", minWidth: 0 }}>
                <span style={{ position: "relative", display: "block", width: "100%", height: "clamp(300px, 38vw, 560px)" }}>
                  <Image src={resolveSrc(f.plan)} alt={`${f.name} plan of the ${dev.name}`} fill sizes="(max-width: 860px) 100vw, 66vw" style={{ objectFit: "contain" }} />
                </span>
              </button>
              <div style={{ background: "#FFFFFF", border: "1px solid #DED9CF", borderRadius: 24, padding: "clamp(22px, 2.6vw, 30px)", display: "flex", flexDirection: "column", gap: 16, flex: "1 1 280px" }}>
                <h4 style={{ fontFamily: "var(--serif)", fontWeight: 500, fontSize: 26, color: "#2C3971", margin: 0 }}>{f.name}</h4>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column" }}>
                  {f.units.map(([n, t]) => (
                    <li key={n + t} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "13px 0", borderBottom: "1px solid #E6E8F1" }}>
                      <span style={{ color: "#302B27" }}>{n}</span>
                      <span className="ek-small" style={{ color: "#8A6A43", textAlign: "right" }}>{t}</span>
                    </li>
                  ))}
                </ul>
                <p className="ek-small ek-muted" style={{ marginTop: "auto" }}>{f.note}</p>
              </div>
            </div>
          </div>
        ) : null}

        {dev.cutaways.length ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: 12 }}>
            {dev.cutaways.map((x) => (
              <Thumb key={x.src} src={x.src} label={`Cutaway · ${x.label}`} alt={`Cutaway visualisation of a 4 BHK ${x.label.toLowerCase()}`} aria={`Enlarge cutaway: ${x.label}`} onZoom={zoom({ src: x.src, cap: `Cutaway · ${x.label}`, alt: x.label })} />
            ))}
          </div>
        ) : null}

        {dev.homeTypes.length ? (
          <div style={{ overflowX: "auto", border: "1px solid #DED9CF", background: "#FFFFFF", borderRadius: 20 }}>
            <table style={{ width: "100%", minWidth: 680, borderCollapse: "collapse", fontSize: 15 }}>
              <caption style={{ textAlign: "left", padding: "18px 24px", fontWeight: 600, color: "#2C3971", borderBottom: "1px solid #DED9CF" }}>All home types at a glance</caption>
              <thead>
                <tr style={{ background: "#F6F7F9", textAlign: "left" }}>
                  {["Home type", "Layout", "Area (sq ft)", "Homes"].map((th) => <th key={th} scope="col" style={{ padding: "14px 24px", fontWeight: 500, color: "#4F5156" }}>{th}</th>)}
                </tr>
              </thead>
              <tbody>
                {dev.homeTypes.map((r) => (
                  <tr key={r.name} style={{ borderTop: "1px solid #DED9CF" }}>
                    <td style={{ padding: "16px 24px" }}><strong style={{ color: "#2C3971", fontWeight: 500 }}>{r.name}</strong></td>
                    <td style={{ padding: "16px 24px", color: "#4F5156" }}>{r.layout}</td>
                    <td style={{ padding: "16px 24px" }}>{r.total}</td>
                    <td style={{ padding: "16px 24px" }}>{r.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {dev.principles.length ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))", gap: 12 }}>
            {dev.principles.map((p) => (
              <div key={p.t} style={{ display: "flex", gap: 12, alignItems: "center", padding: "16px 18px", borderRadius: 16, background: "#EEF0F6" }}>
                <span style={{ color: "#2C3971", flex: "none" }}><Icon name={p.icon} size={22} /></span>
                <span style={{ fontSize: 14.5, color: "#2C3971", fontWeight: 500, lineHeight: 1.3 }}>{p.t}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {pz ? (
        <Overlay label="Plan viewer" onClose={closePz}>
          <div style={{ width: "min(1200px, 100%)", display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#F5F2EB", gap: 12 }}>
              <span style={{ fontSize: 14 }}>{pz.cap}</span>
              <button type="button" className="ek-icon-btn" aria-label="Close plan viewer" onClick={closePz}><CloseIcon /></button>
            </div>
            <div style={{ borderRadius: 20, overflow: "auto", background: "#F5F2EB", maxHeight: "82vh" }}>
              {/* Plans are shown at natural resolution so details stay legible when zoomed. */}
              <ZoomImage src={pz.src} alt={pz.alt} />
            </div>
          </div>
        </Overlay>
      ) : null}
    </section>
  );
}

function ZoomImage({ src, alt }: { src: string; alt: string }) {
  const isUrl = src.startsWith("/") || src.startsWith("http");
  const dims = isUrl ? { w: 1600, h: 1200 } : img(src);
  return <Image src={resolveSrc(src)} alt={alt} width={dims.w} height={dims.h} sizes="(max-width: 1200px) 100vw, 1200px" style={{ width: "100%", height: "auto", display: "block" }} />;
}

