import { BookingForm } from "@/components/BookingForm";
import { BookingResponseNote } from "@/components/BookingResponseNote";
import { Reveal } from "@/lib/motion";

export function ServiceBookCta() {
  return (
    <Reveal as="section" className="service-book-cta" variant="fade-up">
      <div className="service-book-cta-inner">
        <div className="service-book-cta-copy">
          <h2>Book a short chat with me</h2>
          <p>30 minutes · pick an available day, then select a time.</p>
          <BookingResponseNote />
        </div>
        <BookingForm />
      </div>
    </Reveal>
  );
}
