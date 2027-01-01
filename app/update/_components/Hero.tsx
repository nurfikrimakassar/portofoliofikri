import { Fragment } from "react";
import { updateHome } from "@/data/update-home";
import { V } from "./Copy";

const { hero } = updateHome;
const firstAccent = hero.titleParts.findIndex((p) => typeof p !== "string");
const splitAt = (phrase: string) => phrase.lastIndexOf(" ");

/** Accents are "edited" in turn: a cursor drags a selection box over the phrase, then it turns orange. CSS loop in update.css, "Headline edit".
 *  On phones (<=518px) the last word reads "designing" (.hsfx).
 *  The second accent is split at its last space (step 2 + step 3) so that, where it wraps, each line gets its own box. */
function EditedPhrase({ step, children, phoneSuffix }: { step: 1 | 2 | 3; children: string; phoneSuffix?: string }) {
  return (
    <em className={`hw hw${step}`}>
      <span className="hp">
        {children}
        {phoneSuffix && <span className="hsfx">{phoneSuffix}</span>}
      </span>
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
              ) : i === firstAccent ? (
                <EditedPhrase key={i} step={1}>
                  {p.accent}
                </EditedPhrase>
              ) : (
                <Fragment key={i}>
                  <EditedPhrase step={2}>{p.accent.slice(0, splitAt(p.accent))}</EditedPhrase>{" "}
                  <EditedPhrase step={3} phoneSuffix="ing">
                    {p.accent.slice(splitAt(p.accent) + 1)}
                  </EditedPhrase>
                </Fragment>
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
