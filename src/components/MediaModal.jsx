import React, { useEffect } from "react";
import { X, Film, Image as ImageIcon, FolderOpen } from "lucide-react";
import RetroWindow from "./RetroWindow.jsx";

export default function MediaModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="media-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="media-modal-wrap">
        <RetroWindow
          title={`${item.categoryLabel.toUpperCase()} — VIEWER.EXE`}
          variant="pink"
          grid
          onClose={onClose}
          className="media-modal-window"
        >
          <div className="media-modal-stage">
            {!item.isPlaceholder && item.mediaSrc ? (
              item.type === "video" ? (
                <video
                  src={item.mediaSrc}
                  poster={item.posterSrc || undefined}
                  controls
                  playsInline
                  preload="metadata"
                  className="media-modal-video"
                >
                  Your browser does not support HTML5 video playback.
                </video>
              ) : (
                <img
                  src={item.mediaSrc}
                  alt={item.title}
                  className="media-modal-image"
                />
              )
            ) : (
              <div className="media-modal-placeholder">
                <div className="placeholder-badge-row">
                  {item.type === "video" ? (
                    <Film size={28} aria-hidden="true" />
                  ) : (
                    <ImageIcon size={28} aria-hidden="true" />
                  )}
                  <span className="mono-badge">TEMPORARY PLACEHOLDER SLOT</span>
                </div>
                <h4>Ready for your original {item.type} asset</h4>
                <p>
                  Drop your file into <code>{item.uploadPath}</code> and add its import in{" "}
                  <code>src/data/gallery.js</code> under id <code>{item.id}</code>.
                </p>
                <div className="placeholder-path-pill">
                  <FolderOpen size={15} aria-hidden="true" />
                  <span>{item.uploadPath}</span>
                </div>
              </div>
            )}
          </div>

          <div className="media-modal-details">
            <div className="media-modal-meta">
              <span className="mono-badge">{item.year}</span>
              <span className="mono-chip">{item.format}</span>
            </div>
            <h3 id="media-modal-title">{item.title}</h3>
            <p className="media-modal-desc">{item.description}</p>
            <div className="media-modal-footer">
              <ul className="tech-pill-list">
                {item.tags.map((tag) => (
                  <li key={tag} className="tech-pill">
                    {tag}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="retro-btn retro-btn-secondary"
                onClick={onClose}
              >
                <X size={14} aria-hidden="true" />
                <span>Close viewer</span>
              </button>
            </div>
          </div>
        </RetroWindow>
      </div>
    </div>
  );
}
