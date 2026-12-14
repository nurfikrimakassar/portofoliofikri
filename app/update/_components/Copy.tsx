import Link from "next/link";
import type { Copy } from "@/data/update-home";

/** Internal routes ("/work") go through next/link; anchors, mailto and external URLs stay plain <a>. */
export function A({ href, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  if (href.startsWith("/")) return <Link href={href} {...rest} />;
  const external = /^https?:/.test(href);
  return <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest} />;
}

/** Renders breakpoint-specific copy. CSS (.vd/.vt/.vm) shows exactly one span per breakpoint. */
export function V({ copy }: { copy: Copy }) {
  if (typeof copy === "string") return <>{copy}</>;
  const { desktop, tablet = desktop, mobile = desktop } = copy;
  if (desktop === tablet && desktop === mobile) return <>{desktop}</>;
  return (
    <>
      <span className="vd">{desktop}</span>
      <span className="vt">{tablet}</span>
      <span className="vm">{mobile}</span>
    </>
  );
}

/** Yellow label chip + section heading block used by most sections. */
export function SectionHead({
  label,
  heading,
  more,
  style,
}: {
  label: string;
  heading: Copy;
  more?: { label: Copy; href: string };
  style?: React.CSSProperties;
}) {
  return (
    <div className="head" style={style}>
      <div>
        <span className="lab">{label}</span>
        <h2 className="h2">
          <V copy={heading} />
        </h2>
      </div>
      {more && <MoreButton {...more} />}
    </div>
  );
}

/** "All … ↗" button. With `mobile`, it is the full-width copy shown under the section on mobile only. */
export function MoreButton({ label, href, mobile }: { label: Copy; href: string; mobile?: boolean }) {
  return (
    <A className={`btn s${mobile ? " morebtn" : ""}`} href={href}>
      <V copy={label} />
    </A>
  );
}

/** Round arrow at the end of a card's action row. */
export function GoArrow() {
  return (
    <i className="ga" aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.5 8h9M8.5 4l4 4-4 4" />
      </svg>
    </i>
  );
}
