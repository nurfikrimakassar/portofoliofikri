"use client";

import { useEffect, useRef, useState } from "react";

type F = "all" | "web" | "design";
const TABS: { f: F; label: string; href: string }[] = [
  { f: "all", label: "All work", href: "#web" },
  { f: "web", label: "Web & engineering", href: "#web" },
  { f: "design", label: "Design & identity", href: "#design" },
];

/**
 * Work page tabs. The choice is written to the page root as data-wf, and update.css hides the other section
 * ("Work filters"). Phones have no "All work" tab, so they start on Web & engineering.
 */
export default function WorkFilters() {
  const ref = useRef<HTMLDivElement>(null);
  const [f, setF] = useState<F>("all");

  useEffect(() => {
    if (matchMedia("(max-width: 767px)").matches) setF("web");
  }, []);

  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>(".upd");
    if (!root) return;
    if (f === "all") root.removeAttribute("data-wf");
    else root.setAttribute("data-wf", f);
    return () => root.removeAttribute("data-wf");
  }, [f]);

  return (
    <div className="filters wfilters" role="tablist" aria-label="Filter work" ref={ref}>
      {TABS.map((t) => (
        <a
          key={t.f}
          href={t.href}
          role="tab"
          aria-selected={f === t.f}
          className={f === t.f ? "on" : undefined}
          onClick={(e) => {
            e.preventDefault();
            setF(t.f);
          }}
        >
          {t.label}
        </a>
      ))}
    </div>
  );
}
