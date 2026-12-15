import Image from "next/image";
import type { CSSProperties } from "react";
import { img } from "@/lib/img";

export type ImageKind = "render" | "illustrative" | "photo" | "stock" | "placeholder";

const KIND_LABEL: Record<ImageKind, string> = {
  placeholder: "Placeholder",
  render: "Architectural visualisation",
  illustrative: "Illustrative",
  photo: "Photograph",
  stock: "Illustrative stock photo",
};

type Props = {
  /** Approved design asset id (see lib/img.ts) or an absolute/remote URL (e.g. Sanity CDN). */
  src: string;
  alt: string;
  ratio?: string;
  radius?: string;
  pos?: string;
  kind?: ImageKind;
  label?: string;
  chip?: boolean;
  sizes?: string;
  priority?: boolean;
  style?: CSSProperties;
};

/**
 * Image with a fixed aspect ratio and an honest provenance chip
 * (architectural visualisation / stock / photograph), as specified in the design.
 */
export function ImageSlot({ src, alt, ratio = "16/9", radius = "20px", pos = "center", kind = "placeholder", label, chip = true, sizes = "(max-width: 860px) 100vw, 50vw", priority, style }: Props) {
  const url = src.startsWith("/") || src.startsWith("http") ? src : img(src).src;
  const kindLabel = KIND_LABEL[kind];
  return (
    <figure style={{ margin: 0, position: "relative", width: "100%", aspectRatio: ratio, overflow: "hidden", borderRadius: radius, background: "#E8E3D8", ...style }}>
      <Image src={url} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover", objectPosition: pos }} />
      {chip && label ? (
        <figcaption style={{ position: "absolute", left: 14, bottom: 14, maxWidth: "calc(100% - 28px)", display: "flex", alignItems: "center", gap: 8, padding: "7px 11px", background: "rgba(251,249,244,.94)", color: "#302B27", fontSize: 12.5, lineHeight: 1.3, borderRadius: 999 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7A5C38" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none" }}>
            <rect x="3" y="4" width="18" height="16" rx="1" />
            <circle cx="9" cy="10" r="2" />
            <path d="m21 17-5-5-9 8" />
          </svg>
          <span>
            <strong style={{ fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase", fontSize: 10.5, color: "#5D4426" }}>{kindLabel}</strong> · {label}
          </span>
        </figcaption>
      ) : null}
    </figure>
  );
}
