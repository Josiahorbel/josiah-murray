"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/lib/motion";

const stages = [
  {
    id: "pre-production",
    label: "pre-production",
    summary: "Brief, treatment and a plan that holds on the day.",
    detail: [
      "We lock the story, locations, kit list and schedule before a camera leaves the bag.",
      "Treatments, shot lists and call sheets so everyone knows what the film is doing and why.",
      "Placeholder copy for moodboards, access notes and the decisions that save hours once you are rolling.",
    ],
    image: "/images/journey/trusted-by-agencies.png",
    imageAlt: "Planning and pre-production for a film shoot",
  },
  {
    id: "video-production",
    label: "video production",
    summary: "On-set coverage with a calm crew and a clear eye.",
    detail: [
      "Lighting, framing and sound that serve the brief without turning the room upside down.",
      "A DoP who listens while rolling, so the take you need is the one that makes the cut.",
      "Placeholder copy for multi-cam options, interview setups and the stills that come back with the rushes.",
    ],
    image: "/images/about/gallery-cta-bts.jpg",
    imageAlt: "Video production and cinematography on set",
  },
  {
    id: "editing-delivery",
    label: "editing & delivery",
    summary: "Cut, grade and handoff ready for every screen you need.",
    detail: [
      "Picture, sound and colour finished in a room built for reviews, not borrowed desks.",
      "Social cuts, long-form masters and exports named so your team can find them without a scavenger hunt.",
      "Placeholder copy for feedback rounds, captions and the final package landing when you said it would.",
    ],
    image: "/images/journey/dean-clough-studio.jpeg",
    imageAlt: "Editing suite and delivery workspace",
  },
] as const;

export function ServiceGetting() {
  const [active, setActive] = useState(0);
  const current = stages[active];

  return (
    <Reveal as="section" className="service-getting">
      <h2>what you&apos;re getting</h2>
      <div className="service-getting-layout">
        <div className="service-getting-list" role="tablist" aria-label="What you're getting">
          {stages.map((stage, index) => {
            const isOpen = index === active;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                id={`getting-tab-${stage.id}`}
                aria-selected={isOpen}
                aria-controls={`getting-panel-${stage.id}`}
                className={`service-getting-item${isOpen ? " is-open" : ""}`}
                onClick={() => setActive(index)}
              >
                <span className="service-getting-item-head">
                  <span className="service-getting-index">0{index + 1}</span>
                  <span className="service-getting-label">{stage.label}</span>
                </span>
                <span className="service-getting-summary">{stage.summary}</span>
                <span
                  className="service-getting-detail"
                  id={`getting-panel-${stage.id}`}
                  role="tabpanel"
                  aria-labelledby={`getting-tab-${stage.id}`}
                  aria-hidden={!isOpen}
                >
                  <span className="service-getting-detail-inner">
                    {stage.detail.map((paragraph) => (
                      <span key={paragraph} className="service-getting-p">
                        {paragraph}
                      </span>
                    ))}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="service-getting-media" aria-live="polite">
          {stages.map((stage, index) => (
            <div
              key={stage.id}
              className={`service-getting-frame${index === active ? " is-active" : ""}`}
            >
              <Image
                src={stage.image}
                alt={index === active ? stage.imageAlt : ""}
                fill
                sizes="(max-width: 900px) 92vw, 46vw"
                style={{ objectFit: "cover" }}
                priority={index === 0}
              />
            </div>
          ))}
          <p className="service-getting-caption">{current.label}</p>
        </div>
      </div>
    </Reveal>
  );
}
