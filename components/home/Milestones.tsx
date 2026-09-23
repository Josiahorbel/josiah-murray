"use client";

import { useRef } from "react";
import { TypeIn } from "@/components/TypeIn";
import { Reveal } from "@/lib/motion";

const milestones = [
  {
    era: "2021 – 2022",
    title: "first rolls",
    tone: "paper" as const,
    body: "Started assisting on West Yorkshire sets, learning rooms, lenses and how to stay quiet when the take is working.",
  },
  {
    era: "2023",
    title: "operating for real",
    tone: "summer" as const,
    body: "Moved into DoP and operator seats on charity films, campus work and smaller commercials around Calderdale and Leeds.",
  },
  {
    era: "2024",
    title: "brand & community",
    tone: "winter" as const,
    body: "NatWest, Noa's Place and community documentary days — briefs that needed pace, trust and a small kit footprint.",
  },
  {
    era: "2025 – now",
    title: "full service",
    tone: "midnight" as const,
    body: "Full-service videography, edits and short-form documentary work across Halifax, Bradford, Leeds and further out.",
  },
];

export function Milestones() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  function scrollByCard(direction: -1 | 1) {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelector<HTMLElement>(".milestone-card");
    const amount = (card?.offsetWidth ?? 280) + 16;
    scroller.scrollBy({ left: direction * amount, behavior: "smooth" });
  }

  return (
    <Reveal as="section" className="milestones">
      <div className="milestones-head">
        <TypeIn as="p" className="milestones-kicker" text="the path so far" />
        <span className="milestones-rule" aria-hidden="true" />
      </div>
      <h2>&gt; milestones &amp; impact</h2>

      <div className="milestones-track-wrap">
        <div className="milestones-line" aria-hidden="true" />
        <div className="milestones-scroller" ref={scrollerRef}>
          {milestones.map((item) => (
            <article
              key={item.era}
              className={`milestone-card tone-${item.tone}`}
            >
              <span className="milestone-dot" aria-hidden="true" />
              <TypeIn as="p" className="milestone-era" text={item.era} />
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="milestones-controls">
        <div className="milestones-ticks" aria-hidden="true" />
        <div className="milestones-arrows">
          <button
            type="button"
            aria-label="previous milestone"
            onClick={() => scrollByCard(-1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="next milestone"
            onClick={() => scrollByCard(1)}
          >
            →
          </button>
        </div>
      </div>
    </Reveal>
  );
}
