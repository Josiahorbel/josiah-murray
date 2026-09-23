import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { Reveal } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Book a meeting — Videographer West Yorkshire",
  description:
    "Book a meeting with Josiah Murray, videographer and DoP based in West Yorkshire — Halifax, Bradford, Leeds and Calderdale.",
};

export default function BookPage() {
  return (
    <Reveal as="section" className="form-page">
      <div>
        <h1>&gt; book a meeting</h1>
        <p className="lede">
          weekdays, 10:00–16:00, europe/london. pick a date, then a slot.
          google calendar gets wired in later — for now the form holds the
          request.
        </p>
      </div>
      <BookingForm />
    </Reveal>
  );
}
