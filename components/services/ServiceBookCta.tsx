import { BookingPreview } from "@/components/book/BookingPreview";
import { BookingResponseNote } from "@/components/BookingResponseNote";
import { CtaRow } from "@/components/Cta";
import { Reveal } from "@/lib/motion";

export function ServiceBookCta() {
  return (
    <Reveal as="section" className="service-book-cta" variant="fade-up">
      <div className="service-book-cta-inner">
        <div className="service-book-cta-copy">
          <h2>Book a short chat with me</h2>
          <p>30 minutes · pick an available day, then select a time.</p>
          <BookingResponseNote />
          <CtaRow className="is-tight" />
        </div>
        <BookingPreview />
      </div>
    </Reveal>
  );
}
