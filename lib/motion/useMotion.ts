"use client";

import { useEffect, useState } from "react";
import { MOTION_ENABLED } from "./config";

export function useMotionEnabled() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!MOTION_ENABLED) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return enabled;
}
