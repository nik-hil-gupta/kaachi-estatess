"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Arrow } from "@/components/ui/Icon";
import { img } from "@/lib/img";
import { track } from "@/lib/analytics/events";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

export type HeroSlide = {
  src: string;
  pos: string;
  tab: string;
  eyebrow: string;
  title: string;
  text: string;
  cta1: string;
  href1: string;
  cta2: string;
  href2: string;
  credit: string;
  alt: string;
};

const ctrl: React.CSSProperties = { width: 40, height: 40, borderRadius: "50%", border: "1px solid rgba(245,242,235,.35)", background: "transparent", color: "#F5F2EB", display: "grid", placeItems: "center", cursor: "pointer" };

/** Home hero slider — 3 slides, 7 s autoplay, pause/prev/next, tabs. Autoplay is off under reduced motion. */
export function HomeHero({ slides }: { slides: HeroSlide[] }) {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  const [userPlaying, setUserPlaying] = useState<boolean | null>(null);
  const playing = userPlaying ?? !reduced;
  const n = slides.length;
  useEffect(() => {
    if (!playing || n < 2) return;
    const t = setInterval(() => setI((k) => (k + 1) % n), 7000);
    return () => clearInterval(t);
  }, [playing, n]);

  const c = slides[i];
  const external = (h: string) => h.startsWith("http");
  const minH = "clamp(620px, 60vw, 860px)";

  return (
    <section className="ek-phero" aria-roledescription="carousel" aria-label="Kaachi Estates" style={{ minHeight: minH }}>
      <div className="ek-phero-media" aria-hidden="true">
        {slides.map((s, k) => (
          <Image
            key={s.src}
            src={img(s.src).src}
            alt=""
            fill
            priority={k === 0}
            sizes="100vw"
            style={{ animation: "none", objectFit: "cover", objectPosition: s.pos, opacity: k === i ? 1 : 0, transform: `scale(${k === i ? 1 : 1.06})`, transition: "opacity 1.1s ease, transform 8s ease-out" }}
          />
        ))}
      </div>
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(12,16,38,.72) 0%, rgba(12,16,38,.38) 45%, rgba(12,16,38,0) 75%), linear-gradient(0deg, rgba(12,16,38,.6) 0%, rgba(12,16,38,0) 40%)" }} />
      <div className="ek-container ek-phero-body" style={{ position: "relative", zIndex: 2, minHeight: minH, display: "flex", flexDirection: "column", justifyContent: "flex-end", paddingTop: 140, paddingBottom: "clamp(110px, 10vw, 140px)" }}>
        <div aria-live={playing ? "off" : "polite"} style={{ maxWidth: 620, display: "flex", flexDirection: "column", gap: 20 }}>
          <p style={{ font: "500 12px/1.4 var(--sans)", letterSpacing: ".2em", textTransform: "uppercase", color: "#E9D7BC" }}>{c.eyebrow}</p>
          {i === 0 ? (
            <h1 id="hero-title" className="ek-h1" style={{ color: "#FFFFFF", fontSize: "clamp(38px, 4.8vw, 68px)", lineHeight: 1.05, fontWeight: 500 }}>{c.title}</h1>
          ) : (
            <>
              <h1 className="sr-only">{slides[0].title}</h1>
              <p className="ek-h1" style={{ color: "#FFFFFF", fontSize: "clamp(38px, 4.8vw, 68px)", lineHeight: 1.05, fontWeight: 500 }}>{c.title}</p>
            </>
          )}
          <p style={{ fontSize: "clamp(16.5px, 1.35vw, 19px)", lineHeight: 1.6, color: "#E6E8F1", maxWidth: 500 }}>{c.text}</p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 28px", paddingTop: 6 }}>
            <Link className="ek-btn ek-btn--primary" href={c.href1} onClick={() => track("cta_click", { label: c.cta1, location: "home_hero" })}>
              {c.cta1} <Arrow />
            </Link>
            {external(c.href2) ? (
              <a href={c.href2} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { location: "home_hero" })} style={{ color: "#FFFFFF", font: "500 15.5px/1 var(--sans)", textDecoration: "underline", textUnderlineOffset: 6, textDecorationColor: "rgba(255,255,255,.5)" }}>
                {c.cta2}
              </a>
            ) : (
              <Link href={c.href2} style={{ color: "#FFFFFF", font: "500 15.5px/1 var(--sans)", textDecoration: "underline", textUnderlineOffset: 6, textDecorationColor: "rgba(255,255,255,.5)" }}>
                {c.cta2}
              </Link>
            )}
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", zIndex: 3, left: 0, right: 0, bottom: "clamp(24px, 3vw, 40px)" }}>
        <div className="ek-container" style={{ display: "flex", alignItems: "center", gap: 18, color: "#F5F2EB" }}>
          <span style={{ font: "500 13px/1 var(--sans)", letterSpacing: ".12em", minWidth: 52 }}>{`0${i + 1} / 0${n}`}</span>
          <div role="tablist" aria-label="Choose a slide" style={{ display: "flex", gap: 8, flex: "0 1 240px" }}>
            {slides.map((s, k) => (
              <button key={s.tab} type="button" role="tab" aria-selected={k === i} aria-label={`Slide ${k + 1}: ${s.tab}`} onClick={() => setI(k)} style={{ flex: 1, height: 24, padding: 0, border: 0, background: "none", cursor: "pointer", display: "flex", alignItems: "center" }}>
                <span style={{ display: "block", width: "100%", height: 2, background: "rgba(245,242,235,.3)", position: "relative", overflow: "hidden" }}>
                  <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: k <= i ? "100%" : "0%", background: "#F5F2EB", transition: "width .5s" }} />
                </span>
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 6, marginLeft: "auto", alignItems: "center" }}>
            <span className="hide-sm" style={{ fontSize: 12, color: "rgba(245,242,235,.7)", marginRight: 10 }}>{c.credit}</span>
            <button type="button" aria-label="Previous slide" onClick={() => setI((i - 1 + n) % n)} style={ctrl}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            </button>
            <button type="button" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setUserPlaying(!playing)} style={ctrl}>
              {playing ? (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5l12 7-12 7z" /></svg>
              )}
            </button>
            <button type="button" aria-label="Next slide" onClick={() => setI((i + 1) % n)} style={ctrl}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
