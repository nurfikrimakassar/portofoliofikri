"use client";

import { useState } from "react";
import Image from "next/image";
import { updateHome } from "@/data/update-home";
import { A, V } from "./Copy";

const { links, cta } = updateHome.nav;

export default function UpdateNav({ active = "/update" }: { active?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav className="nav" id="nav">
        <A className="logo" href="/update" aria-label="TECHLAB home">
          <Image src="/images/update/logo.svg" alt="TECHLAB" width={158} height={32} unoptimized priority />
        </A>
        <div className="links">
          {links.map((l) => (
            <A key={l.label} className={l.href === active ? "on" : undefined} href={l.href}>
              {l.label}
            </A>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, height: "100%" }}>
          <A className="btn p talk" href={cta.href}>
            <V copy={cta.label} />
          </A>
          <button
            className="burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="update-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
          </button>
        </div>
        {/* mobile: the two junctions under the header stay sticky with it */}
        <span className="jn njn njn-l" aria-hidden="true" />
        <span className="jn njn njn-r" aria-hidden="true" />
      </nav>
      <div className={`menu${open ? " open" : ""}`} id="update-menu" onClick={() => setOpen(false)}>
        {links.map((l) => (
          <A key={l.label} href={l.href}>
            {l.label}
          </A>
        ))}
      </div>
    </>
  );
}
