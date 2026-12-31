"use client";

import { useEffect, useState, type ReactNode } from "react";
import { heroImages } from "./data";
import { HeroEnquiryForm } from "./hero-enquiry-form";
import { GoogleGIcon } from "./icons";
import { TripadvisorBadge } from "./tripadvisor-badge";
import type { TourRadarSummary } from "./tourradar-types";
import { TourRadarWidget } from "./tourradar-widget";
import { SiteImg } from "./media";

const SLIDE_INTERVAL = 5000; // Owl Carousel autoplay default
const WORD_INTERVAL = 5000;

/** Smaller WebP copies sit next to each hero JPEG. */
const heroSrcSet = (jpg: string) => {
  const base = jpg.replace(/\.jpg$/, "");
  return `${base}-1080.webp 1080w, ${base}-1600.webp 1600w, ${jpg} 2400w`;
};

type Props = {
  tourRadar: TourRadarSummary;
  /** Text of the page's <h1> */
  heading: ReactNode;
  /** Phrases that take turns below the heading */
  words: ReactNode[];
  subtitle: ReactNode;
};

export function HeroSection({ tourRadar, heading, words, subtitle }: Props) {
  const [slide, setSlide] = useState(0);
  // Number of word-rotation ticks. The source's first tick re-activates word 0,
  // so the first word stays up for two intervals.
  const [ticks, setTicks] = useState(0);

  useEffect(() => {
    const slides = window.setInterval(() => setSlide((s) => (s + 1) % heroImages.length), SLIDE_INTERVAL);
    const wordTimer = window.setInterval(() => setTicks((t) => t + 1), WORD_INTERVAL);
    return () => {
      window.clearInterval(slides);
      window.clearInterval(wordTimer);
    };
  }, []);

  const active = ticks === 0 ? 0 : (ticks - 1) % words.length;
  const prev = ticks === 0 ? -1 : (active - 1 + words.length) % words.length;

  return (
    <div className="hero-section-wrapper">
      <section className="carousel-content">
        <div className="inner-carousel-container">
          <div className="hero-slides" aria-roledescription="carousel">
            {heroImages.map((image, i) => (
              <div key={image.src} className={`hero-slide${i === slide ? " active" : ""}`} aria-hidden={i !== slide}>
                <SiteImg
                  src={image.src}
                  srcSet={heroSrcSet(image.src)}
                  sizes="(max-width: 991px) 100vw, max(100vw, 150vh)"
                  alt={image.alt}
                  width={2400}
                  height={1600}
                  fetchPriority={i === 0 ? "high" : "low"}
                  // Lazy images do not delay the load event, which ends the preloader. Later slides fade in after 5s.
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>
          <div className="overlay-tagline">
            <div className="hero-title">
              <h1 className="hero-prefix">{heading}</h1>
              <span className="hero-rotating" aria-live="polite">
                {words.map((word, i) => (
                  <span
                    key={i}
                    className={`hero-word${i === active ? " is-active" : ""}${i === prev ? " is-prev" : ""}`}
                  >
                    {word}
                  </span>
                ))}
              </span>
            </div>
            {subtitle}
            {/* Phones: the hero is too short for the form, so this jumps to the copy below it */}
            <a className="btn common-btn hero-enquiry-jump" href="#hero-enquiry">
              Send an Inquiry
            </a>
            <HeroEnquiryForm className="hero-enquiry--overlay" />
          </div>
          <div className="hero-bottom">
            <div className="hero-review-badges">
              <div className="hero-tripadvisor-widget">
                <TripadvisorBadge />
              </div>
              <a
                className="hero-google-widget"
                href="https://www.google.com/maps?cid=3563717595747314560"
                target="_blank"
                rel="noopener"
              >
                <GoogleGIcon className="hero-google-widget__icon" />
                <span className="hero-google-widget__text">
                  <span className="hero-google-widget__rating">
                    <strong>4.7</strong> <span className="hero-google-widget__stars">★★★★★</span>
                  </span>
                  <span className="hero-google-widget__count">37 Google Reviews</span>
                </span>
              </a>
            </div>
            <div className="hero-tourradar-widget">
              <TourRadarWidget data={tourRadar} />
            </div>
          </div>
        </div>
      </section>
      <HeroEnquiryForm className="hero-enquiry--below" id="hero-enquiry" />
    </div>
  );
}
