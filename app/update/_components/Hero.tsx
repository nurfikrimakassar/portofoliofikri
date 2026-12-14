import { updateHome } from "@/data/update-home";
import { V } from "./Copy";

const { hero } = updateHome;

export default function Hero() {
  return (
    <>
      <header className="hero" id="hero">
        <div className="glow" />
        <div className="photo" role="img" aria-label="Portrait of Nurfikri" />
        <div className="rim" />
        <div className="g2" />
        <div className="g3" />
        <div className="copy">
          <span className="chip mono">
            <i />
            <span>
              <V copy={hero.status} />
            </span>
          </span>
          <h1 className="h1">
            {hero.titleParts.map((p, i) => (typeof p === "string" ? p : <em key={i}>{p.accent}</em>))}
          </h1>
          <p className="lead">{hero.intro}</p>
          <div className="btns">
            <a className="btn p" href={hero.primary.href}>
              {hero.primary.label}
            </a>
            <a className="btn s" href={hero.secondary.href}>
              {hero.secondary.label}
            </a>
          </div>
        </div>
      </header>
      <div className="mphoto" aria-hidden="true">
        <div />
      </div>
    </>
  );
}
