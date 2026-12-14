import { updateHome } from "@/data/update-home";
import { V } from "./Copy";

const { hero } = updateHome;
const firstAccent = hero.titleParts.findIndex((p) => typeof p !== "string");

/** Accents are "edited" in turn: a cursor drags a selection box over the phrase, then it turns orange. CSS loop in update.css, "Headline edit". */
function EditedPhrase({ step, children }: { step: 1 | 2; children: string }) {
  return (
    <em className={`hw hw${step}`}>
      <span className="hp">{children}</span>
      <span className="hsel" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="hcur" aria-hidden="true">
        <svg viewBox="0 0 24 26" width="24" height="26" fill="none">
          <path d="M2 2L21 10.5L12.5 13.5L9 22L2 2Z" fill="#FE5F21" stroke="#fff" strokeWidth="1.75" strokeLinejoin="round" />
        </svg>
        <b data-name="Nurfikri" />
      </span>
    </em>
  );
}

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
            {hero.titleParts.map((p, i) =>
              typeof p === "string" ? (
                p
              ) : (
                <EditedPhrase key={i} step={i === firstAccent ? 1 : 2}>
                  {p.accent}
                </EditedPhrase>
              ),
            )}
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
