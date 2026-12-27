"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChoiceList } from "@/components/book/ChoiceList";
import {
  BOOKING_LIMITS,
  INTEREST_OPTIONS,
  ORGANISATION_TYPES,
  isDateBookable,
  isValidEmail,
  londonDateString,
  monthGrid,
  needsSummary,
  organisationNoun,
  shiftMonth,
} from "@/lib/booking";

const weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const STEPS = ["You", "Organisation", "Your project", "Pick a time"] as const;
const CALENDAR_STEP = 4;
const ORGANISATION_LABELS = ORGANISATION_TYPES.map((option) => option.label);

type DayInfo = { date: string; available: boolean };
type SlotInfo = { time: string; available: boolean };

function readableDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}

export function BookingForm() {
  const router = useRouter();
  const today = londonDateString();
  const rootRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState<"next" | "back">("next");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [organisationType, setOrganisationType] = useState("");
  const [summary, setSummary] = useState("");
  const [website, setWebsite] = useState("");
  const [interest, setInterest] = useState("");
  const [message, setMessage] = useState("");
  const [year, setYear] = useState(() => Number(today.slice(0, 4)));
  const [month, setMonth] = useState(() => Number(today.slice(5, 7)));
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [days, setDays] = useState<DayInfo[]>([]);
  const [slots, setSlots] = useState<SlotInfo[]>([]);
  const [loadingMonth, setLoadingMonth] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  const firstName = name.trim();
  const noun = organisationNoun(organisationType);

  const cells = useMemo(() => monthGrid(year, month), [year, month]);
  const availabilityMap = useMemo(() => {
    const map = new Map<string, boolean>();
    for (const day of days) map.set(day.date, day.available);
    return map;
  }, [days]);

  const monthLabel = new Date(Date.UTC(year, month - 1, 1)).toLocaleDateString(
    "en-GB",
    { month: "long", year: "numeric", timeZone: "UTC" },
  );

  useEffect(() => {
    if (!moved.current) return;
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    titleRef.current?.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => {
    if (step === CALENDAR_STEP) router.prefetch("/thank-you");
  }, [step, router]);

  useEffect(() => {
    if (step !== CALENDAR_STEP) return;
    let active = true;
    const start = window.setTimeout(() => {
      if (!active) return;
      setLoadingMonth(true);

      const params = new URLSearchParams({
        year: String(year),
        month: String(month),
      });

      fetch(`/api/book/availability?${params}`)
        .then((res) => res.json())
        .then((data: { days?: DayInfo[] }) => {
          if (!active) return;
          setDays(data.days ?? []);
        })
        .catch(() => {
          if (!active) return;
          setDays(
            cells
              .filter((iso): iso is string => Boolean(iso))
              .map((iso) => ({ date: iso, available: isDateBookable(iso) })),
          );
        })
        .finally(() => {
          if (active) setLoadingMonth(false);
        });
    }, 0);

    return () => {
      active = false;
      window.clearTimeout(start);
    };
  }, [step, year, month, cells]);

  useEffect(() => {
    if (step !== CALENDAR_STEP || !date) {
      const reset = window.setTimeout(() => {
        setSlots([]);
        setLoadingSlots(false);
      }, 0);
      return () => window.clearTimeout(reset);
    }

    let active = true;
    const start = window.setTimeout(() => {
      if (!active) return;
      setLoadingSlots(true);
      setSlots([]);

      const params = new URLSearchParams({
        year: String(year),
        month: String(month),
        date,
      });

      fetch(`/api/book/availability?${params}`)
        .then((res) => res.json())
        .then((data: { slots?: SlotInfo[] }) => {
          if (!active) return;
          setSlots(data.slots ?? []);
        })
        .catch(() => {
          if (!active) return;
          setSlots([]);
        })
        .finally(() => {
          if (active) setLoadingSlots(false);
        });
    }, 0);

    return () => {
      active = false;
      window.clearTimeout(start);
    };
  }, [step, year, month, date]);

  function move(delta: number) {
    const next = shiftMonth(year, month, delta);
    setYear(next.year);
    setMonth(next.month);
    setDate("");
    setTime("");
  }

  function goTo(next: number) {
    moved.current = true;
    setDirection(next > step ? "next" : "back");
    setError("");
    setStatus("idle");
    setStep(next);
  }

  function stepError() {
    if (step === 1) {
      if (!firstName) return "Please enter your first name.";
      if (!isValidEmail(email.trim())) return "Please enter a valid email.";
    }
    if (step === 2) {
      if (!company.trim()) return "Please enter your organisation name.";
      if (!organisationType) return "Please choose your organisation type.";
      if (needsSummary(organisationType)) {
        if (!summary.trim()) return `Please write a short summary of your ${noun}.`;
      } else if (!website.trim()) {
        return "Please enter your website name.";
      }
    }
    if (step === 3) {
      if (!interest) return "Please choose what you'd like to make.";
      if (!message.trim()) return "Please tell me a little about what you'd like.";
    }
    if (step === CALENDAR_STEP && (!date || !time)) {
      return "Please pick a day and a time.";
    }
    return "";
  }

  async function onConfirm() {
    setStatus("sending");
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          organisationType,
          summary,
          website,
          interest,
          message,
          date,
          time,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus("error");
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      router.push("/thank-you");
    } catch {
      setStatus("error");
      setError("I couldn't reach the server. Please try again.");
    }
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const problem = stepError();
    setError(problem);
    if (problem) return;
    if (step < CALENDAR_STEP) goTo(step + 1);
    else void onConfirm();
  }

  const headings = [
    {
      title: "nice, let's start a conversation.",
      lede: "Tell me a bit about yourself and what you'd like to make, then we'll book in a 30 minute chat.",
    },
    {
      title: `great to meet you, ${firstName}.`,
      lede: "Next, I'd love to hear a little about where you work.",
    },
    {
      title: "your project.",
      lede: "What are you hoping to make? It's completely fine if you're still figuring it out.",
    },
    {
      title: `let's find a time, ${firstName}.`,
      lede: "Pick a day and time for a 30 minute introduction call. All times are UK time.",
    },
  ];
  const heading = headings[step - 1];

  return (
    <div className="book-flow" ref={rootRef}>
      <ol className="book-flow-steps" aria-label="Booking progress">
        {STEPS.map((label, index) => {
          const number = index + 1;
          const state =
            number < step ? "is-done" : number === step ? "is-active" : "";
          return (
            <li
              key={label}
              className={state || undefined}
              aria-current={number === step ? "step" : undefined}
            >
              {label}
            </li>
          );
        })}
      </ol>

      <form
        className="book-flow-card"
        onSubmit={onSubmit}
        onChange={() => setError("")}
        noValidate
      >
        <div
          key={step}
          className={`book-flow-panel is-${direction}`}
        >
          <h1 className="book-flow-title" ref={titleRef} tabIndex={-1}>
            {heading.title}
          </h1>
          <p className="book-flow-lede">
            {heading.lede}
          </p>

          {step === 1 ? (
            <>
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
            </>
          ) : null}

          {step === 2 ? (
            <>
              <label className="intro-book-field">
                Organisation name
                <input
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                  autoComplete="organization"
                  maxLength={BOOKING_LIMITS.short}
                  required
                />
              </label>
              <ChoiceList
                label="Organisation type"
                value={organisationType}
                options={ORGANISATION_LABELS}
                onChange={setOrganisationType}
              />
              {needsSummary(organisationType) ? (
                <label key="summary" className="intro-book-field book-flow-reveal">
                  A short summary of your {noun}
                  <textarea
                    value={summary}
                    onChange={(event) => setSummary(event.target.value)}
                    maxLength={BOOKING_LIMITS.long}
                    placeholder={`What does your ${noun} do, and who is it for?`}
                    rows={4}
                    required
                  />
                </label>
              ) : organisationType ? (
                <label key="website" className="intro-book-field book-flow-reveal">
                  Website name
                  <input
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                    autoComplete="url"
                    inputMode="url"
                    autoCapitalize="none"
                    spellCheck={false}
                    maxLength={BOOKING_LIMITS.email}
                    placeholder="yourwebsite.co.uk"
                    required
                  />
                </label>
              ) : null}
            </>
          ) : null}

          {step === 3 ? (
            <>
              <ChoiceList
                label="I'd like to..."
                value={interest}
                columns={2}
                options={INTEREST_OPTIONS}
                onChange={setInterest}
              />
              {interest ? (
                <label className="intro-book-field book-flow-reveal">
                  Tell me a little about what you&apos;d like
                  <textarea
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    maxLength={BOOKING_LIMITS.long}
                    placeholder="Your idea, who it's for, or anything else that would help me understand."
                    rows={4}
                    required
                  />
                </label>
              ) : null}
            </>
          ) : null}

          {step === CALENDAR_STEP ? (
            <>
              <div className="intro-book-cal">
                <div className="intro-book-cal-head">
                  <button type="button" onClick={() => move(-1)} aria-label="Previous month">
                    ←
                  </button>
                  <span>{monthLabel}</span>
                  <button type="button" onClick={() => move(1)} aria-label="Next month">
                    →
                  </button>
                </div>
                <div className="intro-book-cal-grid" role="group" aria-label="Choose a date">
                  {weekdays.map((day) => (
                    <span key={day} className="intro-book-cal-weekday">
                      {day}
                    </span>
                  ))}
                  {cells.map((iso, index) =>
                    iso ? (
                      <button
                        key={iso}
                        type="button"
                        disabled={
                          loadingMonth ||
                          !(availabilityMap.get(iso) ?? isDateBookable(iso))
                        }
                        data-selected={date === iso}
                        aria-pressed={date === iso}
                        aria-label={readableDate(iso)}
                        onClick={() => {
                          setDate(iso);
                          setTime("");
                        }}
                      >
                        {Number(iso.slice(-2))}
                      </button>
                    ) : (
                      <span key={`empty-${index}`} />
                    ),
                  )}
                </div>
                <div className="intro-book-legend" aria-hidden="true">
                  <span>
                    <i className="is-open" /> Available
                  </span>
                  <span>
                    <i className="is-closed" /> Unavailable
                  </span>
                  <span>
                    <i className="is-picked" /> Selected
                  </span>
                </div>
              </div>

              {date ? (
                <div className="intro-book-slots" role="group" aria-label="Choose a time">
                  {loadingSlots ? (
                    <p className="intro-book-hint">Loading times…</p>
                  ) : slots.length === 0 ? (
                    <p className="intro-book-hint">No times are available on this day.</p>
                  ) : (
                    slots.map((slot) => (
                      <button
                        key={slot.time}
                        type="button"
                        disabled={!slot.available}
                        data-selected={time === slot.time}
                        aria-pressed={time === slot.time}
                        onClick={() => setTime(slot.time)}
                      >
                        {slot.time}
                      </button>
                    ))
                  )}
                </div>
              ) : (
                <p className="intro-book-hint">Tap an available day to see times.</p>
              )}
            </>
          ) : null}
        </div>

        {error ? (
          <p className="intro-book-error" role="alert">
            {error}
          </p>
        ) : null}
        <div className="intro-book-actions">
          {step > 1 ? (
            <button
              type="button"
              className="intro-book-back"
              disabled={status === "sending"}
              onClick={() => goTo(step - 1)}
            >
              Back
            </button>
          ) : null}
          <button
            type="submit"
            className="intro-book-next"
            disabled={
              status === "sending" ||
              (step === CALENDAR_STEP && (!date || !time))
            }
          >
            {step < CALENDAR_STEP
              ? "Continue"
              : status === "sending"
                ? "Confirming…"
                : "Confirm booking"}
          </button>
        </div>
      </form>
    </div>
  );
}
