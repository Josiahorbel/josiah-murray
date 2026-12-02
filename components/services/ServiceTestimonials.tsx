"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/lib/motion";

const testimonials = [
  {
    name: "Alex Reed",
    rating: 5,
    quote:
      "Placeholder review. Clear briefs, calm on set, and an edit that finally looked like the brand we actually are.",
  },
  {
    name: "Priya Shah",
    rating: 5,
    quote:
      "Placeholder review. He listened first, then made the film feel human without dressing it up as something it wasn't.",
  },
  {
    name: "Tom Hale",
    rating: 5,
    quote:
      "Placeholder review. Fast turnaround when we needed it, and the grade held up on every screen we threw it at.",
  },
  {
    name: "Maya Collins",
    rating: 5,
    quote:
      "Placeholder review. Charity work needs care. The crew stayed light, the interviews stayed honest, and the cut landed.",
  },
  {
    name: "James Okoro",
    rating: 5,
    quote:
      "Placeholder review. From first call to delivery it felt like one continuous thought. We'll be booking again.",
  },
  {
    name: "Elena Wright",
    rating: 5,
    quote:
      "Placeholder review. Strong framing, clean sound, and a DoP who actually cares how the story feels in the room.",
  },
] as const;

const VISIBLE_DESKTOP = 3;
const INTERVAL_MS = 4500;
const GAP_PX = 16;

function Stars({ rating }: { rating: number }) {
  return (
    <span className="service-quote-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} aria-hidden="true" className={i < rating ? "is-on" : undefined}>
          ★
        </span>
      ))}
    </span>
  );
}

export function ServiceTestimonials() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(VISIBLE_DESKTOP);
  const [step, setStep] = useState(0);
  const maxIndex = Math.max(0, testimonials.length - visible);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    function measure() {
      const el = viewportRef.current;
      if (!el) return;
      const width = el.clientWidth;
      const nextVisible = width < 720 ? 1 : VISIBLE_DESKTOP;
      setVisible(nextVisible);
      setStep((width - GAP_PX * (nextVisible - 1)) / nextVisible + GAP_PX);
      setIndex((current) =>
        Math.min(current, Math.max(0, testimonials.length - nextVisible)),
      );
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || maxIndex === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const id = window.setInterval(() => {
      setIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [paused, maxIndex]);

  return (
    <Reveal as="section" className="service-quotes">
      <h2>quality work, quality results</h2>
      <div
        ref={viewportRef}
        className="service-quotes-viewport"
        style={{ ["--quote-visible" as string]: String(visible) }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setPaused(false);
          }
        }}
      >
        <div
          className="service-quotes-track"
          style={{
            transform: step ? `translateX(-${index * step}px)` : undefined,
          }}
        >
          {testimonials.map((item) => (
            <article key={item.name} className="service-quote-card">
              <Stars rating={item.rating} />
              <p className="service-quote-name">{item.name}</p>
              <p className="service-quote-body">{item.quote}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="service-quotes-dots" role="tablist" aria-label="Testimonials">
        {Array.from({ length: maxIndex + 1 }, (_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show testimonials starting at ${i + 1}`}
            className={`service-quotes-dot${i === index ? " is-active" : ""}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </Reveal>
  );
}
