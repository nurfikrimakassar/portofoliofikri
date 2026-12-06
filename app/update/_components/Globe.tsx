"use client";

import { useEffect, useRef } from "react";
import { LB_BASE64, PH } from "./globe-data";

// Figma "Globe Orbit": 1/4 version (≥768px, art 667×667, centre (0,667)) or 1/2 version
// (<768px, art 1200×667, centre (600,670)). All numbers are in Figma art space.
// The globe turns right; 28 skill nodes ride an outer orbit (r 535, every 90/7°) the opposite way.
// Ported from the handoff's code/globe-orbit.js; keep the constants and maths as-is.
const AH = 667, GR = 452.6, RO = 535, STEP = 90 / 7, P0 = (6 * Math.PI) / 180, DR = Math.PI / 180, OR = "#FE5F21";
const HALF_QUERY = "(max-width: 767px)";

const ICON: Record<string, React.ReactNode> = {
  growth: <path d="M4 20V11M10 20V5M16 20v-6M2 20h20" />,
  writing: <path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3" />,
  design: <path d="M4 20l4-1L19 8l-3-3L5 16l-1 4zM14 7l3 3" />,
  web: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
    </>
  ),
};
// node sizes from the Figma node frames; 28 nodes make a full ring, icons cycle like in Figma
const KINDS: [string, number][] = [["growth", 47.6], ["writing", 42.9], ["design", 47.6], ["web", 45.3]];
const ORBIT = Array.from({ length: 28 }, (_, i) => ({ kind: KINDS[i % 4], a0: 0.5 + i * STEP }));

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
  const globeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const gc = ref.current!;
    const g = gc.getContext("2d");
    if (!g) return;
    const nodeEls = [...globeRef.current!.querySelectorAll<HTMLElement>(".node")];
    const LANDPTS = land();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mq = matchMedia(HALF_QUERY);
    let HALF = false, AW = 667, CX = 0, GCY = 667;
    let rot = 0, orb = 0, last = 0, raf = 0;

    function setGlobeMode(half: boolean) {
      HALF = half; AW = half ? 1200 : 667; CX = half ? 600 : 0; GCY = half ? 670 : 667;
      ORBIT.forEach((o, i) => {
        const e = nodeEls[i].style;
        e.width = ((o.kind[1] / AW) * 100).toFixed(3) + "%";
        e.height = ((o.kind[1] / AH) * 100).toFixed(3) + "%";
      });
      gc.width = 0; // force a canvas resize on the next frame
    }

    function placeNodes() {
      ORBIT.forEach((o, i) => {
        const a = (o.a0 - orb) * DR, x = CX + RO * Math.sin(a), y = GCY - RO * Math.cos(a), e = nodeEls[i].style, h = o.kind[1] / 2;
        e.left = (((x - h) / AW) * 100).toFixed(3) + "%";
        e.top = (((y - h) / AH) * 100).toFixed(3) + "%";
        e.visibility = y - h > AH || (!HALF && x + h < 0) ? "hidden" : "visible";
      });
    }

    function drawGlobe(ts?: number) {
      const r = gc.getBoundingClientRect(), dpr = devicePixelRatio || 1;
      if (r.width && g) {
        if (gc.width !== Math.round(r.width * dpr)) {
          gc.width = Math.round(r.width * dpr);
          gc.height = Math.round(r.height * dpr);
        }
        const k = gc.width / AW;
        g.setTransform(k, 0, 0, k, 0, 0);
        g.clearRect(0, 0, AW, AH);
        // body
        g.beginPath(); g.arc(CX, GCY, GR, 0, Math.PI * 2); g.fillStyle = "#0E0A08"; g.fill(); g.fillStyle = "rgba(254,95,33,.04)"; g.fill();
        // grid
        g.strokeStyle = "rgba(255,255,255,.07)"; g.lineWidth = 1.191;
        for (const rx of [135.8, 271.55, 384.7]) { g.beginPath(); g.ellipse(CX, GCY, rx, GR, 0, 0, Math.PI * 2); g.stroke(); }
        if (HALF) { g.beginPath(); g.moveTo(CX, GCY - GR); g.lineTo(CX, AH); g.stroke(); }
        for (const [y, l] of [[527.2, 430.5], [400.9, 366.1], [300.9, 266.1], [236.5, 139.8]]) {
          g.beginPath(); g.moveTo(HALF ? CX - l : 0, y); g.lineTo(CX + l, y); g.stroke();
        }
        // dotted land (turns right: lo = lo0 + rot)
        const sp = Math.sin(P0), cp = Math.cos(P0);
        for (const [sl, cl, lo0] of LANDPTS) {
          const lo = lo0 + rot, cl0 = Math.cos(lo), c = sp * sl + cp * cl * cl0;
          if (c <= 0) continue;
          const x = CX + GR * cl * Math.sin(lo);
          if (x < -2) continue;
          const y = GCY - GR * (cp * sl - sp * cl * cl0);
          if (y < -2 || y > AH + 2) continue;
          const s = 1.191 * (1 + Math.round(c * 4) / 10);
          g.fillStyle = c < 0.35 ? "rgba(254,95,33,.45)" : c < 0.6 ? "rgba(254,95,33,.7)" : "rgba(254,95,33,.95)";
          g.fillRect(x - s / 2, y - s / 2, s, s);
        }
        // rim
        g.beginPath(); g.arc(CX, GCY, GR, 0, Math.PI * 2); g.strokeStyle = OR; g.lineWidth = 1.906; g.stroke();
        placeNodes();
      }
      if (!reduce && ts !== undefined) {
        const dt = last ? Math.min(64, ts - last) : 16;
        last = ts;
        rot += dt * 0.000035;
        orb += dt * 0.0025;
        raf = requestAnimationFrame(drawGlobe);
      }
    }

    // 1/4 ↔ 1/2 when the viewport crosses 768px
    const onMode = () => { setGlobeMode(mq.matches); if (reduce) requestAnimationFrame(() => drawGlobe()); };
    setGlobeMode(mq.matches);
    mq.addEventListener("change", onMode);

    if (reduce) {
      // one static frame, redrawn when the canvas changes size
      drawGlobe();
      const ro = new ResizeObserver(() => drawGlobe());
      ro.observe(gc);
      return () => { ro.disconnect(); mq.removeEventListener("change", onMode); };
    }
    raf = requestAnimationFrame(drawGlobe);
    return () => { cancelAnimationFrame(raf); mq.removeEventListener("change", onMode); };
  }, []);

  return (
    <div className="gwrap" aria-hidden="true">
      <div className="globe" ref={globeRef}>
        <canvas ref={ref} />
        {ORBIT.map((o, i) => (
          // positioned every frame by placeNodes(); hidden until then
          <div key={i} className="node" title={o.kind[0]} style={{ visibility: "hidden" }}>
            <svg viewBox="0 0 24 24">{ICON[o.kind[0]]}</svg>
          </div>
        ))}
      </div>
    </div>
  );
}
