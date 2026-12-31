"use client";

import type { ReactNode } from "react";
import { usePageLoaded } from "./use-page-loaded";

/** Slides its content in once the page has loaded. */
export function LoadAnimate({ className, children }: { className: string; children: ReactNode }) {
  const loaded = usePageLoaded();
  return <div className={`${className} on-load-animate${loaded ? " animated" : ""}`}>{children}</div>;
}
