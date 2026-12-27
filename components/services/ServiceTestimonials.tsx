"use client";

import { useEffect, useRef, useState } from "react";
import { CtaRow, CtaSet } from "@/components/Cta";
import type { LocationPage } from "@/lib/locations/types";
import { Reveal } from "@/lib/motion";

const testimonials = [
  {
    name: "Luke Harlow",
    role: "Marketing Executive, BPM SFX",
    rating: 5,
    quote:
      "Josiah Murray has been a reliable, high-end external source in assisting BPM SFX with a variety of in house videography and photography based projects. He has had a vital impact helping us in the long term.",
  },
  {
    name: "Matthew Larkin",
    role: "MD, The Mayfield Trust",
    rating: 5,
    quote:
      "Josiah is professional, easy to work with and will stick to the time expectations agreed. Josiah again gave us a fantastic product that was well received. Alongside this, Josiah created several additional assets that we can use across multiple projects. The videos speak for themselves. We are delighted!",
  },
  {
    name: "Josh Barnes",
    role: "CEO, Noa's Place",
    rating: 5,
    quote:
      "Josiah joined us to film a documentary about our journey with our autistic little boy and the charity we're building. Meeting new people can often be difficult for our son, but Josiah's calm and friendly approach put him at ease within minutes. His clear guidance and support made the whole process smooth and stress-free. We couldn't have asked for a better experience.",
  },
  {
    name: "Teo Lister",
    role: "Documentary Director",
    rating: 5,
    quote:
      "Josiah worked with me to film an interview for my new documentary 'The View From Here'. His attention to detail, especially with lighting & cinematography is excellent. Extremely happy with the result.",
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
  copy?: LocationPage["reviews"];
};

export function ServiceTestimonials({
  showTitle = true,
  copy,
}: ServiceTestimonialsProps) {
  const leadIndex = copy
    ? Math.max(
        0,
        testimonials.findIndex((item) => item.name === copy.lead),
      )
    : 0;
  const items = [
    ...testimonials.slice(leadIndex),
    ...testimonials.slice(0, leadIndex),
  ];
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
      {copy ? (
        <h2>{copy.title}</h2>
      ) : showTitle ? (
        <h2>quality work, quality results</h2>
      ) : null}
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
          {items.map((item) => (
            <article key={item.name} className="service-quote-card">
              <Stars rating={item.rating} />
              <p className="service-quote-name">{item.name}</p>
              {item.role ? (
                <p className="service-quote-role">{item.role}</p>
              ) : null}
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
      {copy ? <CtaSet group={copy.cta} /> : <CtaRow />}
    </Reveal>
  );
}
