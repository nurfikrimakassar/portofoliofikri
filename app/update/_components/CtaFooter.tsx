import Image from "next/image";
import { updateHome } from "@/data/update-home";
import { A } from "./Copy";
import DotWave from "./DotWave";

const { cta, footer } = updateHome;

export function Cta() {
  return (
    <section className="cta" id="contact">
      <DotWave />
      <div>
        <span className="mono">{cta.eyebrow}</span>
        <h2>
          {cta.line1} <br className="br" />
          {/* mobile only: an empty line between the two sentences */}
          <span className="brm" />
          {cta.line2}
        </h2>
      </div>
      <A className="btn i" href={cta.action.href}>
        {cta.action.label}
      </A>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="top">
        <div className="brand">
          <Image src="/images/update/logo.svg" alt="TECHLAB" width={158} height={32} unoptimized />
          <p>{footer.blurb}</p>
          <A className="btn p" href={footer.action.href}>
            {footer.action.label}
          </A>
        </div>
        <div className="cols">
          {footer.columns.map((c) => (
            <div key={c.title}>
              <h4 className="mono">{c.title}</h4>
              {c.links.map((l) => (
                <A key={l.label} href={l.href}>
                  {l.label}
                </A>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="bot mono">
        <span>{footer.copyright}</span>
        <span className="vm">{footer.builtWith}</span>
        <a className="btt" href="#">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
