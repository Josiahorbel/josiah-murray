"use client";

import Image from "next/image";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { TypeIn } from "@/components/TypeIn";
import { aboutChapters } from "@/lib/about";

function subscribeMobile(onChange: () => void) {
  const media = window.matchMedia("(max-width: 860px)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getMobileSnapshot() {
  return window.matchMedia("(max-width: 860px)").matches;
}

function getServerMobileSnapshot() {
  return false;
}

/** Fixed snake geometry in a 100×100 viewBox — left/right rails + 3 row ys */
const PATH_LEFT = 30;
const PATH_RIGHT = 70;
const PATH_ROWS = [14, 50, 86];
const PATH_RADIUS = 6;

function snakePoints(count: number) {
  const points: { x: number; y: number }[] = [];
  for (let i = 0; i < count; i += 1) {
    const row = Math.floor(i / 2);
    const col = i % 2;
    const goesRight = row % 2 === 0;
    const onRight = goesRight ? col === 1 : col === 0;
    points.push({
      x: onRight ? PATH_RIGHT : PATH_LEFT,
      y: PATH_ROWS[row] ?? PATH_ROWS[PATH_ROWS.length - 1],
    });
  }
  return points;
}

function buildRoundedPath(
  points: { x: number; y: number }[],
  radius = PATH_RADIUS,
) {
  if (points.length < 2) return "";

  let d = `M ${points[0].x} ${points[0].y}`;

  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1];
    const curr = points[i];
    const next = points[i + 1];

    if (!next) {
      d += ` L ${curr.x} ${curr.y}`;
      break;
    }

    const inDx = curr.x - prev.x;
    const inDy = curr.y - prev.y;
    const outDx = next.x - curr.x;
    const outDy = next.y - curr.y;
    const inLen = Math.hypot(inDx, inDy) || 1;
    const outLen = Math.hypot(outDx, outDy) || 1;
    const turns =
      Math.abs(inDx * outDy - inDy * outDx) > 0.001 ||
      inDx * outDx + inDy * outDy < 0;

    if (!turns) {
      d += ` L ${curr.x} ${curr.y}`;
      continue;
    }

    const r = Math.min(radius, inLen / 2, outLen / 2);
    const before = {
      x: curr.x - (inDx / inLen) * r,
      y: curr.y - (inDy / inLen) * r,
    };
    const after = {
      x: curr.x + (outDx / outLen) * r,
      y: curr.y + (outDy / outLen) * r,
    };

    d += ` L ${before.x} ${before.y} Q ${curr.x} ${curr.y} ${after.x} ${after.y}`;
  }

  return d;
}

const MOBILE_POINTS = snakePoints(aboutChapters.length);
const MOBILE_PATH = buildRoundedPath(MOBILE_POINTS);

const mobilePathTitles: Record<string, ReactNode> = {
  "starting-out": (
    <>
      working/
      <br />
      studying
    </>
  ),
  "dean-clough-studio": "The Studio",
};

function TimelineTab({
  item,
  index,
  active,
  onSelect,
  className,
  layout = "stack",
}: {
  item: (typeof aboutChapters)[number];
  index: number;
  active: number;
  onSelect: (index: number) => void;
  className: string;
  layout?: "stack" | "path-left" | "path-right";
}) {
  const state =
    index < active ? "is-done" : index === active ? "is-active" : "is-next";
  const pathTitle = mobilePathTitles[item.id] ?? item.title;

  const copy = (
    <span className="about-path-copy">
      <span className="about-timeline-era">{item.era}</span>
      <span className="about-timeline-tab-title">{pathTitle}</span>
    </span>
  );

  const node = (
    <span className="about-timeline-node" aria-hidden="true">
      <span className="about-timeline-node-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="about-timeline-node-icon"
          src={item.icon}
          alt=""
          width={46}
          height={46}
          decoding="async"
          loading="lazy"
        />
      </span>
    </span>
  );

  return (
    <button
      type="button"
      role="tab"
      id={`about-tab-${item.id}`}
      aria-selected={index === active}
      aria-controls={`about-timeline-panel-${item.id}`}
      className={`${className} tone-${item.tone} ${state}`}
      onClick={() => onSelect(index)}
    >
      {layout === "stack" ? (
        <>
          <TypeIn as="span" className="about-timeline-era" text={item.era} />
          {node}
          <span className="about-timeline-tab-title">{item.title}</span>
          <span className="about-timeline-tab-summary">{item.summary}</span>
        </>
      ) : layout === "path-left" ? (
        <>
          {copy}
          {node}
        </>
      ) : (
        <>
          {node}
          {copy}
        </>
      )}
    </button>
  );
}

