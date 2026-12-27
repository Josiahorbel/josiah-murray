export function BookingResponseNote({
  text = "I will get back to you within 24 hours.",
}: {
  text?: string;
}) {
  return (
    <div className="booking-response-note">
      <svg
        className="booking-response-note-icon"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M12 8.25V12l2.75 1.75"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>{text}</span>
    </div>
  );
}
