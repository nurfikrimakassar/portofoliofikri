"use client";

import { useEffect, useRef, useState } from "react";
import { updateHome } from "@/data/update-home";
import { A, GoArrow, MoreButton, SectionHead, V } from "./Copy";
import Ph from "./Ph";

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
    // The section sticks right under the navbar and stays put while the cards slide `dist` px sideways;
    // only then does the page move on. To keep the cards whole on short screens, the preview area
    // shrinks (--wph, down to MIN_PH); the pager and "All projects" may sit below the fold until the slide ends.
    // The preview height is worked out once per screen width against the small viewport (100svh, browser bars
    // shown), so it does not jump when the mobile address bar hides or shows while scrolling.
    const MIN_PH = 220;
    let dist = 0,
      nav = 0,
      basePh = 0,
      sizedW = 0,
      raf = 0;
    function smallViewport() {
      const probe = document.createElement("div");
      probe.style.cssText = "position:fixed;top:0;height:100svh;width:0;visibility:hidden";
      document.body.appendChild(probe);
      const h = probe.offsetHeight || innerHeight;
      probe.remove();
      return h;
    }

    function update() {
      raf = 0;
      if (!mq.matches || dist <= 0) return;
      const k = Math.min(
        1,
        Math.max(0, (nav - s!.getBoundingClientRect().top) / dist),
      );
      el!.scrollLeft = k * dist;
    }
    function measure() {
      if (!mq.matches) {
        s!.classList.remove("pinned");
        s!.style.height = "";
        s!.style.removeProperty("--wph");
        sizedW = 0;
        p!.style.top = "";
        return;
      }
      s!.classList.add("pinned");
      const ph = el!.querySelector<HTMLElement>(".ph");
      if (!ph) return;
      if (!basePh) basePh = ph.offsetHeight;
      nav =
        document.querySelector(".upd .nav")?.getBoundingClientRect().height ??
        0;
      if (sizedW !== innerWidth) {
        sizedW = innerWidth;
        // Where the cards would end with the full-height preview, measured from the top of the pinned block.
        const cardsEnd =
          el!.getBoundingClientRect().bottom -
          p!.getBoundingClientRect().top +
          (basePh - ph.offsetHeight);
        const over = cardsEnd + 8 - (smallViewport() - nav);
        const want = Math.round(
          Math.min(basePh, Math.max(MIN_PH, basePh - Math.max(0, over))),
        );
        s!.style.setProperty("--wph", `${want}px`);
      }
      dist = el!.scrollWidth - el!.clientWidth;
      p!.style.top = `${nav}px`;
      s!.style.height = `${p!.offsetHeight + dist}px`;
      update();
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();
    // Web fonts can change the card text height after the first pass: size once more when they are in.
    document.fonts?.ready.then(() => {
      sizedW = 0;
      measure();
    });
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
              <Ph src={p.img} label="Project preview" sizes="(max-width: 767px) 80vw, 33vw" />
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
