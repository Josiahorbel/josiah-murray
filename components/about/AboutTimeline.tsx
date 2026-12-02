"use client";

import Image from "next/image";
import { useState } from "react";
import { TypeIn } from "@/components/TypeIn";
import { aboutChapters } from "@/lib/about";

export function AboutTimeline() {
  const [active, setActive] = useState(0);
  const chapter = aboutChapters[active];
  const progress = (active / (aboutChapters.length - 1)) * 100;

  return (
    <div className="about-timeline">
      <div className="about-timeline-track" role="tablist" aria-label="career timeline">
        <div className="about-timeline-rail" aria-hidden="true">
          <div
            className="about-timeline-progress"
            style={{ width: `${progress}%` }}
          />
        </div>

        {aboutChapters.map((item, index) => {
          const state =
            index < active ? "is-done" : index === active ? "is-active" : "is-next";

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`about-tab-${item.id}`}
              aria-selected={index === active}
              aria-controls="about-timeline-panel"
              className={`about-timeline-tab tone-${item.tone} ${state}`}
              onClick={() => setActive(index)}
            >
              <TypeIn
                as="span"
                className="about-timeline-era"
                text={item.era}
              />
              <span className="about-timeline-node" aria-hidden="true">
                <span className="about-timeline-node-inner">
                  {index < active ? "✓" : item.label}
                </span>
              </span>
              <span className="about-timeline-tab-title">{item.title}</span>
              <span className="about-timeline-tab-summary">{item.summary}</span>
            </button>
          );
        })}
      </div>

      <div
        className="about-timeline-panel"
        id="about-timeline-panel"
        role="tabpanel"
        aria-labelledby={`about-tab-${chapter.id}`}
        key={chapter.id}
      >
        <TypeIn
          as="p"
          className="about-timeline-index"
          text={chapter.label}
          onceVisible={false}
        />

        <div className="about-timeline-blocks">
          {chapter.sections.map((section, sectionIndex) => (
            <article
              key={`${chapter.id}-${section.title}`}
              className="about-timeline-block"
            >
              <div className="about-timeline-copy">
                <h2>{section.title}</h2>
                {section.subtitle ? (
                  <p className="about-timeline-subtitle">{section.subtitle}</p>
                ) : null}
                <p className="about-timeline-body">{section.body}</p>
                {sectionIndex === chapter.sections.length - 1 ? (
                  <TypeIn
                    as="p"
                    className="about-timeline-hint"
                    text="click a milestone: left is the start, right is now."
                    onceVisible={false}
                  />
                ) : null}
              </div>

              <div
                className={`about-timeline-media${section.image ? "" : " is-placeholder"}`}
              >
                {section.image ? (
                  <Image
                    src={section.image}
                    alt={`${section.title} | Josiah Murray`}
                    fill
                    sizes="(max-width: 860px) 92vw, 48vw"
                    priority={active === 0 && sectionIndex === 0}
                    style={{
                      objectFit: "cover",
                      objectPosition: section.imagePosition ?? "center",
                      ...(section.imageShiftY
                        ? {
                            transform: `translateY(${section.imageShiftY}) scale(1.12)`,
                            transformOrigin: "center top",
                          }
                        : {}),
                    }}
                  />
                ) : (
                  <span>image coming soon</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
