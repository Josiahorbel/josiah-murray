"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { AboutPhotoCycle } from "@/components/home/AboutPhotoCycle";
import { HandDrawnV } from "@/components/HandDrawnV";
import { TypeIn } from "@/components/TypeIn";
import { Parallax, Reveal } from "@/lib/motion";
import { services } from "@/lib/services";

export function About() {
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
          text="4+ years industry experience and counting."
        />
      </h2>
      <Parallax speed={0.18} className="about-photo">
        <AboutPhotoCycle />
      </Parallax>
      <div className="about-copy">
        <p>
          <strong>
            I&apos;m a videographer and documentary filmmaker based in the
            North.
          </strong>
        </p>
        <p>
          I&apos;ve worked in the industry as an owner-operator, production
          company owner, freelance videographer, photographer and
          documentary filmmaker. I&apos;ve worked with clients such as{" "}
          <strong>NatWest</strong>, <strong>the Electoral Commission</strong>,{" "}
          <strong>Salford University</strong>,{" "}
          <strong>countless local charities</strong>, <strong>UKREiiF</strong>{" "}
          and many more. I work across Yorkshire and Manchester, covering
          Halifax, Bradford, Leeds and Calderdale.
        </p>
        <div className="about-services" ref={rootRef}>
          <button
            type="button"
            className={`btn about-services-trigger${open ? " is-open" : ""}`}
            aria-haspopup="menu"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((current) => !current)}
          >
            <span>explore services</span>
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
      </div>
    </Reveal>
  );
}
