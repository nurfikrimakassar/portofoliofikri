import { Shell, PageHero, Counts, ProjectCard, draftMeta } from "../_components/Inner";
import { SectionHead, A } from "../_components/Copy";
import { projects, designTiles } from "@/data/update-pages";

export const metadata = draftMeta("Work");

export default function WorkPage() {
  const web = projects.filter((p) => p.kind === "web");
  return (
    <Shell active="/work">
      <PageHero
        crumb={[{ label: "work" }]}
        title={
          <>
            Selected <em>work.</em>
          </>
        }
        lead="Web, automation and design projects I have built. Each one opens to a full write-up: what it was, my role, the impact and what I took away."
        aside={
          <Counts
            items={[
              { value: String(web.length).padStart(2, "0"), label: "Web & engineering" },
              { value: String(designTiles.length).padStart(2, "0"), label: "Design pieces" },
              { value: "2022", label: "Shipping since" },
            ]}
          />
        }
      >
        <div className="filters wfilters" role="tablist" aria-label="Filter work">
          <a className="on" href="#web">All work</a>
          <a href="#web">Web & engineering</a>
          <a href="#design">Design & identity</a>
        </div>
      </PageHero>

      <section className="sec" id="web" style={{ "--hw": "760px" } as React.CSSProperties}>
        <SectionHead label="Web & engineering" heading="Things I have built and shipped." />
        <div className="cards wgrid">
          {web.map((p) => (
            <ProjectCard p={p} key={p.slug} />
          ))}
        </div>
      </section>

      <section className="sec" id="design" style={{ "--hw": "760px" } as React.CSSProperties}>
        <SectionHead label="Design & identity" heading="Visual work for brands, campuses and cities." />
        <div className="grid3">
          {designTiles.map((d, i) => (
            <A className="tile" href={`/update/work/${d.slug}`} key={i}>
              <div className="ph mono">Artwork</div>
              <div className="cap">
                <b className="h4 tn">{d.title}</b>
                <span className="mono">{d.category}</span>
              </div>
            </A>
          ))}
        </div>
      </section>
    </Shell>
  );
}
