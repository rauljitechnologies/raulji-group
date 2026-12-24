"use client";

import { useEffect } from "react";

/**
 * Motion for the services hub and the registration pages: a scroll progress
 * bar, and a short rise as content below the fold comes into view.
 *
 * It used to carry a drifting hero glow, a 3D tilt, a cursor spotlight on
 * every card, parallax frames and a headline that was clipped out of view
 * while it animated in. All of that was decoration, some of it ran for as long
 * as the page was open, and the headline is the first thing a visitor came to
 * read (master rules 1, 24 and 27). Removed 2026-12-24.
 *
 * The page is complete without this: content is only hidden once an observer
 * is ready to reveal it, and reduced motion keeps only the progress bar.
 */
const EASE = "cubic-bezier(.2,.7,.2,1)";

export function PageFx({ rootId, revealFrom = 1 }: { rootId: string; revealFrom?: number }) {
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;

    const bar = root.querySelector<HTMLElement>("[data-progress]");
    const onScroll = () => {
      const h = document.documentElement;
      if (bar) bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const stop = () => window.removeEventListener("scroll", onScroll);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return stop;

    // One reveal per section rather than one per paragraph, for whatever
    // starts below the fold.
    const targets = [...root.querySelectorAll<HTMLElement>(":scope > section")]
      .slice(revealFrom)
      .map((section) => section.firstElementChild as HTMLElement | null)
      .filter((el): el is HTMLElement => !!el && el.getBoundingClientRect().top > innerHeight);
    targets.forEach((el) => (el.style.opacity = "0"));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.style.opacity = "";
          el.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], {
            duration: 450,
            easing: EASE,
          });
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    targets.forEach((el) => io.observe(el));

    return () => {
      stop();
      io.disconnect();
      targets.forEach((el) => (el.style.opacity = ""));
    };
  }, [rootId, revealFrom]);

  return null;
}
