"use client";

import { useEffect, useRef, useState } from "react";
import { updateHome } from "@/data/update-home";
import { A, GoArrow, MoreButton, SectionHead, V } from "./Copy";

const { work } = updateHome;

/**
 * Desktop: 3-column grid. Tablet: scroll-snap carousel with a pager.
 * Mobile: the section pins while you scroll and the cards slide sideways to the last one, then the page carries on down.
 */
export default function WorkCarousel() {
  const sec = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const cards = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const s = sec.current,
      p = pin.current,
      el = cards.current;
    if (!s || !p || !el) return;
    const mq = matchMedia("(max-width: 767px)");
    // dist: how far the cards slide. nav: the slide starts once the section top reaches the navbar.
    // top: where the pin sticks; above the navbar when the section is taller than the screen.
    // The slide runs over `total` px of scroll: first while the section still rises to its sticky spot, then while pinned.
    let dist = 0,
      nav = 0,
      top = 0,
      total = 0,
      raf = 0;

    function update() {
      raf = 0;
      if (!mq.matches || total <= 0) return;
      const k = Math.min(
        1,
        Math.max(0, (nav - s!.getBoundingClientRect().top) / total),
      );
      el!.scrollLeft = k * dist;
    }
    function measure() {
      if (!mq.matches) {
        s!.classList.remove("pinned");
        s!.style.height = "";
        p!.style.top = "";
        return;
      }
      s!.classList.add("pinned");
      dist = el!.scrollWidth - el!.clientWidth;
      nav =
        document.querySelector(".upd .nav")?.getBoundingClientRect().height ??
        0;
      top = Math.min(nav, innerHeight - p!.offsetHeight);
      const pinned = Math.max(dist - (nav - top), dist * 0.6);
      total = nav - top + pinned;
      p!.style.top = `${top}px`;
      s!.style.height = `${p!.offsetHeight + pinned}px`;
      update();
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(p);
    mq.addEventListener("change", measure);
    addEventListener("resize", measure);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      removeEventListener("resize", measure);
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      s.classList.remove("pinned");
      s.style.height = "";
    };
  }, []);

  function onScroll() {
    const el = cards.current;
    const first = el?.firstElementChild;
    if (!el || !first) return;
    const w = first.getBoundingClientRect().width + 16;
    const end = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setActive(end ? work.projects.length - 1 : Math.round(el.scrollLeft / w));
  }

  return (
    <section
      className="sec"
      id="work"
      ref={sec}
      style={{ "--hwt": "510px", "--hw": "820px" } as React.CSSProperties}
    >
      <div className="wpin" ref={pin}>
        <SectionHead
          label={work.label}
          heading={work.heading}
          more={work.more}
        />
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
      </div>
    </section>
  );
}
