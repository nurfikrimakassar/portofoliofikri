import { Shell, PageHero, Arrow, draftMeta } from "../_components/Inner";
import { SectionHead, A } from "../_components/Copy";
import { contact } from "@/data/update-pages";

export const metadata = draftMeta("Contact");

export default function ContactPage() {
  return (
    <Shell active="/contact" cta={false}>
      <PageHero
        crumb={[{ label: "contact" }]}
        chip={
          <span className="chip mono cchip">
            <i />
            Open for projects · Makassar · GMT+8
          </span>
        }
        title={
          <>
            Let&apos;s <em>talk.</em>
          </>
        }
        lead="Have a project, a role or just an idea? Pick whichever channel is easiest for you. A short brief helps me reply with something useful."
      >
        <div className="btns">
          <A className="btn p" href={contact.methods[0].href}>
            Email me ↗
          </A>
          <A className="btn s" href={contact.methods[1].href}>
            WhatsApp
          </A>
        </div>
      </PageHero>

      <section className="sec" id="channels" style={{ "--hw": "760px" } as React.CSSProperties}>
        <SectionHead label="Channels" heading="Three ways to reach me." />
        <div className="cmethods">
          {contact.methods.map((m, i) => (
            <A className={`cm${i === 0 ? " main" : ""}`} href={m.href} key={m.k}>
              <div className="cmt">
                <span className="mono">{m.k}</span>
                <i className="ga" aria-hidden="true">
                  <Arrow />
                </i>
              </div>
              <b className="cv">{m.v}</b>
              <p>{m.note}</p>
              <span className="go">{m.action}</span>
            </A>
          ))}
        </div>
        <div className="socials">
          <span className="mono">Elsewhere</span>
          {contact.socials.map((s) => (
            <A href={s.href} key={s.k}>
              <b>{s.k}</b>
              <span className="mono">{s.v}</span>
            </A>
          ))}
        </div>
      </section>

      <section className="sec" id="brief" style={{ "--hw": "760px" } as React.CSSProperties}>
        <div className="brief">
          <div>
            <SectionHead label="Before you write" heading="What a good brief includes." />
            <ol className="steps">
              {contact.brief.map((b) => (
                <li key={b.idx}>
                  <span className="mono">{b.idx}</span>
                  <div>
                    <b className="h4">{b.title}</b>
                    <p>{b.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="helpcard">
            <span className="mono">I can help with</span>
            {contact.services.map((s) => (
              <div className="hs" key={s.idx}>
                <span className="mono">{s.idx}</span>
                <div>
                  <b>{s.title}</b>
                  <p>{s.body}</p>
                </div>
              </div>
            ))}
            <div className="local">
              <div>
                <span className="mono">Based in</span>
                <b>Makassar, Indonesia</b>
              </div>
              <div>
                <span className="mono">Time zone</span>
                <b>GMT+8 (WITA)</b>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
