import { updateHome } from "@/data/update-home";

export function Stats() {
  return (
    <section className="stats" id="stats">
      {updateHome.stats.map((s) => (
        <div className="stat" key={s.label}>
          <b className={s.accent ? "or" : ""}>{s.value}</b>
          <span className="mono">{s.label}</span>
        </div>
      ))}
    </section>
  );
}

export function StackMarquee() {
  const tags = updateHome.stack;
  return (
    <section className="stack sec-lined">
      <span className="lab">Stack &amp; tools</span>
      <div className="mq">
        <div className="track">
          {[...tags, ...tags].map((t, i) => (
            <span className="tag" key={i} aria-hidden={i >= tags.length || undefined}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
