import type { Metadata } from "next";
import { Suspense } from "react";
import { BookHashScroll } from "@/components/book/BookHashScroll";
import { BookWhereNext } from "@/components/book/BookWhereNext";
import { BookingForm } from "@/components/BookingForm";
import { BookingResponseNote } from "@/components/BookingResponseNote";
import { QuickQuestionForm } from "@/components/QuickQuestionForm";
import { Faq } from "@/components/home/Faq";
import { pageMetadata } from "@/lib/seo";
import { Reveal } from "@/lib/motion";

export const metadata: Metadata = pageMetadata({
  title: "Book an introduction",
  description:
    "Book a 30-minute introduction call with Josiah Murray, videographer and DoP based in West Yorkshire.",
  path: "/book",
});

export default function BookPage() {
  return (
    <div className="intro-book-page">
      <Suspense fallback={null}>
        <BookHashScroll />
      </Suspense>
      <Reveal as="section" className="intro-book-section tone-paper" variant="fade-up">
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

      <Reveal
        as="section"
        id="ask-a-question"
        className="intro-book-section tone-gray"
        variant="slide-right"
      >
        <div className="intro-quick-layout">
          <div className="intro-quick">
            <h2>ask a quick question</h2>
            <p className="intro-quick-lede">
              Prefer to write first? Drop your email and question below.
            </p>
            <QuickQuestionForm />
          </div>
          <div className="intro-quick-photo">
            <div className="intro-quick-photo-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/journey/fitness_commercial_BTS_photo_Josiah_Murray_Videographer_Halifax_Calderdale_West_Yorkshire.jpg"
                alt="Behind the scenes on a fitness commercial shoot"
              />
              <span className="tape tape-winter" aria-hidden="true" />
            </div>
          </div>
        </div>
      </Reveal>

      <Faq showTitle className="book-faq" />

      <BookWhereNext />
    </div>
  );
}
