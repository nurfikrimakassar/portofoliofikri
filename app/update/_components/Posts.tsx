"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { updateHome } from "@/data/update-home";
import { A, GoArrow, MoreButton, SectionHead, V } from "./Copy";

const { posts } = updateHome;
const COUNT = posts.items.length;
const HOLD_MS = 4800; // 4s of reading time + the .8s move

function useMedia(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const m = matchMedia(query);
      m.addEventListener("change", notify);
      return () => m.removeEventListener("change", notify);
    },
    () => matchMedia(query).matches,
    () => false,
  );
}

/**
 * Desktop: one article in front, its neighbours tilted and dimmed behind it, advancing by itself.
 * It waits while off screen, hovered or focused, and never moves by itself under reduced motion.
 * Tablet/mobile: the plain card list (CSS); only real articles show there.
 */
export default function Posts() {
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [held, setHeld] = useState(false);
  const desktop = useMedia("(min-width:1200px)");
  const reduced = useMedia("(prefers-reduced-motion:reduce)");
  const running = desktop && inView && !held && !reduced;

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % COUNT), HOLD_MS);
    return () => clearTimeout(t);
  }, [running, active]);

  return (
    <section className="sec" id="writing" style={{ "--hwt": "528px", "--hw": "620px" } as React.CSSProperties}>
      <SectionHead label={posts.label} heading={posts.heading} more={posts.more} />
      <div
        ref={stage}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <div className="posts">
          {posts.items.map((p, i) => {
            const pos = (["front", "next", "prev"] as const)[(i - active + COUNT) % COUNT];
            return (
              <A className={`post${p.upcoming ? " upcoming" : ""}`} data-pos={pos} inert={desktop && pos !== "front"} href={p.href} key={i}>
                <div className="b">
                  <span className="mono" style={{ color: "var(--t3)" }}>
                    <V copy={p.meta} />
                  </span>
                  <h3 className="h3">
                    <V copy={p.title} />
                  </h3>
                  <p>
                    <V copy={p.body} />
                  </p>
                  <span className="go">
                    {p.upcoming ? "Browse the blog" : "Read article"}
                    <GoArrow />
                  </span>
                </div>
                <div className="ph mono">Cover photo</div>
              </A>
            );
          })}
        </div>
        <div className="pdots">
          {posts.items.map((_, i) => (
            <button type="button" key={i} aria-label={`Show article ${i + 1} of ${COUNT}`} aria-current={i === active || undefined} onClick={() => setActive(i)} />
          ))}
        </div>
      </div>
      <MoreButton {...posts.more} mobile />
    </section>
  );
}
