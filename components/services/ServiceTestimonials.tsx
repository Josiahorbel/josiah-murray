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
const SWIPE_THRESHOLD = 48;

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

type ServiceTestimonialsProps = {
  showTitle?: boolean;
};

export function ServiceTestimonials({
  showTitle = true,
}: ServiceTestimonialsProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);
  const pointerDeltaX = useRef(0);
  const swipeAxis = useRef<"pending" | "x" | "y">("pending");
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(VISIBLE_DESKTOP);
  const [step, setStep] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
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
    if (paused || maxIndex === 0 || isDragging) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const id = window.setInterval(() => {
      setIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [paused, maxIndex, isDragging]);

  function resetSwipe() {
    pointerStartX.current = null;
    pointerStartY.current = null;
    pointerDeltaX.current = 0;
    swipeAxis.current = "pending";
    setIsDragging(false);
    setDragOffset(0);
  }

  function finishSwipe() {
    const delta = pointerDeltaX.current;
    const axis = swipeAxis.current;
    resetSwipe();

    if (axis !== "x" || Math.abs(delta) < SWIPE_THRESHOLD) return;

    setIndex((current) => {
      if (delta < 0) return Math.min(current + 1, maxIndex);
      return Math.max(current - 1, 0);
    });
  }

  return (
    <Reveal as="section" className="service-quotes" variant="fade">
      {showTitle ? <h2>quality work, quality results</h2> : null}
      <div
        ref={viewportRef}
        className={`service-quotes-viewport${isDragging ? " is-dragging" : ""}`}
        style={{ ["--quote-visible" as string]: String(visible) }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setPaused(false);
          }
        }}
        onPointerDown={(event) => {
          if (event.pointerType === "mouse" && event.button !== 0) return;
          pointerStartX.current = event.clientX;
          pointerStartY.current = event.clientY;
          pointerDeltaX.current = 0;
          swipeAxis.current = "pending";
          setPaused(true);
        }}
        onPointerMove={(event) => {
          if (pointerStartX.current === null || pointerStartY.current === null) {
            return;
          }

          const deltaX = event.clientX - pointerStartX.current;
          const deltaY = event.clientY - pointerStartY.current;

          if (swipeAxis.current === "pending") {
            if (Math.abs(deltaX) < 8 && Math.abs(deltaY) < 8) return;
            swipeAxis.current =
              Math.abs(deltaX) > Math.abs(deltaY) ? "x" : "y";
            if (swipeAxis.current === "x") {
              setIsDragging(true);
              event.currentTarget.setPointerCapture(event.pointerId);
            }
          }

          if (swipeAxis.current !== "x") return;
          pointerDeltaX.current = deltaX;
          setDragOffset(deltaX);
        }}
        onPointerUp={() => {
          finishSwipe();
          setPaused(false);
        }}
        onPointerCancel={() => {
          resetSwipe();
          setPaused(false);
        }}
      >
        <div
          className="service-quotes-track"
          style={{
            transform: step
              ? `translateX(calc(-${index * step}px + ${dragOffset}px))`
              : undefined,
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
