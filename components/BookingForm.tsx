"use client";

import { useMemo, useState } from "react";
import {
  getSlots,
  isDateBookable,
  monthGrid,
  shiftMonth,
  londonDateString,
} from "@/lib/booking";

const weekdays = ["mo", "tu", "we", "th", "fr", "sa", "su"];

export function BookingForm() {
  const today = londonDateString();
  const [year, setYear] = useState(() => Number(today.slice(0, 4)));
  const [month, setMonth] = useState(() => Number(today.slice(5, 7)));
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  const cells = useMemo(() => monthGrid(year, month), [year, month]);
  const slots = date ? getSlots(date) : [];
  const monthLabel = new Date(Date.UTC(year, month - 1, 1)).toLocaleDateString(
    "en-GB",
    { month: "long", year: "numeric", timeZone: "UTC" },
  );

  function move(delta: number) {
    const next = shiftMonth(year, month, delta);
    setYear(next.year);
    setMonth(next.month);
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = new FormData(event.currentTarget);
    const payload = {
      name: form.get("name"),
      email: form.get("email"),
      company: form.get("company"),
      message: form.get("message"),
      date,
      time,
    };

    const res = await fetch("/api/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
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
      <p className="success">
        held {date} at {time}. i&apos;ll confirm by email — this is a demo
        booking until google calendar is connected.
      </p>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="cal-wrap">
        <div className="cal-head">
          <button type="button" onClick={() => move(-1)} aria-label="previous month">
            ←
          </button>
          <span>{monthLabel}</span>
          <button type="button" onClick={() => move(1)} aria-label="next month">
            →
          </button>
        </div>
        <div className="cal" role="grid" aria-label="choose a date">
          {weekdays.map((day) => (
            <span key={day}>{day}</span>
          ))}
          {cells.map((iso, index) =>
            iso ? (
              <button
                key={iso}
                type="button"
                disabled={!isDateBookable(iso)}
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
        {date ? (
          <div className="slots" role="list">
            {slots.map((slot) => (
              <button
                key={slot.time}
                type="button"
                disabled={!slot.available}
                data-selected={time === slot.time}
                onClick={() => setTime(slot.time)}
              >
                {slot.time}
              </button>
            ))}
          </div>
        ) : (
          <p className="form-status">pick a weekday, then a time.</p>
        )}
      </div>

      <label>
        name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        company / project
        <input name="company" autoComplete="organization" />
      </label>
      <label>
        what are we talking about?
        <textarea name="message" />
      </label>

      <button className="btn" type="submit" disabled={!date || !time || status === "sending"}>
        {status === "sending" ? "holding the slot…" : "request the meeting"}
      </button>
      {status === "error" ? <p className="form-status">{error}</p> : null}
    </form>
  );
}
