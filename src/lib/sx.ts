import type { CSSProperties } from "react";

/**
 * Converts a CSS declaration string (as written in the approved Claude Design
 * files) into a React style object, so layouts can be ported 1:1 without
 * hand-translating hundreds of inline declarations. Font family names are
 * mapped to the next/font CSS variables.
 */
const cache = new Map<string, CSSProperties>();

const FONT_MAP: [RegExp, string][] = [
  [/'Source Serif 4',\s*Georgia(,\s*'Times New Roman')?,\s*serif/g, "var(--serif)"],
  [/Jost,\s*'Avenir Next',(\s*'Segoe UI',)?\s*system-ui,\s*sans-serif/g, "var(--sans)"],
  [/Jost,\s*sans-serif/g, "var(--sans)"],
  [/Jomolhari,\s*serif/g, "var(--dz)"],
];

export function sx(css: string): CSSProperties {
  const hit = cache.get(css);
  if (hit) return hit;
  const out: Record<string, string> = {};
  for (const decl of css.split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const rawKey = decl.slice(0, i).trim();
    let value = decl.slice(i + 1).trim();
    if (!rawKey || !value) continue;
    for (const [re, rep] of FONT_MAP) value = value.replace(re, rep);
    const key = rawKey.startsWith("--")
      ? rawKey
      : rawKey.replace(/^-(webkit|moz|ms)-/, (_, p) => `${p[0].toUpperCase()}${p.slice(1)}-`).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    out[key] = value;
  }
  cache.set(css, out as CSSProperties);
  return out as CSSProperties;
}
