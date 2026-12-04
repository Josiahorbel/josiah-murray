"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function scrollToAsk() {
  const target = document.getElementById("ask-a-question");
  if (!target) return false;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  return true;
}

/** Scroll to the ask-a-question block when linked via hash or ?ask=1. */
export function BookHashScroll() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const run = () => {
      const wantsAsk =
        window.location.hash === "#ask-a-question" ||
        searchParams.get("ask") === "1";
      if (!wantsAsk) return;

      const frame = window.requestAnimationFrame(() => {
        scrollToAsk();
      });
      const timeout = window.setTimeout(() => {
        scrollToAsk();
      }, 140);

      if (searchParams.get("ask") === "1") {
        router.replace(`${pathname}#ask-a-question`, { scroll: false });
      }

      return () => {
        window.cancelAnimationFrame(frame);
        window.clearTimeout(timeout);
      };
    };

    const cleanupTimers = run();

    const onHashChange = () => {
      if (window.location.hash === "#ask-a-question") {
        scrollToAsk();
      }
    };

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;

      const url = new URL(href, window.location.origin);
      const isAskHash =
        url.hash === "#ask-a-question" &&
        (url.pathname === pathname ||
          url.pathname === `${pathname}/` ||
          href.startsWith("#"));
      if (!isAskHash) return;

      event.preventDefault();
      if (window.location.hash !== "#ask-a-question") {
        window.history.pushState(null, "", `${pathname}#ask-a-question`);
      }
      scrollToAsk();
    };

    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("click", onClick);

    return () => {
      cleanupTimers?.();
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("click", onClick);
    };
  }, [pathname, router, searchParams]);

  return null;
}
