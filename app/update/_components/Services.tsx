import { updateHome } from "@/data/update-home";
import { SectionHead, V } from "./Copy";
import ServiceArt from "./ServiceArt";

const { services } = updateHome;

export default function Services() {
  return (
    <section className="sec" id="what" style={{ "--hw": "1102px" } as React.CSSProperties}>
      <SectionHead label={services.label} heading={services.heading} />
      <div className="svc">
        {services.items.map((s) => (
          <article key={s.index}>
            <ServiceArt name={s.art} />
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
