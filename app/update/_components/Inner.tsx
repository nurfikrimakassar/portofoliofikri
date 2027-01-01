import type { Metadata } from "next";
import UpdateNav from "./UpdateNav";
import EditorChrome from "./EditorChrome";
import Motion from "./Motion";
import { Cta, Footer } from "./CtaFooter";
import { A, GoArrow } from "./Copy";
import type { Project } from "@/data/update-pages";
import Ph from "./Ph";

/** Inner pages are drafts for the Figma review: kept out of search like /update itself. */
export function draftMeta(title: string): Metadata {
  return {
    title: { absolute: `${title} — Fikri (preview)` },
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  };
}

/** Same frame as the homepage: sticky nav, editor gutter, CTA and footer. Sections stay direct children of .page. */
export function Shell({ active, cta = true, children }: { active: string; cta?: boolean; children: React.ReactNode }) {
  return (
    <div className="page inner">
      <UpdateNav active={active} />
      {children}
      {cta && <Cta />}
      <Footer />
      <EditorChrome />
      <Motion />
    </div>
  );
}

/** Page header: breadcrumb, headline, intro and an optional right-hand aside (counts, actions). */
export function PageHero({
  crumb,
  title,
  lead,
  chip,
  aside,
  children,
  compact,
}: {
  crumb: { label: string; href?: string }[];
  title: React.ReactNode;
  lead?: React.ReactNode;
  chip?: React.ReactNode;
  aside?: React.ReactNode;
  children?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <header className={`phero${compact ? " compact" : ""}`} id="hero">
      <div className="pglow" aria-hidden="true" />
      <div className="pcopy">
        <nav className="crumb mono" aria-label="Breadcrumb">
          <span className="tilde">~/fikri</span>
          {crumb.map((c, i) => (
            <span key={i}>
              <i>/</i>
              {c.href ? <A href={c.href}>{c.label}</A> : <b>{c.label}</b>}
            </span>
          ))}
        </nav>
        {chip}
        <h1 className="h1 ph1">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
      {aside && <div className="paside">{aside}</div>}
    </header>
  );
}

export function Counts({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="counts">
      {items.map((c) => (
        <div key={c.label}>
          <dt className="mono">{c.label}</dt>
          <dd>{c.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  return (
    <A className="pc" href={`/update/work/${p.slug}`}>
      <Ph src={p.cover} label="Project preview" />
      <div className="b">
        <div className="meta mono">
          <span>
            <b>{p.index}</b>
            {p.year}
          </span>
          <span className="tag">{p.category}</span>
        </div>
        <h3 className="h3">{p.title}</h3>
        <p>{p.summary}</p>
        {p.status && <span className="tag soon wip">{p.status}</span>}
        <span className="go">
          Read case study
          <GoArrow />
        </span>
      </div>
    </A>
  );
}

export function Arrow() {
  return (
    <svg className="arr" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 8h9M8.5 4l4 4-4 4" />
    </svg>
  );
}
