"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/lib/motion";

const panels = [
  {
    id: "quality",
    label: "Quality Image",
    headline: "People who value high quality, cinematic & polished imagery",
    body: "Matching the premium standards you set for your business. Clean frames, considered light, and finishes that feel intentional rather than generic: work that sits alongside a brand that already cares how it looks.",
    image: "/images/journey/making-a-mark-in-manchester.png",
    imageAlt: "Polished commercial cinematography still",
    imagePosition: "center center",
    cta: { href: "/gallery", label: "see the work" },
  },
  {
    id: "storytelling",
    label: "Storytelling",
    headline: "People who value emotion-first storytelling",
    body: "Pulling on the heartstrings is one of the strongest ways to get viewers invested in your cause, whether that's a charity film, a brand story, or a documentary chapter. Built for people who lead with feeling, not filler.",
    image: "/images/thumbnails/noas-place/01.png",
    imageAlt: "Family storytelling still from a documentary film",
    imagePosition: "center 35%",
    cta: { href: "/gallery/noas-place", label: "watch a story" },
  },
  {
    id: "craft",
    label: "Artistic Craft",
    headline: "People who value the craft of filmmaking",
    body: "And understand its artistic use. Kit, pacing, colour and the stillness between cuts: made for collaborators who care how a film feels, not just how fast it ships.",
    image: "/images/journey/working-on-the-craft.jpg",
    imageAlt: "Working on the craft of filmmaking",
    imagePosition: "center center",
    cta: { href: "/book", label: "book an introduction" },
  },
] as const;

export function WhoAmIFor() {
  const [active, setActive] = useState(0);

  return (
    <Reveal as="section" className="who-for">
      <h2>who are my services for</h2>
      <p className="who-for-lede">
        A clear fit check: the people these services are built to serve.
      </p>

      <div
        className="who-for-tabs"
        role="tablist"
        aria-label="Who my services are for"
      >
        {panels.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`who-for-tab-${item.id}`}
            aria-selected={index === active}
            aria-controls={`who-for-panel-${item.id}`}
            tabIndex={index === active ? 0 : -1}
            className={`who-for-tab${index === active ? " is-active" : ""}`}
            onClick={() => setActive(index)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="who-for-panels">
        {panels.map((panel, index) => {
          const isActive = index === active;
          return (
            <div
              key={panel.id}
              className={`who-for-panel${isActive ? " is-active" : ""}`}
              role="tabpanel"
              id={`who-for-panel-${panel.id}`}
              aria-labelledby={`who-for-tab-${panel.id}`}
              aria-hidden={!isActive}
            >
              <div className="who-for-panel-copy">
                <h3>{panel.headline}</h3>
                <p>{panel.body}</p>
                <Link className="btn" href={panel.cta.href} tabIndex={isActive ? 0 : -1}>
                  {panel.cta.label}
                </Link>
              </div>
              <div className="who-for-panel-media">
                <Image
                  src={panel.image}
                  alt={panel.imageAlt}
                  fill
                  sizes="(max-width: 860px) 92vw, 42vw"
                  style={{
                    objectFit: "cover",
                    objectPosition: panel.imagePosition,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}
