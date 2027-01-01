import Image from "next/image";

// Media slot. With `src` it shows the real image (cropped to the slot like object-fit: cover);
// without it, the labelled placeholder box from the Figma draft.
export default function Ph({
  src,
  label,
  className,
  sizes = "(max-width: 767px) 100vw, 50vw",
  priority,
}: {
  src?: string;
  label: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const cls = `ph mono${className ? ` ${className}` : ""}`;
  if (!src) return <div className={cls}>{label}</div>;
  return (
    <div className={`${cls} img`}>
      <Image src={src} alt={label} fill sizes={sizes} preload={priority} />
    </div>
  );
}
