"use client";

import { useState } from "react";
import { HandDrawnPlus } from "@/components/HandDrawnPlus";
import { Reveal } from "@/lib/motion";

const faqs = [
  {
    question: "How long have you been in the industry?",
    answer:
      "Just over four years. I started assisting on local West Yorkshire shoots and have been operating as a DoP and videographer ever since: commercials, charity films, and documentary work across the North.",
  },
  {
    question: "What areas do you shoot?",
    answer:
      "I'm based in West Yorkshire and shoot regularly across Halifax, Bradford, Leeds and Calderdale. Happy to travel further across the North of England when the brief needs it.",
  },
  {
    question: "What type of projects do you work on?",
    answer:
      "Commercials, brand films, charity and non-profit content, documentary pieces, talking-heads, and event / training media. If the story needs a camera and a clear eye, I'll usually say yes, then we talk scope.",
  },
  {
    question: "What are your rates?",
    answer:
      "Rates depend on the day rate, crew size, kit and deliverables. A half-day talking-head sits differently to a multi-location commercial. Book an introduction and I'll send a clear quote for your brief, with no vague day rates buried in fine print.",
  },
  {
    question: "How soon can I start working with you?",
    answer:
      "Often within a couple of weeks, sometimes sooner if a gap opens. Peak weeks fill up, so the earlier we lock a date the better. Drop a message or book a slot and we'll find the next available window.",
  },
  {
    question: "Do you work on short films?",
    answer:
      "Yes, when the script, schedule and kit list make sense. I've operated on short-form narrative and am open to passion projects as well as paid commissions. Send the treatment through and I'll tell you straight if I can do it justice.",
  },
] as const;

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
