import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { BookingResponseNote } from "@/components/BookingResponseNote";
import { QuickQuestionForm } from "@/components/QuickQuestionForm";
import { Reveal } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Book an introduction | Videographer West Yorkshire",
  description:
    "Book a 30-minute introduction call with Josiah Murray, videographer and DoP based in West Yorkshire.",
};

export default function BookPage() {
  return (
    <div className="intro-book-page">
      <Reveal as="section" className="intro-book-section tone-paper">
        <div className="intro-book-layout">
          <div className="intro-book-hero">
            <p className="intro-book-kicker">Book a call</p>
            <h1>Introduction call</h1>
            <p className="lede">
              30 minutes · pick an available day, then select a time.
            </p>
            <BookingResponseNote />
          </div>
          <BookingForm />
        </div>
      </Reveal>

      <Reveal as="section" className="intro-book-section tone-gray">
        <div className="intro-quick">
          <h2>ask a quick question</h2>
          <p className="intro-quick-lede">
            Prefer to write first? Drop your email and question below.
          </p>
          <QuickQuestionForm />
        </div>
      </Reveal>
    </div>
  );
}
