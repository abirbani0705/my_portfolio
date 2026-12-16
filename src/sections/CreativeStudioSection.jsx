import React, { useEffect, useState } from "react";
import { ArrowRight, Film, Maximize2, X, ExternalLink } from "lucide-react";
import { siteConfig } from "../data/siteConfig.js";
import TiltSurface from "../components/TiltSurface.jsx";
import RibbonBowDivider from "../components/RibbonBowDivider.jsx";
import BalloonTitleSvg from "../components/BalloonTitleSvg.jsx";

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function VideoSlot({
  src,
  title,
  orientation = "vertical",
  missingText,
  onEnlarge,
  enlargeLabel,
}) {
  if (src) {
    return (
      <div className={`creative-video-frame orientation-${orientation}`}>
        <video
          src={src}
          controls
          playsInline
          preload="metadata"
          aria-label={title}
          className="creative-video-player"
        />
        {onEnlarge && (
          <button
            type="button"
            className="reel-enlarge-btn"
            onClick={onEnlarge}
            aria-label={`${enlargeLabel}: ${title}`}
          >
            <Maximize2 size={13} aria-hidden="true" />
            <span>{enlargeLabel}</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={`creative-video-empty orientation-${orientation}`}>
      <Film size={24} aria-hidden="true" />
      <span className="video-empty-title">{title}</span>
      <span className="video-empty-note">{missingText}</span>
    </div>
  );
}

export default function CreativeStudioSection({ t }) {
  const [lightboxImg, setLightboxImg] = useState(null);
  const [lightboxReel, setLightboxReel] = useState(null);
  const { videoSection, graphicSection, proudSection } = t;

  useEffect(() => {
    if (!lightboxImg && !lightboxReel) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setLightboxImg(null);
        setLightboxReel(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxImg, lightboxReel]);

  return (
    <section
      id="creative-studio"
      className="creative-studio-section"
      aria-labelledby="creative-hero-title"
      data-cursor-surface="adaptive"
    >
      {/* A. Hand-drawn Bow Separator transitioning from Education into Creative Studio */}
      <RibbonBowDivider />

      {/* B. Exclusive Full-Width Striped Entrance + Rainbow Balloon Title + Sticker Portrait */}
      <div className="cs-striped-entrance">
        <div className="container cs-entrance-container">
          <span className="cs-entrance-eyebrow">{t.eyebrow}</span>
          <h2 id="creative-hero-title" className="sr-only">
            {t.heroTitle}
          </h2>

          <div className="cs-sticker-stage">
            {/* Playfully scattered activity labels around title & portrait */}
            <span className="cs-scatter-label scatter-tl">{t.floatingLabels.topLeft}</span>
            <span className="cs-scatter-label scatter-bl">{t.floatingLabels.bottomLeft}</span>
            <span className="cs-scatter-label scatter-tr">{t.floatingLabels.topRight}</span>
            <span className="cs-scatter-label scatter-br">{t.floatingLabels.bottomRight}</span>

            {/* Decorative sparkles */}
            <svg viewBox="0 0 24 24" className="poster-spark spark-left" aria-hidden="true">
              <path fill="currentColor" d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2Z" />
            </svg>
            <svg viewBox="0 0 24 24" className="poster-spark spark-right" aria-hidden="true">
              <path fill="currentColor" d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2Z" />
            </svg>

            {/* Two-line curved 3D inflated baby-pink balloon title */}
            <div className="cs-balloon-title-wrap">
              <BalloonTitleSvg line1="MY CREATIVE" line2="SIDE" />
            </div>

            {/* Transparent sticker portrait placed cleanly below & slightly right (NOT covering the words) */}
            <div className="creative-sticker-below-right">
              <img
                src={siteConfig.creativePhotoSrc}
                alt={t.photoAlt}
                className="creative-sticker-img"
              />
            </div>
          </div>
        </div>

        <div className="cs-stripes-fade-out" aria-hidden="true" />
      </div>

      {/* Creative Studio Body */}
      <div className="cs-gallery-body">
        <div className="container">
          {/* =====================================================
              A. VIDEO EDITING
              ===================================================== */}
          <div className="creative-subsection cs-first-sub">
            <header className="cs-subhead">
              <h3>{videoSection.heading}</h3>
              <p>{videoSection.subheading}</p>
            </header>

            {/* 1. University French class – Micro-trottoir (Horizontal MP4) */}
            <TiltSurface as="article" className="micro-trottoir-panel" maxTilt={2.0}>
              <div className="micro-video-col">
                <VideoSlot
                  src={videoSection.microTrottoir.videoSrc}
                  title={videoSection.microTrottoir.title}
                  orientation="horizontal"
                  missingText={videoSection.missingVideoNote}
                />
              </div>
              <div className="micro-copy-col">
                <span className="cs-badge-soft">01 · MICRO-TROTTOIR</span>
                <h4>{videoSection.microTrottoir.title}</h4>
                <p>{videoSection.microTrottoir.description}</p>
              </div>
            </TiltSurface>

            {/* 2. GORA – Three Reels + Instagram Link */}
            <div className="reels-group">
              <div className="reels-group-head">
                <div>
                  <h4>{videoSection.goraReels.heading}</h4>
                  <p className="reels-group-sub">{videoSection.goraReels.subtitle}</p>
                </div>

                <a
                  href={videoSection.goraReels.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="gora-ig-link"
                >
                  <InstagramIcon />
                  <span>{videoSection.goraReels.instagramLabel}</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>

              <div className="reels-three-grid">
                {videoSection.goraReels.items.map((reel) => (
                  <div key={reel.id} className="reel-card">
                    <VideoSlot
                      src={reel.videoSrc}
                      title={reel.title}
                      orientation="vertical"
                      missingText={videoSection.missingVideoNote}
                      enlargeLabel={videoSection.openModalLabel}
                      onEnlarge={reel.videoSrc ? () => setLightboxReel(reel) : undefined}
                    />
                    <span className="reel-caption">{reel.title}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Freelance work – Three Reels */}
            <div className="reels-group reels-group-freelance">
              <div className="reels-group-head">
                <div>
                  <h4>{videoSection.freelanceReels.heading}</h4>
                  <p className="reels-group-sub">{videoSection.freelanceReels.subtitle}</p>
                </div>
                <span className="cs-badge-mint">{videoSection.freelanceReels.badge}</span>
              </div>

              <div className="reels-three-grid">
                {videoSection.freelanceReels.items.map((reel) => (
                  <div key={reel.id} className="reel-card">
                    <VideoSlot
                      src={reel.videoSrc}
                      title={reel.title}
                      orientation="vertical"
                      missingText={videoSection.missingVideoNote}
                      enlargeLabel={videoSection.openModalLabel}
                      onEnlarge={reel.videoSrc ? () => setLightboxReel(reel) : undefined}
                    />
                    <span className="reel-caption">{reel.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* =====================================================
              B. GRAPHIC DESIGN
              ===================================================== */}
          <div className="creative-subsection">
            <header className="cs-subhead">
              <h3>{graphicSection.heading}</h3>
              <p>{graphicSection.subheading}</p>
            </header>

            {graphicSection.rows.map((row) => (
              <div key={row.id} className="gfx-block">
                <h4 className="gfx-sub-label">{row.title}</h4>
                {row.layout === "trio-bridge" ? (
                  <div className="gfx-trio-bridge">
                    {row.items.map((item, idx) => (
                      <React.Fragment key={item.id}>
                        <div className={`gfx-trio-slot role-${item.role}`}>
                          <span className="bc-side-label">{item.label}</span>
                          <TiltSurface className="gfx-tile-wrap" maxTilt={2.2}>
                            <button
                              type="button"
                              className="gfx-transparent-frame"
                              onClick={() => setLightboxImg(item)}
                            >
                              <div
                                className="gfx-ratio-stage"
                                style={{ aspectRatio: item.aspectRatio }}
                              >
                                <img
                                  src={item.src}
                                  alt={item.alt}
                                  loading="lazy"
                                  className="gfx-img-natural"
                                />
                              </div>
                            </button>
                          </TiltSurface>
                        </div>
                        {idx < row.items.length - 1 && (
                          <span className="gfx-trio-arrow" aria-hidden="true">
                            <ArrowRight size={16} />
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                ) : (
                  <div className={`gfx-full-row cols-${row.columns}`}>
                    {row.items.map((item) => (
                      <TiltSurface key={item.id} className="gfx-tile-wrap" maxTilt={2.2}>
                        <button
                          type="button"
                          className="gfx-transparent-frame"
                          onClick={() => setLightboxImg(item)}
                        >
                          <div
                            className="gfx-ratio-stage"
                            style={{ aspectRatio: row.aspectRatio }}
                          >
                            <img
                              src={item.src}
                              alt={item.alt}
                              loading="lazy"
                              className="gfx-img-natural"
                            />
                          </div>
                        </button>
                      </TiltSurface>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Business Cards */}
            <div className="gfx-block">
              <h4 className="gfx-sub-label">{graphicSection.businessCardsTitle}</h4>
              <div className="business-cards-full-stack">
                {graphicSection.businessCards.map((card) => (
                  <div key={card.id} className="business-card-full-pair">
                    <div className="bc-side">
                      <span className="bc-side-label">
                        {card.title} · {graphicSection.frontLabel}
                      </span>
                      <TiltSurface className="gfx-tile-wrap" maxTilt={2.2}>
                        <button
                          type="button"
                          className="gfx-transparent-frame"
                          onClick={() =>
                            setLightboxImg({
                              src: card.frontSrc,
                              alt: `${card.title} — ${graphicSection.frontLabel}`,
                            })
                          }
                        >
                          <div
                            className="gfx-ratio-stage"
                            style={{ aspectRatio: "1050 / 600" }}
                          >
                            <img
                              src={card.frontSrc}
                              alt={`${card.title} — ${graphicSection.frontLabel}`}
                              loading="lazy"
                              className="gfx-img-natural"
                            />
                          </div>
                        </button>
                      </TiltSurface>
                    </div>

                    <div className="bc-side">
                      <span className="bc-side-label">
                        {card.title} · {graphicSection.backLabel}
                      </span>
                      <TiltSurface className="gfx-tile-wrap" maxTilt={2.2}>
                        <button
                          type="button"
                          className="gfx-transparent-frame"
                          onClick={() =>
                            setLightboxImg({
                              src: card.backSrc,
                              alt: `${card.title} — ${graphicSection.backLabel}`,
                            })
                          }
                        >
                          <div
                            className="gfx-ratio-stage"
                            style={{ aspectRatio: "1050 / 600" }}
                          >
                            <img
                              src={card.backSrc}
                              alt={`${card.title} — ${graphicSection.backLabel}`}
                              loading="lazy"
                              className="gfx-img-natural"
                            />
                          </div>
                        </button>
                      </TiltSurface>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* =====================================================
              C. THINGS I'M PROUD OF
              ===================================================== */}
          <div className="creative-subsection">
            <TiltSurface as="article" className="proud-panel" maxTilt={2.0}>
              <div className="proud-video-col">
                <VideoSlot
                  src={proudSection.videoSrc}
                  title={proudSection.subtitle}
                  orientation="vertical"
                  missingText={proudSection.missingVideoNote}
                  enlargeLabel={videoSection.openModalLabel}
                  onEnlarge={
                    proudSection.videoSrc
                      ? () =>
                          setLightboxReel({
                            title: proudSection.subtitle,
                            videoSrc: proudSection.videoSrc,
                          })
                      : undefined
                  }
                />
              </div>

              <div className="proud-copy-col">
                <span className="cs-badge-soft">COMMUNITY &amp; CRAFT</span>
                <h3 className="proud-heading">{proudSection.heading}</h3>
                <h4>{proudSection.subtitle}</h4>
                <p>{proudSection.description}</p>
                <ul className="proud-tags">
                  {proudSection.highlights.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </TiltSurface>
          </div>
        </div>
      </div>

      {/* Graphic Lightbox Modal */}
      {lightboxImg && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxImg(null);
          }}
        >
          <div className="modal-card gfx-lightbox-card">
            <div className="modal-head">
              <h3>{lightboxImg.alt}</h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setLightboxImg(null)}
                aria-label="Close preview"
              >
                <X size={20} />
              </button>
            </div>
            <img src={lightboxImg.src} alt={lightboxImg.alt} className="gfx-lightbox-img" />
          </div>
        </div>
      )}

      {/* Viewport-Fitted Reel Lightbox Modal */}
      {lightboxReel && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxReel(null);
          }}
        >
          <div className="modal-card reel-lightbox-card">
            <div className="modal-head">
              <h3>{lightboxReel.title}</h3>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setLightboxReel(null)}
                aria-label="Close Reel"
              >
                <X size={20} />
              </button>
            </div>
            <div className="reel-lightbox-stage">
              <video
                src={lightboxReel.videoSrc}
                controls
                playsInline
                preload="metadata"
                className="reel-lightbox-video"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
