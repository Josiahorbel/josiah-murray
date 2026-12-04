"use client";

import { useState } from "react";
import { HandDrawnPlus } from "@/components/HandDrawnPlus";
import { faqs } from "@/lib/faqs";
import { Reveal } from "@/lib/motion";

type FaqProps = {
  showTitle?: boolean;
  className?: string;
};

export function Faq({ showTitle = false, className }: FaqProps) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Reveal
      as="section"
      className={`faq${className ? ` ${className}` : ""}`}
      variant="fade-up"
    >
      <h2 className={showTitle ? "faq-title" : "sr-only"}>
        {showTitle ? "FAQ" : "faq"}
      </h2>
      <div className="faq-grid">
        {faqs.map((item, index) => {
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
    </Reveal>
  );
}
