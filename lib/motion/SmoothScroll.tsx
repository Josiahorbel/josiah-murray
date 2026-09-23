"use client";

import { useEffect } from "react";
import { useMotionEnabled } from "./useMotion";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const enabled = useMotionEnabled();

  useEffect(() => {
    if (!enabled) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    import("./engine").then(({ initMotion }) => {
      if (cancelled) return;
      cleanup = initMotion();
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [enabled]);

  return children;
}
