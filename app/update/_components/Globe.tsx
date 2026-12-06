"use client";

import { useEffect, useRef } from "react";
import { LB_BASE64, PH } from "./globe-data";

// Figma "Element / Orbit Globe (quarter)": all numbers are in the 667px art space.
const A = 667, GR = 452.6, GCY = 667, P0 = (6 * Math.PI) / 180, DR = Math.PI / 180, OR = "#FE5F21";

const ICON: Record<string, React.ReactNode> = {
  growth: <path d="M4 20V11M10 20V5M16 20v-6M2 20h20" />,
  writing: <path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3" />,
  automation: <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />,
  design: <path d="M4 20l4-1L19 8l-3-3L5 16l-1 4zM14 7l3 3" />,
  web: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
    </>
  ),
};

// [name, x, y, size, active]: Figma node frames inside the art
const NODES: [string, number, number, number, boolean?][] = [
  ["writing", 250.1, 112, 42.9],
  ["growth", 90.5, 154.8, 47.6],
  ["automation", 82.4, 366.8, 54.8, true],
  ["design", 325.1, 237.5, 47.6],
  ["web", 396.6, 401.4, 45.3],
];
const pc = (v: number) => ((v / A) * 100).toFixed(3) + "%";

// Land: lat/lon dot grid (1.25° rows, 1.25°/cos(lat) columns, 6° tilt), from the bitmask.
let LAND: [number, number, number][] | null = null;
function land() {
  if (LAND) return LAND;
  const LB = atob(LB_BASE64);
  const out: [number, number, number][] = [];
  let i = 0;
  for (let k = 0; k <= 72; k++) {
    const la = (k * 1.25 + 0.025) * DR, st = 1.25 / Math.max(0.2, Math.cos(k * 1.25 * DR));
    for (let j = 0; j * st < 360 - 1e-6; j++, i++) {
      if ((LB.charCodeAt(i >> 3) >> (i & 7)) & 1) out.push([Math.sin(la), Math.cos(la), (j + PH[k]) * st * DR]);
    }
  }
  return (LAND = out);
}

export default function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const gc = ref.current!;
    const g = gc.getContext("2d");
    if (!g) return;
    const LANDPTS = land();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rot = 0, last = 0, raf = 0;

    function drawGlobe(ts?: number) {
      const r = gc.getBoundingClientRect(), dpr = devicePixelRatio || 1;
      if (r.width && g) {
        if (gc.width !== Math.round(r.width * dpr)) {
          gc.width = Math.round(r.width * dpr);
          gc.height = Math.round(r.height * dpr);
        }
        const k = gc.width / A;
        g.setTransform(k, 0, 0, k, 0, 0);
        g.clearRect(0, 0, A, A);
        // body
        g.beginPath(); g.arc(0, GCY, GR, 0, Math.PI * 2); g.fillStyle = "#0E0A08"; g.fill(); g.fillStyle = "rgba(254,95,33,.04)"; g.fill();
        // grid
        g.strokeStyle = "rgba(255,255,255,.07)"; g.lineWidth = 1.191;
        for (const rx of [135.8, 271.55, 384.7]) { g.beginPath(); g.ellipse(0, GCY, rx, GR, 0, 0, Math.PI * 2); g.stroke(); }
        for (const [y, l] of [[527.2, 430.5], [400.9, 366.1], [300.9, 266.1], [236.5, 139.8]]) { g.beginPath(); g.moveTo(0, y); g.lineTo(l, y); g.stroke(); }
        // dotted land
        const sp = Math.sin(P0), cp = Math.cos(P0);
        for (const [sl, cl, lo0] of LANDPTS) {
          const lo = lo0 - rot, cl0 = Math.cos(lo), c = sp * sl + cp * cl * cl0;
          if (c <= 0) continue;
          const x = GR * cl * Math.sin(lo);
          if (x < -2) continue;
          const y = GCY - GR * (cp * sl - sp * cl * cl0);
          if (y < -2 || y > A + 2) continue;
          const s = 1.191 * (1 + Math.round(c * 4) / 10);
          g.fillStyle = c < 0.35 ? "rgba(254,95,33,.45)" : c < 0.6 ? "rgba(254,95,33,.7)" : "rgba(254,95,33,.95)";
          g.fillRect(x - s / 2, y - s / 2, s, s);
        }
        // rim
        g.beginPath(); g.arc(0, GCY, GR, 0, Math.PI * 2); g.strokeStyle = OR; g.lineWidth = 1.906; g.stroke();
        // pointers (dashed leader + pin) and the static rings around Automation
        const dash = (x1: number, y1: number, x2: number, y2: number) => {
          g.setLineDash([3.573, 4.764]); g.strokeStyle = "rgba(254,95,33,.65)"; g.lineWidth = 1.429;
          g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]);
        };
        const pin = (x: number, y: number) => {
          g.lineWidth = 1.191; g.beginPath(); g.arc(x, y, 8.35, 0, 7); g.strokeStyle = "rgba(254,95,33,.45)"; g.stroke();
          g.beginPath(); g.arc(x, y, 3.55, 0, 7); g.fillStyle = OR; g.fill();
        };
        dash(113.8, 207.2, 109.6, 390.6); dash(408.8, 449.4, 376.4, 527.7); dash(259.6, 156.7, 205.3, 263.5);
        pin(109.55, 390.65); pin(376.35, 527.65); pin(205.35, 263.55);
        g.lineWidth = 1.191;
        g.beginPath(); g.arc(109.8, 394.2, 45.25, 0, 7); g.strokeStyle = "rgba(254,95,33,.35)"; g.stroke();
        g.beginPath(); g.arc(109.8, 394.2, 64.3, 0, 7); g.strokeStyle = "rgba(254,95,33,.15)"; g.stroke();
      }
      if (!reduce && ts !== undefined) {
        const dt = last ? Math.min(64, ts - last) : 16;
        last = ts;
        rot += dt * 0.000035;
        raf = requestAnimationFrame(drawGlobe);
      }
    }

    if (reduce) {
      // static frame, redrawn when the canvas changes size
      drawGlobe();
      const ro = new ResizeObserver(() => drawGlobe());
      ro.observe(gc);
      return () => ro.disconnect();
    }
    raf = requestAnimationFrame(drawGlobe);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="gwrap" aria-hidden="true">
      <div className="globe">
        <canvas ref={ref} />
        {NODES.map(([name, x, y, size, on]) => (
          <div
            key={name}
            className={`node${on ? " on" : ""}`}
            style={{ left: pc(x), top: pc(y), width: pc(size), height: pc(size) }}
            title={name}
          >
            <svg viewBox="0 0 24 24">{ICON[name]}</svg>
          </div>
        ))}
      </div>
    </div>
  );
}
