import React from "react";
import { ArrowRight, MapPin, Mail } from "lucide-react";
import { siteConfig } from "../data/siteConfig.js";
import InlineAnimatedDomain from "../components/InlineAnimatedDomain.jsx";
import PortraitFrame from "../components/PortraitFrame.jsx";
import SocialIdentityLinks from "../components/SocialIdentityLinks.jsx";

export default function HeroSection({
  t,
  domains,
  onExploreWork,
  cvFeedback,
  theme,
}) {
  const surfaceTone = theme === "dark" ? "dark" : "light";

  return (
    <section
      id="home"
      className="hero-band"
      aria-labelledby="hero-name"
      data-cursor-surface={surfaceTone}
    >
      <div className="container hero-grid">
        {/* LEFT COLUMN */}
        <div className="hero-left-col">
          <div className="hero-pill-badge">
            <span className="hero-pill-dot" aria-hidden="true" />
            <span>{t.statusPill}</span>
          </div>

          <p className="hero-role-eyebrow">{t.role}</p>

          <h1 id="hero-name" className="hero-name-display">
            <span className="hero-name-first">{t.firstName}</span>
            <span className="hero-name-last">{t.lastName}</span>
          </h1>

          <p className="hero-spec-line">
            {t.specializationLead ? (
              <>
                <span className="hero-spec-lead">{t.specializationLead}</span>
                <span className="hero-spec-sep" aria-hidden="true"> &amp; </span>
                <span className="hero-spec-accent">{t.specializationAccent}</span>
              </>
            ) : (
              t.specialization
            )}
          </p>

          <p className="hero-short-intro">
            {t.introParts
              ? t.introParts.map((part, i) =>
                  part.tone === "base" ? (
                    <React.Fragment key={i}>{part.text}</React.Fragment>
                  ) : (
                    <span key={i} className={`hero-intro-accent tone-${part.tone}`}>
                      {part.text}
                    </span>
                  )
                )
              : t.shortIntro}
          </p>

          <InlineAnimatedDomain prefix={t.inlinePrefix} domains={domains} />

          <div className="hero-meta-strip">
            <span className="hero-meta-item">
              <MapPin size={15} className="hero-meta-pin" aria-hidden="true" />
              <span>{t.location}</span>
            </span>
            <a href={`mailto:${siteConfig.email}`} className="hero-meta-item hero-email-link">
              <Mail size={15} className="hero-meta-mail" aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </a>
          </div>

          <div className="hero-cta-wrap">
            <a
              href="#work"
              className="btn-primary-hero"
              onClick={(e) => {
                e.preventDefault();
                onExploreWork();
              }}
            >
              <span>{t.exploreWork}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>

          {cvFeedback && (
            <p className="cv-feedback-toast" role="status" aria-live="polite">
              {cvFeedback}
            </p>
          )}
        </div>

        {/* RIGHT COLUMN */}
        <div className="hero-right-col">
          <PortraitFrame alt={t.photoAlt} keywords={t.editorialKeywords} />
          <SocialIdentityLinks className="hero-social-row" />
        </div>
      </div>
    </section>
  );
}
