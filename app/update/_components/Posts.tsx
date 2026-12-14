import { updateHome } from "@/data/update-home";
import { A, GoArrow, MoreButton, SectionHead, V } from "./Copy";

const { posts } = updateHome;

export default function Posts() {
  return (
    <section className="sec" id="writing" style={{ "--hwt": "528px", "--hw": "620px" } as React.CSSProperties}>
      <SectionHead label={posts.label} heading={posts.heading} more={posts.more} />
      <div className="posts">
        {posts.items.map((p, i) => (
          <A className="post" href={p.href} key={i}>
            <div className="b">
              <span className="mono" style={{ color: "var(--t3)" }}>
                <V copy={p.meta} />
              </span>
              <h3 className="h3">
                <V copy={p.title} />
              </h3>
              <p>
                <V copy={p.body} />
              </p>
              <span className="go">
                Read article
                <GoArrow />
              </span>
            </div>
            <div className="ph mono">Cover photo</div>
          </A>
        ))}
      </div>
      <MoreButton {...posts.more} mobile />
    </section>
  );
}
