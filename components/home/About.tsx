"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Cta } from "@/components/Cta";
import { AboutPhotoCycle } from "@/components/home/AboutPhotoCycle";
import { HandDrawnV } from "@/components/HandDrawnV";
import { RichText } from "@/components/locations/RichText";
import { TypeIn } from "@/components/TypeIn";
import type { LocationPage } from "@/lib/locations/types";
import { Parallax, Reveal } from "@/lib/motion";
import { services } from "@/lib/services";

export function About({ copy }: { copy?: LocationPage["about"] }) {
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <Reveal as="section" className="about" variant="fade-up">
      <h2 className="about-heading heading-with-v">
        <HandDrawnV direction="right" />
        <TypeIn
          as="span"
          text={copy?.title ?? "4+ years industry experience and counting."}
          {...(copy
            ? { minDuration: 0.9, maxDuration: 1.3, fitDuration: true }
            : {})}
        />
      </h2>
      <Parallax speed={0.18} className="about-photo">
        <AboutPhotoCycle photos={copy?.photos} />
      </Parallax>
      <div className="about-copy">
        {copy ? (
          copy.paragraphs.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} />
            </p>
          ))
        ) : (
          <>
            <p>
              <strong>
                I&apos;m a videographer and documentary filmmaker based in
                Halifax.
              </strong>
            </p>
            <p>
              I&apos;ve worked in the industry as an owner-operator, production
              company owner, freelance videographer, photographer and
              documentary filmmaker. I&apos;ve worked with clients such as{" "}
              <strong>NatWest</strong>, <strong>the Electoral Commission</strong>,{" "}
              <strong>Salford University</strong>,{" "}
              <strong>countless local charities</strong>, <strong>UKREiiF</strong>{" "}
              and many more. I work across Yorkshire and Manchester, covering{" "}
              <Link href="/videographer/halifax">Halifax</Link>, Bradford,{" "}
              <Link href="/videographer/leeds">Leeds</Link> and Calderdale.
            </p>
          </>
        )}
        <div className="about-actions">
          <div className="about-services" ref={rootRef}>
            <button
              type="button"
              className={`btn about-services-trigger${open ? " is-open" : ""}`}
              aria-haspopup="menu"
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((current) => !current)}
            >
              <span>{copy?.servicesLabel ?? "explore services"}</span>
              <span className="about-services-caret" aria-hidden="true">
                <HandDrawnV direction={open ? "up" : "down"} />
              </span>
            </button>
            <ul
              id={menuId}
              className={`about-services-menu${open ? " is-open" : ""}`}
              role="menu"
              hidden={!open}
            >
              {services.map((service) => (
                <li key={service.slug} role="none">
                  <Link
                    href={`/services/${service.slug}`}
                    role="menuitem"
                    className="about-services-option"
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Cta action={copy?.cta.action} tone={copy?.cta.tone} />
        </div>
      </div>
    </Reveal>
  );
}
