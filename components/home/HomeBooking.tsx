import { BookingPreview } from "@/components/book/BookingPreview";
import { BookingResponseNote } from "@/components/BookingResponseNote";
import { CtaRow, CtaSet } from "@/components/Cta";
import type { LocationPage } from "@/lib/locations/types";
import { Reveal } from "@/lib/motion";

export function HomeBooking({ copy }: { copy?: LocationPage["booking"] }) {
  return (
    <Reveal as="section" className="home-booking" variant="slide-left">
      <div className="home-booking-inner">
        <div className="home-booking-copy">
          <h2>{copy?.title ?? "Let's get started"}</h2>
          <p>
            {copy?.body ??
              "Let's book a quick meeting where we can discuss your projects, rates, and your end goals."}
          </p>
          <BookingResponseNote text={copy?.note} />
          {copy ? (
            <CtaSet group={copy.cta} className="is-tight" />
          ) : (
            <CtaRow className="is-tight" />
          )}
        </div>
        <BookingPreview />
      </div>
    </Reveal>
  );
}
