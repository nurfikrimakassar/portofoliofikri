"use client";

import { useEffect, useRef } from "react";

/** CTA dot-wave texture (hidden on mobile via CSS). */
export default function DotWave() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wv = ref.current!;
    const w2 = wv.getContext("2d");
    if (!w2) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t = 0, raf = 0;

    function wave() {
      const r = wv.getBoundingClientRect(), dpr = devicePixelRatio || 1;
      if (r.width && w2) {
        if (wv.width !== Math.round(r.width * dpr)) {
          wv.width = Math.round(r.width * dpr);
          wv.height = Math.round(r.height * dpr);
        }
        const W = wv.width, H = wv.height, st = 12 * dpr;
        w2.clearRect(0, 0, W, H);
        for (let y = st / 2; y < H; y += st)
          for (let x = st / 2; x < W; x += st) {
            const v = 0.5 + 0.5 * Math.sin((x * 0.012) / dpr + (y * 0.02) / dpr + t);
            const fade = Math.min(1, (x / W) * 1.8);
            const rr = (0.6 + 2 * v * v) * dpr;
            w2.fillStyle = `rgba(255,240,230,${(0.12 + 0.35 * v) * fade})`;
            w2.beginPath();
            w2.arc(x, y, rr, 0, 7);
            w2.fill();
          }
      }
      if (!reduce) {
        t += 0.02;
        raf = requestAnimationFrame(wave);
      }
    }

    if (reduce) {
      wave();
      const ro = new ResizeObserver(() => wave());
      ro.observe(wv);
      return () => ro.disconnect();
    }
    raf = requestAnimationFrame(wave);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
