"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { HandDrawnV } from "@/components/HandDrawnV";
import { Reveal } from "@/lib/motion";
import { services, type Service } from "@/lib/services";

export function ExploreServices({
  label = "Explore my services",
  initial = services[0].slug,
}: {
  label?: string;
  initial?: Service["slug"];
}) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<Service["slug"]>(initial);
  const selected =
    services.find((service) => service.slug === selectedSlug) ?? services[0];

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

  function selectService(slug: Service["slug"]) {
    setSelectedSlug(slug);
    setOpen(false);
  }

  return (
    <Reveal as="section" className="explore-services" variant="fade-up">
      <div className="explore-services-inner">
        <p className="explore-services-label" id={`${listId}-label`}>
          {label}
        </p>
        <div className="explore-services-select-wrap" ref={rootRef}>
          <button
            type="button"
            className={`explore-services-select${open ? " is-open" : ""}`}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={listId}
            aria-labelledby={`${listId}-label`}
            onClick={() => setOpen((current) => !current)}
          >
            <span className="explore-services-value">{selected.title}</span>
            <span className="explore-services-caret" aria-hidden="true">
              <HandDrawnV direction={open ? "up" : "down"} />
            </span>
          </button>
          <ul
            id={listId}
            className={`explore-services-menu${open ? " is-open" : ""}`}
            role="listbox"
            aria-labelledby={`${listId}-label`}
            hidden={!open}
          >
            {services.map((service) => {
              const isActive = service.slug === selected.slug;
              return (
                <li key={service.slug} role="option" aria-selected={isActive}>
                  <Link
                    href={`/services/${service.slug}`}
                    className={`explore-services-option${isActive ? " is-active" : ""}`}
                    tabIndex={open ? 0 : -1}
                    onClick={() => selectService(service.slug)}
                  >
                    {service.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}
