import React from "react";

export default function SectionTitle({
  eyebrow,
  title,
  phrase,
  description,
  align = "left",
  accent = "orange",
}) {
  return (
    <header className={`section-header align-${align} accent-${accent}`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-heading">{title}</h2>
      <div className="section-meta-row">
        {phrase && <p className="section-phrase">{phrase}</p>}
        {description && <p className="section-desc">{description}</p>}
      </div>
    </header>
  );
}
