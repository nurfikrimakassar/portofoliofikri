import { updateHome } from "@/data/update-home";
import { SectionHead, V } from "./Copy";

const { services } = updateHome;

export default function Services() {
  return (
    <section className="sec" id="what" style={{ "--hw": "1102px" } as React.CSSProperties}>
      <SectionHead label={services.label} heading={services.heading} />
      <div className="svc">
        {services.items.map((s) => (
          <article key={s.index}>
            <div className="bar">
              <i style={{ background: "#FE5F21" }} />
              <i style={{ background: "#FAE469" }} />
              <i style={{ background: "#35D49C" }} />
            </div>
            <div className="inner">
              <span className="mono idx">{s.index}</span>
              <h3 className="h3">{s.title}</h3>
              <p>
                <V copy={s.body} />
              </p>
              <div className="tags">
                {s.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
