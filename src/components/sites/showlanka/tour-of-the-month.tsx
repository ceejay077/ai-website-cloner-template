"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { ASSETS } from "./data";
import { BgImage } from "./media";

const SPEED = 0.6;

/** `children` is the heading and text shown over the image. */
export function TourOfTheMonth({ children }: { children: ReactNode }) {
  const articleRef = useRef<HTMLElement>(null);

  // Same parallax as theme.js: translateY((scrollTop - elementTop) * 0.6) while in view.
  // Like jQuery's offset(), elementTop includes the transform already applied.
  useEffect(() => {
    const el = articleRef.current?.firstElementChild as HTMLElement | null | undefined;
    if (!el) return;
    const onScroll = () => {
      const scroll = window.scrollY;
      const top = el.getBoundingClientRect().top + scroll;
      const bottom = top + el.offsetHeight;
      if (scroll + window.innerHeight >= top && scroll <= bottom) {
        el.style.transform = `translateY(${(scroll - top) * SPEED}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="special-tour-section">
      <article ref={articleRef} className="fullpage-container">
        <BgImage className="bg-image-container" label="Lotus Tower in Colombo, Sri Lanka" url={`${ASSETS}/images/lotus-tower.jpg`} />
        <div className="flex flex-col text-content">
          {children}
          <Link className="common-btn" href="/sri-lanka-express">
            Read More<span className="sr-only"> about Tour of the month</span>
          </Link>
        </div>
      </article>
    </section>
  );
}
