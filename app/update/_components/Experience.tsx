import { updateHome } from "@/data/update-home";
import Globe from "./Globe";

const { experience } = updateHome;

function Rows({ dup }: { dup?: boolean }) {
  return (
    <div className={`tl-set${dup ? " dup" : ""}`} aria-hidden={dup || undefined}>
      {experience.roles.map((j, i) => (
        <div className="job" key={i}>
          <span className={`mono d${j.current ? " now" : ""}`}>{j.period}</span>
          <div className="r">
            <b className="h4">{j.role}</b>
            <span>{j.org}</span>
          </div>
          <span className="tag">{j.type}</span>
        </div>
      ))}
    </div>
  );
}

export default function Experience() {
  return (
    <section className="sec" id="experience">
      <div className="exp">
        <div className="intro">
          <span className="lab">{experience.label}</span>
          <h2 className="h2">{experience.heading}</h2>
          <p>{experience.intro}</p>
        </div>
        {/* Desktop/tablet: content is duplicated and scrolled 0 → -50% for a seamless loop (pure CSS). */}
        <div className="tl" tabIndex={0} aria-label="Work history">
          <div className="tl-track">
            <Rows />
            <Rows dup />
          </div>
        </div>
      </div>
      {/* ≥768: pinned to the section's bottom-left. <768: flows below the timeline. */}
      <Globe />
    </section>
  );
}
