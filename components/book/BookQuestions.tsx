"use client";

import { useEffect, useRef, useState } from "react";
import { BookingResponseNote } from "@/components/BookingResponseNote";
import { BOOKING_LIMITS, isValidEmail } from "@/lib/booking";

export type FaqGroup = {
  label: string;
  items: readonly { question: string; answer: string }[];
};

function quickScrollTo(target: HTMLElement) {
  const start = window.scrollY;
  const shift = new DOMMatrixReadOnly(getComputedStyle(target).transform).m42;
  const end = Math.max(0, target.getBoundingClientRect().top - shift + start - 24);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, end);
    return;
  }
  const began = performance.now();
  const duration = 320;
  const frame = (now: number) => {
    const t = Math.min(1, (now - began) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    window.scrollTo(0, start + (end - start) * eased);
    if (t < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

function QuestionForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    if (!name.trim()) return setError("Please enter your first name.");
    if (!isValidEmail(email.trim())) return setError("Please enter a valid email.");
    if (message.trim().length < 8) return setError("Please write a short question.");

    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus("idle");
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      setStatus("ok");
    } catch {
      setStatus("idle");
      setError("I couldn't reach the server. Please try again.");
    }
  }

  if (status === "ok") {
    return (
      <div className="book-flow-card" role="status">
        <h2 className="book-flow-title">thanks, {name.trim()}.</h2>
        <p className="book-flow-lede">
          I&apos;ve got your question and I&apos;ll reply to {email.trim()} soon.
        </p>
      </div>
    );
  }

  return (
    <form
      className="book-flow-card"
      onSubmit={onSubmit}
      onChange={() => setError("")}
      noValidate
    >
      <h2 className="book-flow-title" tabIndex={-1} id="ask-a-question-title">
        ask me a question.
      </h2>
      <p className="book-flow-lede">
        Prefer to write first? Send your question over and I&apos;ll reply by email.
      </p>
      <label className="intro-book-field">
        First name
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="given-name"
          maxLength={BOOKING_LIMITS.short}
          placeholder="Your first name"
          required
        />
      </label>
      <label className="intro-book-field">
        Email
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          maxLength={BOOKING_LIMITS.email}
          placeholder="you@example.com"
          required
        />
      </label>
      <label className="intro-book-field">
        Your question
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          maxLength={5000}
          rows={4}
          required
        />
      </label>
      {error ? (
        <p className="intro-book-error" role="alert">
          {error}
        </p>
      ) : null}
      <div className="intro-book-actions">
        <button
          type="submit"
          className="intro-book-next"
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending…" : "Send question"}
        </button>
      </div>
    </form>
  );
}

function BookFaqs({ groups }: { groups: FaqGroup[] }) {
  const [active, setActive] = useState(0);
  const group = groups[active];

  return (
    <section className="book-faqs" aria-labelledby="book-faqs-title">
      <h2 className="book-flow-title" id="book-faqs-title">
        frequently asked questions.
      </h2>
      <div className="book-faqs-tabs" role="group" aria-label="Question topics">
        {groups.map((item, index) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={index === active}
            className={index === active ? "is-active" : undefined}
            onClick={() => setActive(index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div key={group.label} className="book-faqs-list">
        {group.items.map((item) => (
          <details key={item.question} className="book-faq-item">
            <summary>
              {item.question}
              <span className="book-faq-icon" aria-hidden="true" />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function BookQuestions({ groups }: { groups: FaqGroup[] }) {
  const [open, setOpen] = useState(false);
  const [visit, setVisit] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  function reveal() {
    setOpen(true);
    setVisit((count) => count + 1);
  }

  useEffect(() => {
    const fromUrl = () => {
      if (
        window.location.hash === "#ask-a-question" ||
        new URLSearchParams(window.location.search).get("ask") === "1"
      ) {
        reveal();
      }
    };
    const id = window.setTimeout(fromUrl, 0);
    window.addEventListener("hashchange", fromUrl);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("hashchange", fromUrl);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!visit || !section) return;
    const id = requestAnimationFrame(() => {
      quickScrollTo(section);
      document
        .getElementById("ask-a-question-title")
        ?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(id);
  }, [visit]);

  return (
    <div className="book-questions">
      <div className="book-ask-trigger">
        <button
          type="button"
          className="book-ask-button"
          aria-expanded={open}
          aria-controls="ask-a-question"
          onClick={reveal}
        >
          I&apos;d like to ask a question
        </button>
      </div>
      <div className="book-flow-note">
        <BookingResponseNote />
      </div>
      {open ? (
        <div className="book-questions-body" id="ask-a-question" ref={sectionRef}>
          <QuestionForm />
          <BookFaqs groups={groups} />
        </div>
      ) : null}
    </div>
  );
}
