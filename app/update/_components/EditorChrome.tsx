"use client";

import { useEffect, useRef, useState } from "react";

type Chrome = {
  top: number;
  height: number;
  gx: number;
  lines: number;
  xs: number[];
  junctions: { x: number; y: number }[];
};

/**
 * Editor chrome: line-number gutter, vertical rules and junction squares.
 * Must be rendered as the last child of `.page`. Everything is measured from the
 * real layout: the gutter starts at the hero (not the sticky nav, which moves on
 * scroll) and stops at the CTA. Recomputed on resize, font load and via ResizeObserver.
 * The two mobile junctions under the header live in UpdateNav so they stay sticky.
 */
export default function EditorChrome() {
  const ref = useRef<HTMLDivElement>(null);
  const [c, setC] = useState<Chrome | null>(null);

  useEffect(() => {
    const page = ref.current?.parentElement;
    if (!page) return;
    const hero = page.querySelector<HTMLElement>("#hero");
    // Pages without the orange CTA (Contact) end the rules at the footer.
    const cta = page.querySelector<HTMLElement>("#contact") ?? page.querySelector<HTMLElement>(".foot");
    if (!hero || !cta) return;

    function layout() {
      const w = innerWidth,
        mob = w < 768,
        tab = w < 1200;
      const top = hero!.offsetTop,
        height = cta!.offsetTop - top;
      const gx = mob ? 28 : tab ? 44 : 52;
      const xs = [gx + 0.5];
      if (mob) xs.push(page!.clientWidth - 12 + 0.5);
      // Desktop: What I do → Latest writing. Tablet adds Stats and Stack. Mobile: both rules.
      const secs = [
        ...page!.querySelectorAll<HTMLElement>(".stats,.stack,.sec"),
      ].filter(
        (s) =>
          mob ||
          tab ||
          !(s.classList.contains("stats") || s.classList.contains("sec-lined")),
      );
      const junctions = secs.flatMap((s) =>
        xs.map((x) => ({ x, y: s.offsetTop })),
      );
      setC({
        top,
        height,
        gx,
        lines: Math.max(0, Math.floor((height - 6) / 24)),
        xs,
        junctions,
      });
    }

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(page);
    addEventListener("resize", layout);
    addEventListener("load", layout);
    document.fonts?.ready.then(layout);
    return () => {
      ro.disconnect();
      removeEventListener("resize", layout);
      removeEventListener("load", layout);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true">
      {c && (
        <>
          <div
            className="gut"
            style={{ top: c.top, height: c.height, width: c.gx }}
          >
            <div className="nums">
              {Array.from({ length: c.lines }, (_, i) => i + 1).join("\n")}
            </div>
          </div>
          {c.xs.length > 1 && (
            <div
              className="gut gut-r"
              style={{
                top: c.top,
                height: c.height,
                width: `calc(100% - ${c.xs[1] - 0.5}px)`,
              }}
            />
          )}
          {c.xs.map((x) => (
            <div
              className="vline"
              key={x}
              style={{ left: x - 0.5, top: c.top, height: c.height }}
            />
          ))}
          {c.junctions.map((j) => (
            <span
              className="jn"
              key={`${j.x}-${j.y}`}
              style={{ left: j.x, top: j.y }}
            />
          ))}
        </>
      )}
    </div>
  );
}
