import { updateHome } from "@/data/update-home";
import { SectionHead } from "./Copy";

const { inFrame } = updateHome;

// One row-set per breakpoint; CSS (.fset-d/-t/-m) shows only the active one, so no
// client JS or hydration flash is needed. Rows move in opposite directions.
const SETS = [
  ["d", inFrame.rows.desktop],
  ["t", inFrame.rows.tablet],
  ["m", inFrame.rows.mobile],
] as const;

export default function InFrameMarquee() {
  return (
    <section className="sec" id="inframe" style={{ "--hw": "576px", paddingLeft: 0, paddingRight: 0 } as React.CSSProperties}>
      <SectionHead label={inFrame.label} heading={inFrame.heading} style={{ padding: "0 var(--pr) 0 var(--pl)" }} />
      <div className="frames" aria-hidden="true">
        {SETS.map(([k, rows]) => (
          <div className={`fset fset-${k}`} key={k}>
            {rows.map((widths, r) => (
              <div className="row" key={r}>
                {/* four copies so the -50% loop never runs out of slots */}
                {[0, 1, 2, 3].flatMap((c) =>
                  widths.map((w, i) => <div className="shot" style={{ width: w }} key={`${c}-${i}`} />),
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
