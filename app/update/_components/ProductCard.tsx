import { updateHome } from "@/data/update-home";
import { A, SectionHead, V } from "./Copy";

const { product } = updateHome;
const CORNERS: React.CSSProperties[] = [
  { left: -6, top: -6 },
  { right: -6, top: -6 },
  { left: -6, bottom: -6 },
  { right: -6, bottom: -6 },
];

export default function ProductCard() {
  return (
    <section className="sec" id="products" style={{ "--hwt": "505px", "--hw": "820px" } as React.CSSProperties}>
      <SectionHead label={product.label} heading={product.heading} more={product.more} />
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
          <div className="price">
            <div>
              <div className="mono" style={{ color: "var(--t3)" }}>
                Price
              </div>
              <div className="h3">{product.price}</div>
            </div>
            <A className="btn p" href={product.action.href}>
              <V copy={product.action.label} />
            </A>
          </div>
        </div>
      </div>
    </section>
  );
}
