"use client";

import { useEffect, useState } from "react";

const VARIATION_FOUR = [
  "/images/icons/plus-4.webp",
  "/images/icons/plus-4-bold.webp",
] as const;

const OTHER_VARIATIONS = [
  "/images/icons/plus-1.webp",
  "/images/icons/plus-2.webp",
  "/images/icons/plus-3.webp",
] as const;

function pickPlusSrc() {
  // Variation 4 shows up ~50% of the time.
  if (Math.random() < 0.5) {
    return VARIATION_FOUR[Math.floor(Math.random() * VARIATION_FOUR.length)];
  }
  return OTHER_VARIATIONS[Math.floor(Math.random() * OTHER_VARIATIONS.length)];
}

type HandDrawnPlusProps = {
  className?: string;
};

export function HandDrawnPlus({ className }: HandDrawnPlusProps) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const idle = window.setTimeout(() => setSrc(pickPlusSrc()), 0);
    return () => window.clearTimeout(idle);
  }, []);

  if (!src) {
    return <span className={className} aria-hidden="true" />;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={src}
      alt=""
      width={18}
      height={18}
      decoding="async"
      aria-hidden="true"
    />
  );
}
