import React from "react";
import { EngineeringAvatar, CreativeCameraAvatar } from "../components/AboutAvatars.jsx";
import TiltSurface from "../components/TiltSurface.jsx";

export default function AboutSection({ t }) {
  return (
    <section
      id="about"
      className="flow-section about-flow-band"
      aria-labelledby="about-title"
      data-cursor-surface="light"
    >
      <div className="container">
        <div className="about-two-col">
          {/* LEFT SIDE — Short Editorial Introduction */}
          <div className="about-intro-col">
            <span className="section-eyebrow">{t.eyebrow}</span>
            <h2 id="about-title" className="section-display-title">
              {t.title}
            </h2>

            <p className="about-concise-lead">
              {t.introParts.map((part, idx) =>
                part.highlight ? (
                  <span key={idx} className="about-hl">
                    {part.text}
                  </span>
                ) : (
                  <React.Fragment key={idx}>{part.text}</React.Fragment>
                )
              )}
            </p>
          </div>

          {/* RIGHT SIDE — Two Visual Illustrated Blocks Stacked Vertically */}
          <div className="about-visual-stack">
            <TiltSurface as="article" className="about-identity-block block-engineering" maxTilt={1.8}>
              <div className="identity-block-media">
                <EngineeringAvatar alt={t.engineeringBlock.illustrationAlt} />
              </div>

              <div className="identity-block-body">
                <h3>{t.engineeringBlock.heading}</h3>
                <p>{t.engineeringBlock.description}</p>
                <ul className="identity-kw-list">
                  {t.engineeringBlock.keywords.map((kw) => (
                    <li key={kw}>{kw}</li>
                  ))}
                </ul>
              </div>
            </TiltSurface>

            <TiltSurface as="article" className="about-identity-block block-creative" maxTilt={1.8}>
              <div className="identity-block-media">
                <CreativeCameraAvatar alt={t.creativeBlock.illustrationAlt} />
              </div>

              <div className="identity-block-body">
                <h3>{t.creativeBlock.heading}</h3>
                <p>{t.creativeBlock.description}</p>
                <ul className="identity-kw-list">
                  {t.creativeBlock.keywords.map((kw) => (
                    <li key={kw}>{kw}</li>
                  ))}
                </ul>
              </div>
            </TiltSurface>
          </div>
        </div>
      </div>
    </section>
  );
}
