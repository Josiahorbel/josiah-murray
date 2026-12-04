import { BookingForm } from "@/components/BookingForm";
import { BookingResponseNote } from "@/components/BookingResponseNote";
import { Reveal } from "@/lib/motion";

export function HomeBooking() {
  return (
    <Reveal as="section" className="home-booking" variant="slide-left">
      <div className="home-booking-inner">
        <div className="home-booking-copy">
          <h2>Let&apos;s get started</h2>
          <p>
            Let&apos;s book a quick meeting where we can discuss your projects,
            rates, and your end goals.
          </p>
          <BookingResponseNote />
        </div>
        <BookingForm />
      </div>
    </Reveal>
  );
}
