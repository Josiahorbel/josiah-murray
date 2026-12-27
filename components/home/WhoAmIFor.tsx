"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Cta, CtaRow, CtaSet } from "@/components/Cta";
import type { LocationPage } from "@/lib/locations/types";
import { Reveal } from "@/lib/motion";
import { getService } from "@/lib/services";

const panels = [
  {
    id: "quality",
    label: "Quality Image",
    headline: "People who value high quality, cinematic & polished imagery",
    body: "Matching the premium standards you set for your business. Clean frames, considered light, and finishes that feel intentional rather than generic: work that sits alongside a brand that already cares how it looks.",
    image:
      "/images/thumbnails/natwest/6_Natwest_video_Thumbnail_Josiah_Murray_Videographer_Halifax_Calderdale_West_Yorkshire.jpg",
    imageAlt: "NatWest commercial video still by Josiah Murray",
    imagePosition: "center 58%",
    cta: { href: "/gallery", label: "see the work" },
  },
  {
    id: "storytelling",
    label: "Storytelling",
    headline: "People who value emotion-first storytelling",
    body: "Pulling on the heartstrings is one of the strongest ways to get viewers invested in your cause, whether that's a charity film, a brand story, or a documentary chapter. Built for people who lead with feeling, not filler.",
    image: "/images/thumbnails/noas-place/01.png",
    imageAlt: "Family storytelling still from a documentary film",
    imagePosition: "center center",
    cta: { href: "/gallery/noas-place", label: "watch a story" },
  },
  {
    id: "craft",
    label: "Artistic Craft",
    headline: "People who value the craft of filmmaking",
    body: "And understand its artistic use. Kit, pacing, colour and the stillness between cuts: made for collaborators who care how a film feels, not just how fast it ships.",
    image:
      "/images/thumbnails/cinematic-commercial-montages/Screenshot-2025-06-09-143247.jpg",
    imageAlt: "Cinematic commercial montage still",
    imagePosition: "center center",
    cta: { href: "/book", label: "book an introduction" },
  },
] as const;

export function WhoAmIFor({ copy }: { copy?: LocationPage["whoFor"] }) {
  const items = copy
    ? copy.panels.map((panel, index) => ({
        id: `${panel.service}-${index}`,
        label: panel.label ?? getService(panel.service)?.title ?? panel.service,
        headline: panel.headline,
        body: panel.body,
        image: panel.image.src,
        imageAlt: panel.image.alt,
        imagePosition: panel.image.position ?? "center",
        cta: { href: `/services/${panel.service}`, label: panel.ctaLabel },
      }))
    : panels;
  const [active, setActive] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  function selectPanel(index: number) {
    if (index === active) return;
    setActive(index);
    setAnimKey((key) => key + 1);
  }

  return (
    <Reveal
      as="section"
      className={`who-for${copy ? " is-location" : ""}`}
      variant="drop"
    >
      <h2>{copy?.title ?? "who are my services for"}</h2>
      <p className="who-for-lede">
        {copy?.lede ??
          "A clear fit check: the people these services are built to serve."}
      </p>

      <div
        className="who-for-tabs"
        role="tablist"
        aria-label="Who my services are for"
      >
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`who-for-tab-${item.id}`}
            aria-selected={index === active}
            aria-controls={`who-for-panel-${item.id}`}
            tabIndex={index === active ? 0 : -1}
            className={`who-for-tab${index === active ? " is-active" : ""}`}
            onClick={() => selectPanel(index)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="who-for-panels">
        {items.map((panel, index) => {
          const isActive = index === active;
          return (
            <div
              key={panel.id}
              className={`who-for-panel${isActive ? " is-active" : ""}`}
              role="tabpanel"
              id={`who-for-panel-${panel.id}`}
              aria-labelledby={`who-for-tab-${panel.id}`}
              aria-hidden={!isActive}
              data-anim={isActive ? animKey : undefined}
            >
              <div className="who-for-panel-copy">
                <h3 className="who-for-drop who-for-drop-title">
                  {panel.headline}
                </h3>
                <p className="who-for-drop who-for-drop-body">{panel.body}</p>
                <Link
                  className="btn who-for-drop who-for-drop-cta"
                  href={panel.cta.href}
                  tabIndex={isActive ? 0 : -1}
                >
                  {panel.cta.label}
                </Link>
              </div>
              <div className="who-for-panel-media who-for-drop who-for-drop-media">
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
      {copy ? (
        <CtaSet group={copy.cta} />
      ) : (
        <CtaRow align="center">
          <Cta />
          <Cta action="book" tone="purple" />
        </CtaRow>
      )}
    </Reveal>
  );
}
