"use client";

type ParallaxProps = {
  speed?: number;
  className?: string;
  children: React.ReactNode;
};

export function Parallax({ speed = 0.15, className, children }: ParallaxProps) {
  return (
    <div data-parallax data-speed={speed} className={className}>
      {children}
    </div>
  );
}
