import React, { useEffect, useState } from "react";
import { X, Film, Images, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import EmbeddedMediaPlayer from "./EmbeddedMediaPlayer.jsx";

function GitHubSmallIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

export default function ProjectDetailModal({ project, t, onClose }) {
  const [showMedia, setShowMedia] = useState(false);
  const [shotIdx, setShotIdx] = useState(0);

  useEffect(() => {
    setShowMedia(false);
    setShotIdx(0);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const hasLiveDemo = Boolean(project.liveDemoUrl);
  const videoMedia =
    project.videoMedia ||
    (project.videoSrc
      ? { embed: null, localSrc: project.videoSrc, hasPlayableMedia: true }
      : null);
  const hasVideo = project.resourceType === "video" && Boolean(videoMedia?.hasPlayableMedia);
  const hasScreenshots =
    project.resourceType === "screenshots" &&
    Array.isArray(project.screenshots) &&
    project.screenshots.length > 0;
  const hasSource = Boolean(project.repoUrl);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card work-modal-card">
        <div className="modal-head">
          <div>
            <span className="work-context-pill">{project.context}</span>
            <h3 id="work-modal-title">{project.name}</h3>
          </div>

          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label={t.closeLabel}
          >
            <X size={20} />
          </button>
        </div>

        <p className="modal-summary">{project.fullDescription}</p>

        {Array.isArray(project.mlMetrics) && project.mlMetrics.length > 0 && (
          <div className="modal-metrics-grid" aria-label="Model evaluation metrics">
            {project.mlMetrics.map((metric) => (
              <div key={metric.label} className="modal-metric-box">
                <span className="modal-metric-label">{metric.label}</span>
                <strong className="modal-metric-value">{metric.value}</strong>
              </div>
            ))}
          </div>
        )}

        <div className="modal-two-cols">
          <div className="modal-details-block">
            <h4>{t.purposeHeading}</h4>
            <ul>
              {project.purposeFeatures.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </div>

          <div className="modal-details-block">
            <h4>{t.contributionHeading}</h4>
            <p className="modal-contrib-text">{project.contribution}</p>

            <h4 className="modal-tech-sub">{t.techHeading}</h4>
            <ul className="work-tech-pills">
              {project.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Action Row: Live Demo, Video, Screenshots & GitHub Source Code */}
        <div className="modal-action-bar">
          {hasLiveDemo && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-resource-action is-demo-primary"
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span>{t.resourceButtons.liveDemo}</span>
            </a>
          )}

          {hasVideo && (
            <button
              type="button"
              className="btn-resource-action"
              onClick={() => setShowMedia((prev) => !prev)}
            >
              <Film size={16} aria-hidden="true" />
              <span>{t.resourceButtons.video}</span>
            </button>
          )}

          {hasScreenshots && (
            <button
              type="button"
              className="btn-resource-action"
              onClick={() => setShowMedia((prev) => !prev)}
            >
              <Images size={16} aria-hidden="true" />
              <span>
                {t.resourceButtons.screenshots} ({project.screenshots.length})
              </span>
            </button>
          )}

          {hasSource && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className={`btn-resource-action ${hasLiveDemo ? "is-secondary-link" : ""}`}
            >
              <GitHubSmallIcon />
              <span>{t.resourceButtons.sourceCode}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}

          {!hasLiveDemo && !hasVideo && !hasScreenshots && !hasSource && (
            <button type="button" className="btn-resource-action" disabled>
              <span>{t.resourceButtons.unavailable}</span>
            </button>
          )}
        </div>

        {/* Expanded Real Media Area inside Modal */}
        {showMedia && hasVideo && (
          <div className="modal-media-viewer">
            <EmbeddedMediaPlayer
              media={videoMedia}
              title={project.name}
              orientation="horizontal"
            />
          </div>
        )}

        {showMedia && hasScreenshots && (
          <div className="modal-media-viewer">
            <div className="modal-screenshot-stage">
              <img
                src={project.screenshots[shotIdx]}
                alt={`${project.name} screenshot ${shotIdx + 1}`}
                className="modal-project-screenshot"
              />
            </div>

            {project.screenshots.length > 1 && (
              <div className="modal-gallery-controls">
                <button
                  type="button"
                  className="shot-nav-btn"
                  onClick={() =>
                    setShotIdx((i) => (i - 1 + project.screenshots.length) % project.screenshots.length)
                  }
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="shot-thumbs">
                  {project.screenshots.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      className={`shot-thumb-btn ${i === shotIdx ? "is-active" : ""}`}
                      onClick={() => setShotIdx(i)}
                      aria-label={`View screenshot ${i + 1}`}
                    >
                      <img src={src} alt="" />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="shot-nav-btn"
                  onClick={() => setShotIdx((i) => (i + 1) % project.screenshots.length)}
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
