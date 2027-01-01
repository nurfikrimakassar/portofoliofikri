import { notFound } from "next/navigation";
import { Shell, PageHero, draftMeta } from "../../_components/Inner";
import { A, GoArrow } from "../../_components/Copy";
import { posts, article } from "@/data/update-pages";
import Ph from "../../_components/Ph";

export function generateStaticParams() {
  return [{ slug: article.slug }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return draftMeta(posts.find((p) => p.slug === slug)?.title ?? "Blog");
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post || slug !== article.slug) notFound();
  const next = posts.find((p) => p.slug !== slug) ?? posts[0];

  return (
    <Shell active="/blog">
      <PageHero
        compact
        crumb={[{ label: "blog", href: "/update/blog" }, { label: post.category.toLowerCase() }]}
        chip={
          <div className="pmeta mono">
            <b>{post.category}</b>
            <span>{post.date}</span>
            <i />
            <span>{post.read} read</span>
          </div>
        }
        title={post.title}
        lead={article.lead}
      >
        <div className="byline">
          <span className="av" aria-hidden="true" />
          <div>
            <b>Nurfikri</b>
            <span>Informatics Engineering · Hasanuddin University</span>
          </div>
        </div>
      </PageHero>

      <section className="sec cover-sec">
        <Ph src={post.cover} label="Cover photo" className="cover" sizes="100vw" priority />
      </section>

      <section className="sec story read">
        <aside className="toc">
          <span className="mono">In this article</span>
          <ol>
            {article.blocks
              .filter((b) => b.t === "h")
              .map((b, i) => (
                <li key={i} className={i === 0 ? "on" : undefined}>
                  <a href="#">
                    <i className="mono">{String(i + 1).padStart(2, "0")}</i>
                    {b.text}
                  </a>
                </li>
              ))}
          </ol>
          <div className="share">
            <span className="mono">Share</span>
            <div className="tags">
              <span className="tag">LinkedIn</span>
              <span className="tag">Copy link</span>
            </div>
          </div>
        </aside>
        <div className="prose">
          {article.blocks.map((b, i) =>
            b.t === "h" ? (
              <h2 className="h3" key={i}>
                {b.text}
              </h2>
            ) : b.t === "q" ? (
              <blockquote key={i}>{b.text}</blockquote>
            ) : b.t === "img" ? (
              <figure key={i}>
                <div className="ph mono">Photo</div>
                <figcaption className="mono">{b.text}</figcaption>
              </figure>
            ) : (
              <p key={i}>{b.text}</p>
            ),
          )}
          <div className="author">
            <span className="av" aria-hidden="true" />
            <div>
              <span className="mono">Written by</span>
              <b className="h4">Nurfikri</b>
              <p>Informatics student at Hasanuddin University building web products, automation systems and visual identities.</p>
            </div>
            <A className="btn s" href="/update/contact">
              Say hi ↗
            </A>
          </div>
        </div>
      </section>

      <section className="sec nextsec">
        <div className="pager2">
          <A className="btn s" href="/update/blog">
            ← All posts
          </A>
          <span className="mono">Read next</span>
        </div>
        <A className="nextcard" href="/update/blog">
          <div className="b">
            <span className="mono">
              <b>{next.category}</b> {next.date} · {next.read} read
            </span>
            <h3 className="h2">{next.title}</h3>
            <p>{next.excerpt}</p>
            <span className="go">
              Read article
              <GoArrow />
            </span>
          </div>
          <Ph src={next.cover} label="Cover photo" />
        </A>
      </section>
    </Shell>
  );
}
