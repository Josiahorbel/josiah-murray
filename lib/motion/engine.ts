"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function initMotion() {
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis();
  const onTick = (time: number) => {
    lenis.raf(time * 1000);
  };

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  const duration =
    Number(
      getComputedStyle(document.documentElement)
        .getPropertyValue("--motion-duration")
        .trim()
        .replace("s", ""),
    ) || 0.9;
  const distance =
    Number(
      getComputedStyle(document.documentElement)
        .getPropertyValue("--motion-distance")
        .trim()
        .replace("px", ""),
    ) || 32;

  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
    const variant = element.dataset.reveal;
    gsap.from(element, {
      y: variant === "fade-up" ? distance : 0,
      opacity: 0,
      duration,
      ease: "power2.out",
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
      },
    });
  });

  gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
    const speed = Number(element.dataset.speed ?? 0.15);
    gsap.to(element, {
      y: () => speed * 140,
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  return () => {
    gsap.ticker.remove(onTick);
    lenis.destroy();
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  };
}
