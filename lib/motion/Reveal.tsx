"use client";

type RevealTag = "section" | "div" | "h1" | "h2" | "article" | "header";

type RevealProps = {
  as?: RevealTag;
  variant?: "fade-up" | "type";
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
