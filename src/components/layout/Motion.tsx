"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Port of the design's `ekMotion()` scroll choreography: cards and grid
 * children rise in, large images unmask, H1/H2 lines slide up, and the
 * full-bleed hero media parallaxes. Disabled entirely when the visitor
 * prefers reduced motion. Content is fully visible without JavaScript.
 */
const SKIP = '.ek-phero, header, footer, .ek-overlay, .ek-drop, .ek-mega, [aria-hidden="true"], form, [data-no-motion]';

export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const d = document;
    const root = d.documentElement;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window) || window.innerHeight > 1800) return;
    root.classList.add("ek-anim");
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms));

    const done = (el: HTMLElement, ms: number) =>
      later(() => {
        el.classList.remove("ek-rv", "ek-rvi", "ek-rvs", "is-in");
        el.style.removeProperty("--d");
      }, ms);

    const split = (el: HTMLElement) => {
      const txt = el.textContent ?? "";
      const words = txt.trim().split(/\s+/);
      if (!words.length || words.length > 40) return 0;
      const frag = (cls: string, t: string) => {
        const s = d.createElement("span");
        s.className = cls;
        s.textContent = t;
        return s;
      };
      el.textContent = "";
      words.forEach((w, i) => {
        el.appendChild(frag("ek-w", w));
        if (i < words.length - 1) el.appendChild(d.createTextNode(" "));
      });
      const lines: string[][] = [];
      let top: number | null = null;
      el.querySelectorAll<HTMLElement>(".ek-w").forEach((w) => {
        const t = w.offsetTop;
        if (top === null || Math.abs(t - top) > 4) {
          lines.push([]);
          top = t;
        }
        lines[lines.length - 1].push(w.textContent ?? "");
      });
      el.textContent = "";
      lines.forEach((ws, i) => {
        const outer = frag("ek-ln", "");
        const inner = frag("", ws.join(" "));
        inner.style.setProperty("--i", String(i));
        outer.appendChild(inner);
        el.appendChild(outer);
      });
      later(() => {
        el.textContent = txt;
      }, 1100 + lines.length * 110);
      return lines.length;
    };

    const reveal = (el: HTMLElement) => {
      if (el.classList.contains("ek-rvs")) {
        const n = split(el);
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("is-in")));
        done(el, 1200 + n * 110);
        return;
      }
      el.classList.add("is-in");
      done(el, el.classList.contains("ek-rvi") ? 2000 : 1400);
    };

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            io.unobserve(e.target);
            reveal(e.target as HTMLElement);
          }
        }),
      { rootMargin: "0px 0px -6% 0px", threshold: 0.1 },
    );

    const mark = (el: HTMLElement, cls: string, delay: number) => {
      el.setAttribute("data-rv", "1");
      el.classList.add(cls);
      if (delay) el.style.setProperty("--d", `${delay}s`);
      io.observe(el);
    };

    const scan = () => {
      const main = d.querySelector("main");
      if (!main) return;
      const vh = window.innerHeight;
      const below = (el: Element) => el.getBoundingClientRect().top > vh * 0.92; // never hide what is already on screen
      main.querySelectorAll<HTMLElement>(".ek-card, .ek-grid-2 > *, .ek-grid-3 > *, .ek-grid-4 > *, .ek-bento > *, .ek-steps > *").forEach((el) => {
        if (el.getAttribute("data-rv") || el.closest(SKIP) || !below(el)) return;
        const i = Array.prototype.indexOf.call(el.parentNode?.children ?? [], el);
        mark(el, "ek-rv", (i % 4) * 0.08);
      });
      main.querySelectorAll<HTMLElement>("img").forEach((el) => {
        if (el.getAttribute("data-rv") || el.closest(SKIP) || el.closest("[data-rv]") || !below(el)) return;
        const r = el.getBoundingClientRect();
        if (r.width < 160 || r.height < 120) return;
        mark(el, "ek-rvi", 0);
      });
      main.querySelectorAll<HTMLElement>(".ek-h1, .ek-h2").forEach((el) => {
        if (el.getAttribute("data-rv") || el.closest(SKIP) || el.closest("[data-rv]") || !below(el)) return;
        if (el.children.length || !el.textContent?.trim()) mark(el, "ek-rv", 0);
        else mark(el, "ek-rvs", 0);
      });
      main.querySelectorAll<HTMLElement>(".ek-eyebrow, .ek-lead, .ek-h3, section p, section .ek-btn, section dl, section table").forEach((el) => {
        if (el.getAttribute("data-rv") || el.closest(SKIP) || el.closest("[data-rv]") || !below(el)) return;
        mark(el, "ek-rv", el.classList.contains("ek-btn") ? 0.12 : 0.06);
      });
    };

    later(scan, 60);
    const iv = setInterval(scan, 1200);

    let ticking = false;
    const par = () => {
      ticking = false;
      const y = window.scrollY || 0;
      if (y > window.innerHeight * 1.4) return;
      d.querySelectorAll<HTMLElement>(".ek-phero-media").forEach((m) => {
        m.style.transform = `translate3d(0,${(y * 0.28).toFixed(1)}px,0)`;
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(par);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      clearInterval(iv);
      timers.forEach(clearTimeout);
      window.removeEventListener("scroll", onScroll);
      d.querySelectorAll<HTMLElement>("[data-rv]").forEach((el) => {
        el.classList.remove("ek-rv", "ek-rvi", "ek-rvs", "is-in");
        el.removeAttribute("data-rv");
      });
    };
  }, [pathname]);

  return null;
}
