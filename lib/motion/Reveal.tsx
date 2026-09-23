"use client";

type RevealTag = "section" | "div" | "h1" | "h2" | "article" | "header";

type RevealProps = {
  as?: RevealTag;
  variant?: "fade-up" | "type";
  className?: string;
  children: React.ReactNode;
};

export function Reveal({
  as: Tag = "div",
  variant = "fade-up",
  className,
  children,
}: RevealProps) {
  return (
    <Tag data-reveal={variant} className={className}>
      {children}
    </Tag>
  );
}
