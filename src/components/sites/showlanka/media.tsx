"use client";

/* eslint-disable @next/next/no-img-element */
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ComponentProps, type ReactNode } from "react";

/**
 * Image replacements and alt text set in the admin's "Images & alt text" page, keyed by the
 * image's original URL on the site (e.g. /sites/showlanka/uploads/2024/07/x.jpg).
 */
export type MediaOverrides = Record<string, { src: string | null; alt: string | null }>;

const MediaContext = createContext<MediaOverrides>({});

export function MediaProvider({ value, children }: { value: MediaOverrides; children: ReactNode }) {
  return <MediaContext.Provider value={value}>{children}</MediaContext.Provider>;
}

export function useMedia() {
  const overrides = useContext(MediaContext);
  return useMemo(
    () => ({
      src: (url: string) => overrides[url]?.src || url,
      alt: (url: string, fallback: string) => overrides[url]?.alt || fallback,
    }),
    [overrides],
  );
}

/** <img> whose file and alt text can be changed in the admin. `src` is the original URL; `srcSet` lists smaller copies of it. */
export function SiteImg({ src, alt, srcSet, sizes, ...props }: ComponentProps<"img"> & { src: string; alt: string }) {
  const media = useMedia();
  const file = media.src(src);
  // The smaller copies show the original picture, so they must not hide a replacement.
  const responsive = file === src && srcSet ? { srcSet, sizes } : {};
  return <img {...props} {...responsive} src={file} alt={media.alt(src, alt)} />;
}

/** True once the element is within a screen or so of the viewport. */
function useNearViewport<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || near) return;
    const observer = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setNear(true), {
      rootMargin: "800px",
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [near]);
  return { ref, near };
}

/**
 * Background-image block whose file and accessible label can be changed in the admin. An empty `url` draws no image.
 * The file is fetched when the block comes near the viewport, so it does not hold up the page's load event (and preloader).
 */
export function BgImage({ url, label, style, ...props }: Omit<ComponentProps<"div">, "ref"> & { url: string; label?: string }) {
  const media = useMedia();
  const { ref, near } = useNearViewport<HTMLDivElement>();
  const alt = media.alt(url, label ?? "");
  return (
    <div
      {...props}
      ref={ref}
      {...(alt ? { role: "img", "aria-label": alt } : {})}
      style={url && near ? { ...style, backgroundImage: `url('${media.src(url)}')` } : style}
    />
  );
}
