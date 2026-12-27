"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Cta } from "@/components/Cta";
import { HandDrawnV } from "@/components/HandDrawnV";
import { TypeIn } from "@/components/TypeIn";
import { Reveal } from "@/lib/motion";

const milestones: {
  era: string;
  title: string;
  tone: "paper" | "summer" | "winter" | "midnight";
  body: ReactNode;
}[] = [
  {
    era: "2021 – 2022",
    title: "Starting Out",
    tone: "paper",
    body: "Working with charities as a volunteer. I refined my skills at film school, learning cinematography, storytelling, and becoming fluent with camera work.",
  },
  {
    era: "2023",
    title: "Moving into the Industry",
    tone: "summer",
    body: "Started working as a DoP, camera operator, and documentary filmmaker, working with charities, small organisations, and brands around Manchester and Calderdale.",
  },
  {
    era: "2024 – 2025",
    title: "brand & community",
    tone: "winter",
    body: (
      <>
        I worked with NatWest, the Electoral Commission, Salford Business School
        and University. The projects with the Electoral Commission drove{" "}
        <strong>hundreds of thousands of views and awareness</strong> around
        remembering to vote in your local elections and bringing your ID with
        you.
      </>
    ),
  },
  {
    era: "2026 – now",
    title: "full service",
    tone: "midnight",
    body: "Producing two documentaries due to release with premieres, both for charities, while working with many brands, organisations, and charities to produce incredible results utilising storytelling.",
  },
];

const AUTO_SCROLL_MS = 4500;

export function Milestones() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      const idle = window.setTimeout(() => setInView(true), 0);
      return () => window.clearTimeout(idle);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || !inView || userPaused) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const id = window.setInterval(() => {
      const maxScroll = scroller.scrollWidth - scroller.clientWidth;
      if (maxScroll <= 4) return;

      const cards = Array.from(
        scroller.querySelectorAll<HTMLElement>(".milestone-card"),
      );
      if (cards.length === 0) return;

      const currentLeft = scroller.scrollLeft;
      const nextCard =
        cards.find((card) => card.offsetLeft > currentLeft + 12) ?? cards[0];
      const target =
        nextCard === cards[0] && currentLeft > maxScroll * 0.6
          ? 0
          : nextCard.offsetLeft;

      scroller.scrollTo({ left: target, behavior: "smooth" });
    }, AUTO_SCROLL_MS);

    return () => window.clearInterval(id);
  }, [inView, userPaused]);

  return (
    <Reveal
      as="section"
      className={`milestones${inView ? " is-inview" : ""}`}
      variant="fade-up"
    >
      <div ref={sectionRef}>
        <div className="milestones-head">
          <TypeIn as="p" className="milestones-kicker" text="the path so far" />
          <span className="milestones-rule" aria-hidden="true" />
        </div>
        <h2 className="heading-with-v milestones-title">
          <HandDrawnV direction="right" />
          <span>milestones &amp; impact</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="hand-drawn-sword"
            src="/images/icons/sword.webp"
            alt=""
            width={22}
            height={22}
            decoding="async"
            aria-hidden="true"
          />
        </h2>

        <div className="milestones-track-wrap">
          <div className="milestones-line" aria-hidden="true" />
          <div
            ref={scrollerRef}
            className="milestones-scroller"
            onPointerDown={() => setUserPaused(true)}
            onTouchStart={() => setUserPaused(true)}
            onWheel={() => setUserPaused(true)}
          >
            {milestones.map((item, index) => (
              <article
                key={item.era}
                className={`milestone-card tone-${item.tone}`}
                style={{ transitionDelay: inView ? `${index * 0.5}s` : "0s" }}
              >
                <span className="milestone-dot" aria-hidden="true" />
                <TypeIn as="p" className="milestone-era" text={item.era} />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="milestones-cta">
          <Link className="btn" href="/about">
            learn more about me
          </Link>
          <Cta />
        </div>
      </div>
    </Reveal>
  );
}
