"use client";

type RevealTag = "section" | "div" | "h1" | "h2" | "article" | "header";

export type RevealVariant =
  | "fade-up"
  | "fade"
  | "drop"
  | "slide-left"
  | "slide-right"
  | "none";

type RevealProps = {
  as?: RevealTag;
  variant?: RevealVariant;
  className?: string;
  id?: string;
  children: React.ReactNode;
};

export function Reveal({
  as: Tag = "div",
  variant = "fade-up",
  className,
  id,
  children,
}: RevealProps) {
  return (
    <Tag data-reveal={variant} className={className} id={id}>
      {children}
    </Tag>
  );
}
