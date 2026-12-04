"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useMotionEnabled } from "./useMotion";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const enabled = useMotionEnabled();
  const pathname = usePathname();
  const cleanupRef = useRef<(() => void) | undefined>(undefined);
  const refreshRef = useRef<(() => void) | undefined>(undefined);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;

    import("./engine").then(({ initMotion, refreshMotionTargets }) => {
      if (cancelled) return;
      cleanupRef.current = initMotion();
      refreshRef.current = refreshMotionTargets;
    });

    return () => {
      cancelled = true;
      cleanupRef.current?.();
      cleanupRef.current = undefined;
      refreshRef.current = undefined;
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    // Soft refresh after client navigations so new [data-reveal] nodes wire up.
    const id = window.setTimeout(() => {
      refreshRef.current?.();
    }, 40);
    return () => window.clearTimeout(id);
  }, [enabled, pathname]);

  return children;
}
