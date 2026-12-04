"use client";

import { useEffect, useMemo, useState } from "react";
import {
  INTEREST_OPTIONS,
  isDateBookable,
  londonDateString,
  monthGrid,
  shiftMonth,
  type InterestOption,
} from "@/lib/booking";

const weekdays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const STEPS = [
  { id: 1, label: "Your details" },
  { id: 2, label: "Your project" },
  { id: 3, label: "Pick a time" },
] as const;

type DayInfo = { date: string; available: boolean };
type SlotInfo = { time: string; available: boolean };

export function BookingForm() {
  const today = londonDateString();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [interest, setInterest] = useState<InterestOption | "">("");
  const [year, setYear] = useState(() => Number(today.slice(0, 4)));
  const [month, setMonth] = useState(() => Number(today.slice(5, 7)));
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [days, setDays] = useState<DayInfo[]>([]);
  const [slots, setSlots] = useState<SlotInfo[]>([]);
  const [loadingMonth, setLoadingMonth] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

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

  const progress = ((step - 1) / (STEPS.length - 1)) * 100;

  useEffect(() => {
    if (step !== 3) return;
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
    if (step !== 3 || !date) {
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

  function goNext() {
    setError("");
    if (step === 1) {
      if (!name.trim()) {
        setError("Please enter your name.");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setError("Please enter a valid email.");
        return;
      }
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!company.trim()) {
        setError("Please enter your business name.");
        return;
      }
      if (!interest) {
        setError("Please select what you're interested in.");
        return;
      }
      setStep(3);
    }
  }

  async function onConfirm() {
    setStatus("sending");
    setError("");

    const res = await fetch("/api/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        company,
        interest,
        date,
        time,
      }),
    });
    const data = (await res.json()) as { error?: string };

    if (!res.ok) {
      setStatus("error");
      setError(data.error ?? "Something went wrong.");
      return;
    }

    setStatus("ok");
  }

  if (status === "ok") {
    return (
      <div className="intro-book intro-book-success">
        <h2>You&apos;re booked in</h2>
        <p>
          {date} at {time} · Europe/London. I&apos;ll send a confirmation to{" "}
          {email}.
        </p>
      </div>
    );
  }

  return (
    <div className="intro-book">
      <div className="intro-book-progress" aria-hidden="true">
        <div className="intro-book-progress-track">
          <div
            className="intro-book-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <ol className="intro-book-steps">
          {STEPS.map((item) => (
            <li
              key={item.id}
              className={
                item.id === step
                  ? "is-active"
                  : item.id < step
                    ? "is-done"
                    : undefined
              }
            >
              <span className="intro-book-step-dot">{item.id}</span>
              <span className="intro-book-step-label">{item.label}</span>
            </li>
          ))}
        </ol>
      </div>

      <div key={step} className="intro-book-panel">
        {step === 1 ? (
          <>
            <h2>Your details</h2>
            <p className="intro-book-lede">
              Start with your name and email so I can confirm the introduction
              call.
            </p>
            <div className="intro-book-fields-row">
              <label className="intro-book-field">
                Full name
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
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
                  required
                />
              </label>
            </div>
          </>
        ) : null}

        {step === 2 ? (
          <>
            <h2>Your project</h2>
            <p className="intro-book-lede">
              Tell me about the business and what you need help with.
            </p>
            <label className="intro-book-field">
              Business name
              <input
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                autoComplete="organization"
                required
              />
            </label>
            <fieldset className="intro-book-interest">
              <legend>What are you interested in?</legend>
              <div className="intro-book-interest-options">
                {INTEREST_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={
                      interest === option
                        ? "intro-book-chip is-selected"
                        : "intro-book-chip"
                    }
                    onClick={() => setInterest(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
          </>
        ) : null}

        {step === 3 ? (
          <>
            <h2>Pick a time</h2>
            <p className="intro-book-lede">
              30 minutes · choose an available day, then a slot. Times in
              Europe/London.
            </p>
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
              <div className="intro-book-cal-grid" role="grid" aria-label="Choose a date">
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
              <div className="intro-book-slots" role="list">
                {loadingSlots ? (
                  <p className="intro-book-hint">Loading times…</p>
                ) : (
                  slots.map((slot) => (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={!slot.available}
                      data-selected={time === slot.time}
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

      <div className="intro-book-actions">
        {step > 1 ? (
          <button
            type="button"
            className="intro-book-back"
            onClick={() => {
              setError("");
              setStep((current) => current - 1);
            }}
          >
            Back
          </button>
        ) : (
          <span />
        )}

        {step < 3 ? (
          <button type="button" className="intro-book-next" onClick={goNext}>
            Continue
          </button>
        ) : (
          <button
            type="button"
            className="intro-book-next"
            disabled={!date || !time || status === "sending"}
            onClick={onConfirm}
          >
            {status === "sending" ? "Confirming…" : "Confirm booking"}
          </button>
        )}
      </div>

      {error ? <p className="intro-book-error">{error}</p> : null}
    </div>
  );
}
