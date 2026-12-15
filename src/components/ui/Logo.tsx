import Image from "next/image";
import { IMG, img } from "@/lib/img";

const HEIGHTS = { sm: 40, md: 50, lg: 64 } as const;

/** Approved Kaachi Estates logo, used unchanged: colour version on light, ivory version on dark. */
export function Logo({ tone = "light", scale = "md", priority = false }: { tone?: "light" | "dark"; scale?: keyof typeof HEIGHTS; priority?: boolean }) {
  const a = img(tone === "dark" ? IMG.logoDark : IMG.logoLight);
  const h = HEIGHTS[scale];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", lineHeight: 1 }}>
      <Image src={a.src} alt="Kaachi Estates" width={Math.round((a.w / a.h) * h)} height={h} priority={priority} style={{ height: h, width: "auto", display: "block" }} />
    </span>
  );
}
