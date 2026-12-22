import type { ReactNode } from "react";

interface SectionHeadingProps {
  index: string;
  kicker: string;
  title: ReactNode;
  desc?: ReactNode;
  align?: "left" | "center";
}

export function SectionHeading({
  index,
  kicker,
  title,
  desc,
  align = "left",
}: SectionHeadingProps) {
  return (
    <header
      className={`section-heading reveal ${align === "center" ? "is-center" : ""}`}
      data-reveal
    >
      <div className="section-eyebrow">
        <span className="section-index">{index}</span>
        <span className="section-rule" aria-hidden="true" />
        <span>{kicker}</span>
      </div>
      <h2 className="section-title">{title}</h2>
      {desc ? <p className="section-desc">{desc}</p> : null}
    </header>
  );
}
