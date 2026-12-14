"use client";

import { useRef, useState } from "react";
import { updateHome } from "@/data/update-home";
import { A, GoArrow, MoreButton, SectionHead, V } from "./Copy";

const { work } = updateHome;

/** Desktop: 3-column grid. Tablet/mobile: scroll-snap carousel (300 / 272px cards) with a pager. */
export default function WorkCarousel() {
  const cards = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function onScroll() {
    const el = cards.current;
    const first = el?.firstElementChild;
    if (!el || !first) return;
    const w = first.getBoundingClientRect().width + 16;
    setActive(Math.round(el.scrollLeft / w));
  }

  return (
    <section className="sec" id="work" style={{ "--hwt": "510px", "--hw": "820px" } as React.CSSProperties}>
      <SectionHead label={work.label} heading={work.heading} more={work.more} />
      <div className="cards" ref={cards} onScroll={onScroll}>
        {work.projects.map((p) => (
          <A className="pc" href={p.href} key={p.index}>
            <div className="ph mono">Project preview</div>
            <div className="b">
              <div className="meta mono">
                <span>
                  <b>{p.index}</b>
                  {p.year}
                </span>
                <span className="tag">{p.category}</span>
              </div>
              <h3 className="h3">
                <V copy={p.title} />
              </h3>
              <p>
                <V copy={p.body} />
              </p>
              <span className="go">
                Read case study
                <GoArrow />
              </span>
            </div>
          </A>
        ))}
      </div>
      <div className="pager" aria-hidden="true">
        {work.projects.map((p, i) => (
          <i key={p.index} className={i === active ? "on" : undefined} />
        ))}
      </div>
      <MoreButton {...work.more} mobile />
    </section>
  );
}
