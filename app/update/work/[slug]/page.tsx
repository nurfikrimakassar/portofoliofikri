import { notFound } from "next/navigation";
import { Shell, PageHero, draftMeta } from "../../_components/Inner";
import { A, GoArrow } from "../../_components/Copy";
import { projects } from "@/data/update-pages";
import Ph from "../../_components/Ph";

// Only projects with a written case study get a page for now.
const ready = projects.filter((p) => p.sections.length > 0);

export function generateStaticParams() {
  return ready.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return draftMeta(projects.find((p) => p.slug === slug)?.title ?? "Work");
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = ready.find((x) => x.slug === slug);
  if (!p) notFound();
  const next = projects.find((x) => x.slug === p.next) ?? projects[0];
  const design = p.kind === "design";
  // Each gallery row takes the next n images from p.images, in order.
  let gi = 0;
  const gal = p.sections.map((s) => (s.gallery ?? []).map((n) => Array.from({ length: n }, () => p.images?.[gi++])));

  return (
    <Shell active="/work">
      <PageHero
        compact
        crumb={[{ label: "work", href: "/update/work" }, { label: design ? "design" : "projects" }]}
        chip={
          <div className="pmeta mono">
            <b>{p.index}</b>
            <span>{p.category}</span>
            {p.year && (
              <>
                <i />
                <span>{p.year}</span>
              </>
            )}
          </div>
        }
        title={p.title}
        lead={p.summary}
      >
        {/* Phones only: cover right under the title, facts as a short label/value list (update.css, "Case study hero"). */}
        <Ph src={p.cover} label={design ? "Campaign cover" : "Project cover"} className="cover mcover" sizes="100vw" priority />
        <dl className="mfacts">
          {p.facts.map((f) => (
            <div key={f.k}>
              <dt className="mono">{f.k}</dt>
              <dd>{f.v}</dd>
            </div>
          ))}
        </dl>
        {(p.live || p.repo) && (
          <div className="btns">
            {p.live && (
              <A className="btn p" href={p.live.href}>
                {p.live.label} ↗
              </A>
            )}
            {p.repo && (
              <A className="btn s" href={p.repo.href}>
                {p.repo.label} ↗
              </A>
            )}
          </div>
        )}
      </PageHero>

      <section className="facts" aria-label="Project facts">
        {p.facts.map((f) => (
          <div className="fact" key={f.k}>
            <span className="mono">{f.k}</span>
            <b>{f.v}</b>
          </div>
        ))}
      </section>

      <section className="sec cover-sec cs-cover">
        <Ph src={p.cover} label={design ? "Campaign cover" : "Project cover"} className="cover" sizes="100vw" />
        {p.stack && (
          <div className="stackrow">
            <span className="mono">Built with</span>
            <div className="tags">
              {p.stack.map((s) => (
                <span className="tag" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}
        {p.impact && (
          <div className="impact">
            {p.impact.map((m) => (
              <div key={m.label}>
                <b>{m.value}</b>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="sec story">
        <aside className="toc">
          <span className="mono">On this page</span>
          <ol>
            {p.sections.map((s, i) => (
              <li key={s.id} className={i === 0 ? "on" : undefined}>
                <a href={`#${s.id}`}>
                  <i className="mono">{String(i + 1).padStart(2, "0")}</i>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </aside>
        <div className="prose">
          {p.sections.map((s, i) => (
            <article id={s.id} key={s.id}>
              <span className="mono num">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="h3">{s.title}</h2>
              {s.paras.map((t, j) => (
                <p key={j} className={t.startsWith("DRAFT") ? "draft" : undefined}>
                  {t}
                </p>
              ))}
              {s.quote && <blockquote>{s.quote}</blockquote>}
              {s.note && (
                <div className="callout">
                  <span className="mono">Note</span>
                  <p>{s.note}</p>
                </div>
              )}
              {s.gallery?.map((n, j) => (
                <div className="gal" style={{ "--n": n } as React.CSSProperties} key={j}>
                  {gal[i][j].map((src, k) => (
                    <Ph key={k} src={src} label={design ? "Artwork" : "Screenshot"} sizes={n > 1 ? "(max-width: 767px) 50vw, 33vw" : "100vw"} />
                  ))}
                </div>
              ))}
            </article>
          ))}
        </div>
      </section>

      <section className="sec nextsec">
        <div className="pager2">
          <A className="btn s" href="/update/work">
            ← All work
          </A>
          <span className="mono">Next project</span>
        </div>
        <A className="nextcard" href={next.sections.length ? `/update/work/${next.slug}` : "/update/work"}>
          <div className="b">
            <span className="mono">
              <b>{next.index}</b> {next.category}{next.year && ` · ${next.year}`}
            </span>
            <h3 className="h2">{next.title}</h3>
            <p>{next.summary}</p>
            <span className="go">
              Read case study
              <GoArrow />
            </span>
          </div>
          <Ph src={next.cover} label="Project preview" />
        </A>
      </section>
    </Shell>
  );
}
