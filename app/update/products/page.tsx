import { Shell, PageHero, draftMeta } from "../_components/Inner";
import { SectionHead, A, V } from "../_components/Copy";
import { updateHome } from "@/data/update-home";

export const metadata = draftMeta("Products");

const { product } = updateHome;
const CORNERS: React.CSSProperties[] = [
  { left: -6, top: -6 },
  { right: -6, top: -6 },
  { left: -6, bottom: -6 },
  { right: -6, bottom: -6 },
];

// Hidden from the nav and homepage until there is a real product; designed now so it is ready.
export default function ProductsPage() {
  return (
    <Shell active="/products">
      <PageHero
        crumb={[{ label: "products" }]}
        chip={<span className="tag soon">In the workshop</span>}
        title={
          <>
            Tools I <em>build.</em>
          </>
        }
        lead="Small automation products that remove repetitive work. The first one is still being built; leave your email and I'll tell you when it ships."
      />

      <section className="sec" id="upcoming" style={{ "--hw": "760px" } as React.CSSProperties}>
        <SectionHead label="Upcoming" heading="First product, coming soon." />
        <div className="prod">
          {CORNERS.map((c, i) => (
            <span className="corner" style={c} key={i} />
          ))}
          <div className="ph mono">Product preview</div>
          <div className="info">
            <div>
              <span className="tag soon">{product.status}</span>
            </div>
            <span className="mono" style={{ color: "var(--ac)" }}>
              {product.eyebrow}
            </span>
            <h3 className="h2 pt">{product.title}</h3>
            <p className="pp">
              <V copy={product.body} />
            </p>
            <div className="tags">
              {product.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <form className="notify" action="#">
              <input type="email" placeholder="you@email.com" aria-label="Email address" />
              <button className="btn p" type="submit">
                Notify me
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="sec" id="idea" style={{ "--hw": "760px" } as React.CSSProperties}>
        <div className="ideabox">
          <div>
            <span className="lab">Custom builds</span>
            <h2 className="h2">Need a tool that doesn&apos;t exist yet?</h2>
            <p>I build bespoke automations for teams: bots, spreadsheets and workflows that fit how you already work.</p>
          </div>
          <A className="btn s" href="/update/contact">
            Tell me about it ↗
          </A>
        </div>
      </section>
    </Shell>
  );
}
