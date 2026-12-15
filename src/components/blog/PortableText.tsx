import Image from "next/image";
import type { ReactNode } from "react";
import type { PortableBlock } from "@/lib/content/types";

/** Slug used for heading anchors and the table of contents. */
export function slugify(t: string) {
  return t.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 60);
}

const text = (b: PortableBlock) => (b.children ?? []).map((c) => c.text ?? "").join("");

export function headingsOf(blocks: PortableBlock[]) {
  return blocks.filter((b) => b._type === "block" && b.style === "h2").map((b) => ({ id: slugify(text(b)), title: text(b) }));
}

export function wordCount(blocks: PortableBlock[]) {
  return blocks.reduce((n, b) => n + text(b).split(/\s+/).filter(Boolean).length, 0);
}

function safeHref(href?: string) {
  if (!href) return null;
  if (href.startsWith("/") || href.startsWith("#") || /^https?:\/\//.test(href) || href.startsWith("mailto:")) return href;
  return null;
}

function spans(b: PortableBlock): ReactNode[] {
  const defs = new Map((b.markDefs ?? []).map((d) => [d._key, d]));
  return (b.children ?? []).map((c, i) => {
    let node: ReactNode = c.text ?? "";
    for (const m of c.marks ?? []) {
      if (m === "strong") node = <strong>{node}</strong>;
      else if (m === "em") node = <em>{node}</em>;
      else if (m === "code") node = <code>{node}</code>;
      else {
        const d = defs.get(m);
        const href = d?._type === "link" ? safeHref(d.href) : null;
        if (href) {
          const ext = /^https?:\/\//.test(href);
          node = <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{node}</a>;
        }
      }
    }
    return <span key={i}>{node}</span>;
  });
}

/** Minimal, dependency-free Portable Text renderer for Sanity article bodies. */
export function PortableText({ blocks }: { blocks: PortableBlock[] }) {
  const out: ReactNode[] = [];
  let list: { type: string; items: ReactNode[] } | null = null;
  const flush = () => {
    if (!list) return;
    const l = list as { type: string; items: ReactNode[] };
    out.push(l.type === "number" ? <ol key={out.length}>{l.items}</ol> : <ul key={out.length}>{l.items}</ul>);
    list = null;
  };
  blocks.forEach((b, i) => {
    if (b._type === "block" && b.listItem) {
      const cur = list as { type: string; items: ReactNode[] } | null;
      if (!cur || cur.type !== b.listItem) {
        flush();
        list = { type: b.listItem, items: [] };
      }
      (list as unknown as { items: ReactNode[] }).items.push(<li key={i}>{spans(b)}</li>);
      return;
    }
    flush();
    if (b._type === "image" && b.asset?.url) {
      out.push(
        <figure key={i} style={{ margin: "32px 0", position: "relative", aspectRatio: "16/10", borderRadius: 16, overflow: "hidden" }}>
          <Image src={b.asset.url} alt={b.alt ?? ""} fill sizes="(max-width: 860px) 100vw, 800px" style={{ objectFit: "cover" }} />
        </figure>,
      );
      return;
    }
    if (b._type !== "block") return;
    const t = text(b);
    switch (b.style) {
      case "h2": out.push(<h2 key={i} id={slugify(t)}>{spans(b)}</h2>); break;
      case "h3": out.push(<h3 key={i}>{spans(b)}</h3>); break;
      case "h4": out.push(<h4 key={i}>{spans(b)}</h4>); break;
      case "blockquote":
        out.push(<blockquote key={i} style={{ margin: "40px 0", padding: "28px 32px", background: "#FBF9F4", borderTop: "2px solid #8A6A43", fontFamily: "var(--serif)", fontSize: 22, lineHeight: 1.5, color: "#2C3971" }}>{spans(b)}</blockquote>);
        break;
      default: out.push(<p key={i}>{spans(b)}</p>);
    }
  });
  flush();
  return <>{out}</>;
}
