import Link from "next/link";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { routes } from "@/config/navigation";
import type { PlannedGuide, Post } from "@/lib/content/types";
import { IMG } from "@/lib/img";

const titleStyle = { margin: 0, fontFamily: "var(--serif)", fontWeight: 600, fontSize: 23, lineHeight: 1.25, color: "#2C3971" } as const;

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function PostCard({ post }: { post: Pick<Post, "slug" | "title" | "excerpt" | "category" | "image"> & { publishedAt?: string } }) {
  return (
    <Link className="ek-card" href={`${routes.blog}${post.slug}/`}>
      <div className="ek-zoom">
        <ImageSlot radius="0" src={post.image?.src ?? IMG.thimphuHills} ratio="4/3" kind={post.image ? "photo" : "stock"} alt={post.image?.alt ?? ""} chip={false} sizes="(max-width: 860px) 100vw, 33vw" />
      </div>
      <div style={{ padding: "26px 26px 30px", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        {post.category ? <p className="ek-eyebrow">{post.category.title}</p> : null}
        <h3 style={titleStyle}>{post.title}</h3>
        <p className="ek-small ek-muted">{post.excerpt}</p>
        {post.publishedAt ? (
          <p className="ek-small ek-muted" style={{ marginTop: "auto", paddingTop: 8 }}>
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          </p>
        ) : null}
      </div>
    </Link>
  );
}

/** A guide that is planned but not yet published — deliberately not a link. */
export function PlannedGuideCard({ guide }: { guide: PlannedGuide }) {
  return (
    <div className="ek-card">
      <div>
        <ImageSlot radius="0" src={guide.image} ratio="4/3" kind="stock" alt={guide.alt} chip={false} sizes="(max-width: 860px) 100vw, 33vw" />
      </div>
      <div style={{ padding: "26px 26px 30px", display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
        <p className="ek-eyebrow">{guide.cat}</p>
        <h3 style={titleStyle}>{guide.title}</h3>
        <p className="ek-small ek-muted">{guide.desc}</p>
        <p className="ek-small ek-muted" style={{ marginTop: "auto", paddingTop: 8 }}>Planned guide · publishing soon</p>
      </div>
    </div>
  );
}
