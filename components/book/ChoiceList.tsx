import { useId, type ReactNode } from "react";
import type { InterestOption, OrganisationType } from "@/lib/booking";

type Choice = InterestOption | OrganisationType;

const icons: Record<Choice, ReactNode> = {
  "Registered company": (
    <>
      <path d="M4 20V5h10v15M14 10h6v10M3 20h18" />
      <path d="M7.5 9h3M7.5 13h3M7.5 17h3" />
    </>
  ),
  "Registered charity": (
    <path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" />
  ),
  CIC: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0M15.5 5.8a3 3 0 0 1 0 5.4M17.5 14a5.5 5.5 0 0 1 3 5" />
    </>
  ),
  "Sole trader": (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </>
  ),
  "Event shoot": (
    <>
      <rect x="4" y="5.5" width="16" height="14.5" rx="2" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
    </>
  ),
  "Mini commercial": (
    <>
      <rect x="3" y="6" width="13" height="12" rx="2" />
      <path d="m16 10.5 5-3v9l-5-3" />
    </>
  ),
  "Brand story": (
    <>
      <path d="M5 5.5A1.5 1.5 0 0 1 6.5 4H19v14H6.5A1.5 1.5 0 0 0 5 19.5v-14Z" />
      <path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19M9 8.5h6M9 12h4" />
    </>
  ),
  "Product shoot": (
    <>
      <path d="m12 3.5 8 4.5v8l-8 4.5L4 16V8l8-4.5Z" />
      <path d="m4 8 8 4.5L20 8M12 12.5v8" />
    </>
  ),
  "Donation appeal": (
    <>
      <rect x="4" y="9" width="16" height="4" rx="1" />
      <path d="M5.5 13v7h13v-7M12 9v11M12 9c-1.5-3.5-5-4-5-2s3 2 5 2Zm0 0c1.5-3.5 5-4 5-2s-3 2-5 2Z" />
    </>
  ),
  Documentary: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4" />
    </>
  ),
  "I don't know": (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.7 9.5a2.4 2.4 0 0 1 4.6.8c0 1.7-2.3 2-2.3 3.5M12 16.8v.1" />
    </>
  ),
  Other: (
    <>
      <path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.9L12 18.5l-1.8-5.8-5.7-1.9L10.2 9 12 3.5Z" />
      <path d="M18.5 16.5v4M16.5 18.5h4" />
    </>
  ),
};

export function ChoiceList({
  label,
  value,
  options,
  onChange,
  columns = 1,
}: {
  label: string;
  value: string;
  options: readonly Choice[];
  onChange: (value: string) => void;
  columns?: 1 | 2;
}) {
  const name = useId();
  return (
    <fieldset className="book-choices">
      <legend>{label}</legend>
      <div className={`book-choices-list${columns === 2 ? " is-two" : ""}`}>
        {options.map((option) => (
          <label
            key={option}
            className={`book-choice${value === option ? " is-selected" : ""}`}
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
            />
            <span className="book-choice-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {icons[option]}
              </svg>
            </span>
            <span className="book-choice-label">{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