export function AboutTimeline() {
  const [active, setActive] = useState(0);
  const isMobile = useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getServerMobileSnapshot,
  );
  const chapter = aboutChapters[active];
  const progress = (active / (aboutChapters.length - 1)) * 100;

  return (
    <div className="about-timeline">
      {!isMobile ? (
        <div
          className="about-timeline-track"
          role="tablist"
          aria-label="career timeline"
        >
          <div className="about-timeline-rail" aria-hidden="true">
            <div
              className="about-timeline-progress"
              style={{ width: `${progress}%` }}
            />
          </div>

          {aboutChapters.map((item, index) => (
            <TimelineTab
              key={item.id}
              item={item}
              index={index}
              active={active}
              onSelect={setActive}
              className="about-timeline-tab"
            />
          ))}
        </div>
      ) : (
        <div className="about-path" role="tablist" aria-label="career timeline">
          <svg
            className="about-path-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={MOBILE_PATH}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className="about-path-nodes">
            {aboutChapters.map((item, index) => {
              const point = MOBILE_POINTS[index];
              const side = point.x === PATH_LEFT ? "left" : "right";

              return (
                <div
                  key={item.id}
                  className={`about-path-cell is-${side}`}
                  style={{
                    left: `${point.x}%`,
                    top: `${point.y}%`,
                  }}
                >
                  <TimelineTab
                    item={item}
                    index={index}
                    active={active}
                    onSelect={setActive}
                    className={`about-timeline-tab about-path-tab is-${side}`}
                    layout={side === "left" ? "path-left" : "path-right"}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {aboutChapters.map((item, chapterIndex) => {
        const isActive = chapterIndex === active;
        return (
          <div
            key={item.id}
            className={`about-timeline-panel${isActive ? " is-active" : ""}`}
            id={`about-timeline-panel-${item.id}`}
            role="tabpanel"
            aria-labelledby={`about-tab-${item.id}`}
            hidden={!isActive}
          >
            <TypeIn
              as="p"
              className="about-timeline-index"
              text={item.label}
              onceVisible={false}
            />

            <div className="about-timeline-blocks">
              {item.sections.map((section, sectionIndex) => (
                <article
                  key={`${item.id}-${section.title}`}
                  className="about-timeline-block"
                >
                  <div className="about-timeline-copy">
                    <h2>{section.title}</h2>
                    {section.subtitle ? (
                      <p className="about-timeline-subtitle">
                        {section.subtitle}
                      </p>
                    ) : null}
                    <p className="about-timeline-body">{section.body}</p>
                    {isActive &&
                    sectionIndex === item.sections.length - 1 ? (
                      <TypeIn
                        key={isMobile ? "hint-mobile" : "hint-desktop"}
                        as="p"
                        className="about-timeline-hint"
                        text={
                          isMobile
                            ? "follow the path: top is the start, bottom is now."
                            : "click a milestone: left is the start, right is now."
                        }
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
                        priority={chapterIndex === 0 && sectionIndex === 0}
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
        );
      })}
      {/* Keep a stable reference for the active chapter label used by CSS hooks */}
      <span className="sr-only" aria-live="polite">
        {chapter.title}
      </span>
    </div>
  );
}
