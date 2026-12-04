"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/** Visual blocks to stagger instead of fading a whole TypeIn section. */
const CHILD_TARGETS = [
  "[data-reveal-item]",
  ".about-photo",
  ".about-copy",
  ".project-card-wrap",
  ".featured-gallery-cta",
  ".home-projects-grid > *",
  ".featured-grid > *",
  ".latest-updates-layout",
  ".faq-item",
  ".who-for-tabs",
  ".who-for-panel",
  ".milestones-title",
  ".milestones-cta",
  ".explore-services-inner",
  ".home-booking-copy",
  ".home-booking-inner .intro-book",
  ".intro-book-hero",
  ".intro-book-layout > *",
  ".intro-quick",
  ".intro-quick-photo",
  ".book-where-next-copy",
  ".book-where-next-media",
  ".service-getting-layout > *",
  ".service-working-layout > *",
  ".service-short-intro-inner > *",
  ".service-quotes-viewport",
  ".service-book-cta-inner > *",
  ".book-where-next-inner > *",
  ".gallery-grid > *",
  ".update-item",
  ".page-shell > .lede",
  ".about-hero > *",
  ".about-panel",
  ".project-case-wrap > *",
  ".article-copy",
].join(", ");

let lenis: Lenis | null = null;
let onTick: ((time: number) => void) | null = null;

function readTokens() {
  const styles = getComputedStyle(document.documentElement);
  const duration =
    Number(
      styles.getPropertyValue("--motion-duration").trim().replace("s", ""),
    ) || 0.75;
  const distance =
    Number(
      styles
        .getPropertyValue("--motion-distance")
        .trim()
        .replace("px", ""),
    ) || 28;
  return { duration, distance };
}

function fromVars(variant: string, distance: number) {
  switch (variant) {
    case "fade":
      return { autoAlpha: 0, y: 0, x: 0 };
    case "drop":
      return { autoAlpha: 0, y: -Math.round(distance * 0.7), x: 0 };
    case "slide-left":
      return { autoAlpha: 0, x: distance, y: 0 };
    case "slide-right":
      return { autoAlpha: 0, x: -distance, y: 0 };
    case "fade-up":
    default:
      return { autoAlpha: 0, y: distance, x: 0 };
  }
}

function ownsChild(root: HTMLElement, child: HTMLElement) {
  const nested = child.closest("[data-reveal]");
  return nested === root;
}

function hasTyping(el: HTMLElement) {
  return Boolean(el.querySelector(".type-in")) || el.classList.contains("type-in");
}

function animateTargets(
  targets: HTMLElement[],
  variant: string,
  duration: number,
  distance: number,
  trigger: HTMLElement,
) {
  if (targets.length === 0) return;

  const movable = fromVars(variant, distance);
  const opaque = targets.filter((el) => !hasTyping(el));
  const typed = targets.filter((el) => hasTyping(el));

  const triggerOpts = {
    trigger,
    start: "top 82%",
    once: true,
  } as const;

  if (opaque.length > 0) {
    gsap.from(opaque, {
      ...movable,
      duration,
      ease: "power2.out",
      stagger: opaque.length > 1 ? 0.09 : 0,
      scrollTrigger: triggerOpts,
    });
  }

  // Keep TypeIn readable — slide/drop only, no opacity fade.
  if (typed.length > 0) {
    gsap.from(typed, {
      y: movable.y,
      x: movable.x,
      duration,
      ease: "power2.out",
      stagger: typed.length > 1 ? 0.09 : 0,
      scrollTrigger: triggerOpts,
    });
  }
}

function wireReveal(element: HTMLElement, duration: number, distance: number) {
  if (element.dataset.revealReady === "true") return;

  const variant = element.dataset.reveal ?? "fade-up";
  element.dataset.revealReady = "true";

  if (variant === "none" || variant === "skip") return;
  // Hero already has TypeIn + above-the-fold content.
  if (element.classList.contains("hero")) return;

  const children = Array.from(
    element.querySelectorAll<HTMLElement>(CHILD_TARGETS),
  ).filter((child) => ownsChild(element, child));

  const typing = hasTyping(element);

  if (typing) {
    if (children.length > 0) {
      animateTargets(children, variant, duration, distance, element);
      return;
    }
    // e.g. article copy: fade/slide siblings of TypeIn, leave typing alone
    const siblings = Array.from(element.children).filter(
      (node): node is HTMLElement =>
        node instanceof HTMLElement && !hasTyping(node),
    );
    animateTargets(siblings, variant, duration, distance, element);
    return;
  }

  if (children.length >= 1) {
    animateTargets(children, variant, duration, distance, element);
    return;
  }

  gsap.from(element, {
    ...fromVars(variant, distance),
    duration,
    ease: "power2.out",
    scrollTrigger: {
      trigger: element,
      start: "top 82%",
      once: true,
    },
  });
}

function wireParallax(element: HTMLElement) {
  if (element.dataset.parallaxReady === "true") return;
  element.dataset.parallaxReady = "true";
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
}

export function refreshMotionTargets() {
  const { duration, distance } = readTokens();
  gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
    wireReveal(element, duration, distance);
  });
  gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
    wireParallax(element);
  });
  ScrollTrigger.refresh();
}

export function initMotion() {
  gsap.registerPlugin(ScrollTrigger);

  if (!lenis) {
    lenis = new Lenis({ duration: 1.05 });
    onTick = (time: number) => {
      lenis?.raf(time * 1000);
    };
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
  }

  refreshMotionTargets();

  return () => {
    if (onTick) gsap.ticker.remove(onTick);
    onTick = null;
    lenis?.destroy();
    lenis = null;
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    document.querySelectorAll<HTMLElement>("[data-reveal-ready]").forEach((el) => {
      delete el.dataset.revealReady;
    });
    document
      .querySelectorAll<HTMLElement>("[data-parallax-ready]")
      .forEach((el) => {
        delete el.dataset.parallaxReady;
      });
  };
}
