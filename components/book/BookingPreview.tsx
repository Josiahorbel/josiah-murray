import Link from "next/link";

const steps = [
  ["Say hello", "Your first name and email."],
  ["Tell me about your organisation", "What you do and who it's for."],
  ["Share your project idea", "A rough idea is plenty to start with."],
  ["Pick a time", "Choose a slot for a 30 minute introduction call."],
] as const;

export function BookingPreview() {
  return (
    <div className="book-preview">
      <h3>how booking works</h3>
      <ol>
        {steps.map(([title, body], index) => (
          <li key={title}>
            <span className="book-preview-index" aria-hidden="true">
              {index + 1}
            </span>
            <div>
              <strong>{title}</strong>
              <p>{body}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link className="btn cta-btn is-black" href="/book">
        start a conversation
      </Link>
    </div>
  );
}
