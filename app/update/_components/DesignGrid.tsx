import { updateHome } from "@/data/update-home";
import { A, MoreButton, SectionHead, V } from "./Copy";
import Ph from "./Ph";

const { design } = updateHome;

export default function DesignGrid() {
  return (
    <section className="sec" id="design" style={{ "--hwt": "520px", "--hw": "761px" } as React.CSSProperties}>
      <SectionHead label={design.label} heading={design.heading} more={design.more} />
      <div className="grid3">
        {design.tiles.map((d, i) => (
          <A className="tile" href={d.href} key={i}>
            <Ph src={d.img} label="Artwork" sizes="(max-width: 767px) 50vw, 33vw" />
            <div className="cap">
              <b className="h4 tn">
                <V copy={d.title} />
              </b>
              <span className="mono">
                <V copy={d.category} />
              </span>
            </div>
          </A>
        ))}
      </div>
      <MoreButton {...design.more} mobile />
    </section>
  );
}
