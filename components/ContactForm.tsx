"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = new FormData(event.currentTarget);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        message: form.get("message"),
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
      <p className="success">
        got it. i&apos;ll reply by email — this is a demo inbox until the
        contact webhook is connected.
      </p>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        question
        <textarea name="message" required />
      </label>
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "sending…" : "send"}
      </button>
      {status === "error" ? <p className="form-status">{error}</p> : null}
    </form>
  );
}
