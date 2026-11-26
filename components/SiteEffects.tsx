"use client";

import { useEffect } from "react";

/** Elements that fade in on scroll, with an optional direction class. */
const REVEAL_GROUPS: [string, string][] = [
  [".s-head", ""],
  [".ba-side", ""],
  [".team-left .member", "from-left"],
  [".team-right .member", "from-right"],
  [".team-hub", "zoom"],
  ["#payments .split > div:first-child", "from-left"],
  [".rules-wrap", "from-right"],
  [".check-list li", ""],
  [".arches", ""],
  [".arch", ""],
  [".records", "from-left"],
  [".showcase-copy", "from-right"],
  [".highlights li", ""],
  [".price-card", "zoom"],
  [".site-copy", "from-left"],
  [".site-stage", "from-right"],
  [".faq", ""],
  [".invite", "zoom"],
  [".footer-grid > div", ""],
];

/**
 * Page-wide motion: scroll progress bar, scroll reveals, count-up numbers and the
 * calendar pop-in stagger. Classes are only added here, so content shows without JS.
 */
export default function SiteEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    // Scroll progress
    const progress = document.querySelector<HTMLElement>(".scroll-progress");
    const onScroll = () => {
      if (!progress) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.setProperty("--p", max > 0 ? (window.scrollY / max).toFixed(4) : "0");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    // Calendar cell indexes for the pop-in stagger
    document
      .querySelectorAll<HTMLElement>(".cal-grid i")
      .forEach((cell, n) => cell.style.setProperty("--i", String(n)));

    if (!reduceMotion && "IntersectionObserver" in window) {
      // Scroll reveal
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
      );
      REVEAL_GROUPS.forEach(([selector, variant]) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
          const index = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
          el.classList.add("reveal");
          if (variant) el.classList.add(variant);
          el.style.setProperty("--d", (Math.min(index, 5) * 0.1).toFixed(2) + "s");
          revealObs.observe(el);
        });
      });
      cleanups.push(() => revealObs.disconnect());

      // Count-up numbers
      const countObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            countObs.unobserve(el);
            const target = parseFloat(el.dataset.count ?? "0");
            const prefix = el.dataset.prefix !== undefined ? el.dataset.prefix : "Rs ";
            let start: number | null = null;
            const step = (ts: number) => {
              if (start === null) start = ts;
              const t = Math.min((ts - start) / 1600, 1);
              const eased = 1 - Math.pow(1 - t, 3);
              el.textContent = prefix + Math.round(target * eased).toLocaleString("en-US");
              if (t < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          });
        },
        { threshold: 0.6 },
      );
      document.querySelectorAll("[data-count]").forEach((el) => countObs.observe(el));
      cleanups.push(() => countObs.disconnect());
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
