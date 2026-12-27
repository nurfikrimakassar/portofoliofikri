import { updateHome } from "@/data/update-home";
import { A, GoArrow, MoreButton, SectionHead, V } from "./Copy";

const { posts } = updateHome;
// One featured article only: the first real (non-upcoming) item.
const post = posts.items.find((p) => !p.upcoming) ?? posts.items[0];

export default function Posts() {
  return (
    <section className="sec" id="writing" style={{ "--hwt": "528px", "--hw": "620px" } as React.CSSProperties}>
      <SectionHead label={posts.label} heading={posts.heading} more={posts.more} />
      <div className="posts">
        <A className="post" href={post.href}>
          <div className="b">
            <span className="mono" style={{ color: "var(--t3)" }}>
              <V copy={post.meta} />
            </span>
            <h3 className="h3">
              <V copy={post.title} />
            </h3>
            <p>
              <V copy={post.body} />
            </p>
            <span className="go">
              Read article
              <GoArrow />
            </span>
          </div>
          <div className="ph mono">Cover photo</div>
        </A>
      </div>
      <MoreButton {...posts.more} mobile />
    </section>
  );
}
