"use client";

import { useEffect } from "react";

/** What fades and rises into place the first time it scrolls into view. Siblings in one group are staggered.
 *  Leave out anything on an auto-moving track (Experience timeline, marquees): it could sit off-screen sideways and never reveal. */
const REVEAL = [
  ".sec .head",
  ".stat",
  ".stack",
  ".svc article",
  ".exp .intro",
  ".pc",
  ".tile",
  ".prod",
  ".posts",
  ".cta > *",
  ".foot .top",
].join(",");

/**
 * Micro-interactions for /update: scroll reveals and the stat count-up.
 * Content is only hidden once this has run (`.rv-on` on the root), so nothing stays invisible without JS,
 * and nothing moves for visitors who prefer reduced motion.
 */
export default function Motion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".upd");
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = [...root.querySelectorAll<HTMLElement>(REVEAL)];
    const order = new Map<Element, number>();
    for (const el of els) {
      const n = order.get(el.parentElement!) ?? 0;
      order.set(el.parentElement!, n + 1);
      el.style.setProperty("--rv-i", String(Math.min(n, 5)));
      el.classList.add("rv");
    }
    root.classList.add("rv-on");

    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // A fast scroll can skip straight past an element: anything already above the viewport counts as seen.
          if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          el.classList.add("in");
          if (el.classList.contains("stat")) countUp(el.querySelector("b"));
          // Drop the reveal classes once done so the element's own hover transitions apply again.
          timers.push(
            window.setTimeout(() => el.classList.remove("rv", "in"), 1300),
          );
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      root.classList.remove("rv-on");
      els.forEach((el) => el.classList.remove("rv", "in"));
    };
  }, []);

  return null;
}

/** "10+" counts 0 -> 10 and keeps its suffix; anything without a leading number is left alone. */
function countUp(b: HTMLElement | null) {
  const m = b?.textContent?.match(/^(\d+)(.*)$/);
  if (!b || !m) return;
  const end = Number(m[1]),
    rest = m[2],
    t0 = performance.now(),
    dur = 900;
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur);
    b.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + rest;
    if (k < 1) requestAnimationFrame(step);
  };
  b.textContent = "0" + rest;
  requestAnimationFrame(step);
}
