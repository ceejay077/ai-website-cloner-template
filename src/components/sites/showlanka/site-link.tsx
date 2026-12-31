import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";

/** Next <Link> for cloned routes, a plain anchor for files and external sites. */
export function SiteLink({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const internal = href.startsWith("/") && !href.startsWith("/sites/");
  if (internal) return <Link href={href} {...props} />;
  return <a href={href} {...props} />;
}

/** Upload path → public URL of the locally mirrored file. Admin uploads (/media/…) and full URLs pass through. */
export const upload = (path: string) => (/^(\/|https?:)/.test(path) ? path : `/sites/showlanka/uploads/${path}`);

/** `srcset` for a header JPEG: 1080 and 1600 px WebP copies sit next to the file, `width` is its own size. */
export function heroSrcSet(jpg: string, width: number) {
  if (!jpg.endsWith(".jpg")) return undefined;
  const base = jpg.slice(0, -4);
  return `${base}-1080.webp 1080w, ${base}-1600.webp 1600w, ${jpg} ${width}w`;
}
