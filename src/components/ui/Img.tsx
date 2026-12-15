import Image from "next/image";
import type { CSSProperties } from "react";
import { img } from "@/lib/img";

/** Intrinsic-size next/image for an approved design asset id. */
export function Img({ id, alt, style, sizes = "(max-width: 860px) 100vw, 640px", priority }: { id: string; alt: string; style?: CSSProperties; sizes?: string; priority?: boolean }) {
  const a = img(id);
  return <Image src={a.src} width={a.w} height={a.h} alt={alt} sizes={sizes} priority={priority} style={style} />;
}
