"use client";

import { useState } from "react";
import { CtaRow, CtaSet } from "@/components/Cta";
import { HandDrawnPlus } from "@/components/HandDrawnPlus";
import { faqs } from "@/lib/faqs";
import type { LocationPage } from "@/lib/locations/types";
import { Reveal } from "@/lib/motion";

type FaqProps = {
  showTitle?: boolean;
  className?: string;
  copy?: LocationPage["faq"];
};

export function Faq({ showTitle = false, className, copy }: FaqProps) {
  const items = copy?.items ?? faqs;
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Reveal
      as="section"
      className={`faq${className ? ` ${className}` : ""}${copy ? " is-location" : ""}`}
      variant="fade-up"
    >
      {copy ? (
        <h2 className="faq-title">{copy.title}</h2>
      ) : (
        <h2 className={showTitle ? "faq-title" : "sr-only"}>
          {showTitle ? "FAQ" : "faq"}
        </h2>
      )}
      <div className="faq-grid">
        {items.map((item, index) => {
          const isOpen = open === index;
          return (
            <div
              key={item.question}
              className={`faq-item${isOpen ? " is-open" : ""}`}
            >
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${index}`}
                id={`faq-trigger-${index}`}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span>{item.question}</span>
                <span className="faq-icon" aria-hidden="true">
                  {isOpen ? (
                    "−"
                  ) : (
                    <HandDrawnPlus className="hand-drawn-plus" />
                  )}
                </span>
              </button>
              <div
                className="faq-answer"
                id={`faq-panel-${index}`}
                role="region"
                aria-labelledby={`faq-trigger-${index}`}
                aria-hidden={!isOpen}
              >
                <div className="faq-answer-inner">
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {copy ? <CtaSet group={copy.cta} /> : <CtaRow />}
    </Reveal>
  );
}
