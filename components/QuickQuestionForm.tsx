"use client";

import { useState } from "react";

export function QuickQuestionForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Quick question",
          email: form.get("email"),
          message: form.get("message"),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };

      if (!res.ok) {
        setStatus("error");
        setError(data.error ?? "Something went wrong.");
        return;
      }

      setStatus("ok");
    } catch {
      setStatus("error");
      setError("I couldn't reach the server. Please try again.");
    }
  }

  if (status === "ok") {
    return (
      <p className="intro-quick-success">
        Got it. I&apos;ll reply by email.
      </p>
    );
  }

  return (
    <form className="intro-quick-form" onSubmit={onSubmit}>
      <label className="intro-book-field">
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label className="intro-book-field">
        Your question
        <textarea name="message" required rows={5} />
      </label>
      <button
        className="intro-book-next"
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send question"}
      </button>
      {status === "error" ? <p className="intro-book-error">{error}</p> : null}
    </form>
  );
}
