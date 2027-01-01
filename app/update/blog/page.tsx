import { Shell, PageHero, Counts, Arrow, draftMeta } from "../_components/Inner";
import { SectionHead, A, GoArrow } from "../_components/Copy";
import { posts } from "@/data/update-pages";
import Ph from "../_components/Ph";

export const metadata = draftMeta("Blog");

export default function BlogPage() {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const cats = ["All", ...new Set(posts.map((p) => p.category))];
  return (
    <Shell active="/blog">
      <PageHero
        crumb={[{ label: "blog" }]}
        title={
          <>
            Writing <em>&amp; notes.</em>
          </>
        }
        lead="Notes on automation, design and the career path so far: case studies and the things I picked up along the way."
        aside={
          <Counts
            items={[
              { value: String(posts.length).padStart(2, "0"), label: "Articles" },
              { value: String(cats.length - 1).padStart(2, "0"), label: "Topics" },
              { value: posts[0].date, label: "Latest" },
            ]}
          />
        }
      />

      <section className="sec" id="featured" style={{ "--hw": "760px" } as React.CSSProperties}>
        <SectionHead label="Featured" heading="Start here." />
        <div className="posts">
          <A className="post" href={`/update/blog/${featured.slug}`}>
            <div className="b">
              <span className="mono" style={{ color: "var(--t3)" }}>
                {featured.date} · {featured.read} read · {featured.category}
              </span>
              <h3 className="h3">{featured.title}</h3>
              <p>{featured.excerpt}</p>
              <span className="go">
                Read article
                <GoArrow />
              </span>
            </div>
            <Ph src={featured.cover} label="Cover photo" />
          </A>
        </div>
      </section>

      <section className="sec" id="all" style={{ "--hw": "760px" } as React.CSSProperties}>
        <SectionHead label="All posts" heading="Everything I have written." />
        <div className="filters">
          {cats.map((c, i) => (
            <a className={i === 0 ? "on" : undefined} href="#all" key={c}>
              {c}
            </a>
          ))}
        </div>
        <ol className="plist">
          {posts.map((p, i) => (
            <li key={p.slug}>
              <A href={`/update/blog/${p.slug}`}>
                <span className="mono idx">{String(i + 1).padStart(2, "0")}</span>
                <span className="mono date">{p.date}</span>
                <span className="tt">
                  <b className="h4">{p.title}</b>
                  <span>{p.excerpt}</span>
                </span>
                <span className="tag">{p.category}</span>
                <span className="mono rd">{p.read}</span>
                <Arrow />
              </A>
            </li>
          ))}
          <li className="soonrow">
            <span className="mono idx">{String(posts.length + 1).padStart(2, "0")}</span>
            <span className="mono date">Soon</span>
            <span className="tt">
              <b className="h4">More notes are on the way</b>
              <span>The next article on automation, design and career will land here.</span>
            </span>
          </li>
        </ol>
      </section>
    </Shell>
  );
}
