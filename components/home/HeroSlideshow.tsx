"use client";

import { useEffect, useState } from "react";

export type HeroSlide = {
  src: string;
  alt: string;
};

type HeroSlideshowProps = {
  slides: readonly HeroSlide[];
  /** Time each slide stays up before crossfading to the next. */
  intervalMs?: number;
  label?: string;
};

export function HeroSlideshow({
  slides,
  intervalMs = 2800,
  label = "Image slideshow",
}: HeroSlideshowProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [slides.length, intervalMs]);

  return (
    <div className="hero-reel hero-slideshow" role="img" aria-label={label}>
      {slides.map((slide, index) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={slide.src}
          className={`hero-reel-media hero-slideshow-slide${index === active ? " is-active" : ""}`}
          src={slide.src}
          alt={index === active ? slide.alt : ""}
          aria-hidden={index === active ? undefined : true}
          decoding="async"
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "auto"}
        />
      ))}
      <div className="hero-veil" aria-hidden="true" />
    </div>
  );
}
