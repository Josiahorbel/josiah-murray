import Link from "next/link";
import type { ReactNode } from "react";

const actions = {
  contact: { label: "contact me", href: "/book" },
  book: { label: "book your project", href: "/book" },
  availability: { label: "check availability", href: "/book" },
} as const;

export type CtaAction = keyof typeof actions;

export function ctaDetails(action: CtaAction = "contact") {
  return actions[action];
}
export type CtaTone = "black" | "yellow" | "purple";

export function Cta({
  action = "contact",
  tone = "black",
  href,
}: {
  action?: CtaAction;
  tone?: CtaTone;
  href?: string;
}) {
  const { label, href: fallback } = actions[action];
  return (
    <Link
      className={`btn cta-btn is-${tone}`}
      href={href ?? fallback}
    >
      {label}
    </Link>
  );
}

export function CtaRow({
  children,
  align = "start",
  className,
}: {
  children?: ReactNode;
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <div
      className={`cta-row is-${align}${className ? ` ${className}` : ""}`}
    >
      {children ?? <Cta />}
    </div>
  );
}

export function CtaSet({
  group,
  className,
}: {
  group: {
    buttons: { action?: CtaAction; tone?: CtaTone }[];
    align?: "start" | "center";
  };
  className?: string;
}) {
  return (
    <CtaRow align={group.align} className={className}>
      {group.buttons.map((button, index) => (
        <Cta key={index} action={button.action} tone={button.tone} />
      ))}
    </CtaRow>
  );
}
