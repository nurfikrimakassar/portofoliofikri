/** Decorative mini-UIs for the "What I do" cards. They fade into the card, so only the top part has to read. */

const ICONS = {
  telegram: <path d="M20.5 4.5 3.5 11l5.2 1.9L18 7l-7 7.2.2 4.8 2.6-3 3.9 2.8z" />,
  code: <path d="m8.5 7.5-4.5 4.5 4.5 4.5M15.5 7.5 20 12l-4.5 4.5M13.2 5.5l-2.4 13" />,
  sheet: <path d="M5 4h14v16H5zM5 9.3h14M5 14.6h14M10.5 9.3V20" />,
  bell: <path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5L19 18H5zM10 20.5h4" />,
};

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[name]}
    </svg>
  );
}

function WebArt() {
  return (
    <div className="win">
      <div className="win-h">
        <span className="dots3">
          <i />
          <i />
          <i />
        </span>
        <span className="url">/register</span>
      </div>
      <div className="win-b form">
        <span className="fl">Full name</span>
        <span className="fi">Andi Pratama</span>
        <span className="fl">Email</span>
        <span className="fi focus">
          andi@example.com
          <u />
        </span>
        <span className="fb">Submit registration</span>
      </div>
    </div>
  );
}

const STEPS = [
  { icon: "telegram", name: "Telegram bot", note: "New message received", state: "Done" },
  { icon: "code", name: "Apps Script", note: "Clean the data", state: "Running" },
  { icon: "sheet", name: "Spreadsheet", note: "Add a new row", state: "Next" },
  { icon: "bell", name: "Notify team", note: "Send the recap", state: "Next" },
] as const;

function AutomationArt() {
  return (
    <div className="flow">
      {STEPS.map((s) => (
        <div className={`step ${s.state.toLowerCase()}`} key={s.name}>
          <span className="ic">
            <Icon name={s.icon} />
          </span>
          <span className="tx">
            <b>{s.name}</b>
            <span>{s.note}</span>
          </span>
          <span className="st">{s.state}</span>
        </div>
      ))}
    </div>
  );
}

function DesignArt() {
  return (
    <div className="board">
      <div className="type">
        <b>Aa</b>
        <span>Geist</span>
      </div>
      <div className="frame">
        <span className="sz">1080 × 1350</span>
        <i />
        <i />
        <i />
        <i />
        <b>
          Make it
          <br />
          clear.
        </b>
        <svg className="cur" viewBox="0 0 20 20">
          <path d="M3 2.5 16.5 9l-5.8 1.7-2.2 5.8z" fill="#FE5F21" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="sw">
        <i style={{ background: "#FE5F21" }} />
        <i style={{ background: "#FAE469" }} />
        <i style={{ background: "#F2F2F0" }} />
        <i style={{ background: "#1A1A1A" }} />
      </div>
    </div>
  );
}

const ART = { web: WebArt, automation: AutomationArt, design: DesignArt };
export type ServiceArtName = keyof typeof ART;

export default function ServiceArt({ name }: { name: ServiceArtName }) {
  const Art = ART[name];
  return (
    <div className="art" aria-hidden="true">
      <Art />
    </div>
  );
}
