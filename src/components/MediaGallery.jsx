import React, { useState } from "react";
import { Film, Image as ImageIcon, Maximize2, Play, Sparkles, CheckCircle2 } from "lucide-react";
import { galleryCategories, galleryItems } from "../data/gallery.js";
import RetroWindow from "./RetroWindow.jsx";
import MediaModal from "./MediaModal.jsx";

export default function MediaGallery({ onNotify }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState(null);
  const [gateConfirmed, setGateConfirmed] = useState(false);

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const handleConfirmGate = (choice) => {
    setGateConfirmed(true);
    if (onNotify) {
      onNotify(`CREATIVE_STUDIO.EXE — "${choice}" Gallery studio active.`);
    }
  };

  return (
    <div id="creative-gallery" className="gallery-section-block">
      <div className="gallery-top-bar">
        <div>
          <span className="mono-badge">B · CREATIVE SHOWCASE / MY GALLERY</span>
          <h3 className="subsection-title">Videos, graphics, photography &amp; craft</h3>
        </div>

        {/* Playful retro confirmation dialog before / above entering the creative gallery */}
        {!gateConfirmed ? (
          <RetroWindow
            title="GALLERY_ACCESS.EXE"
            variant="pink"
            grid
            className="gallery-gate-window"
          >
            <div className="gallery-gate-inner">
              <p>
                <Sparkles size={15} aria-hidden="true" />{" "}
                <strong>Warning:</strong> High concentration of color, visual storytelling,
                and experimental frames ahead. Enter gallery mode?
              </p>
              <div className="gallery-gate-buttons">
                <button
                  type="button"
                  className="retro-btn retro-btn-primary retro-btn-small"
                  onClick={() => handleConfirmGate("Yes!")}
                >
                  Yes
                </button>
                <button
                  type="button"
                  className="retro-btn retro-btn-cyan retro-btn-small"
                  onClick={() => handleConfirmGate("Certainly!")}
                >
                  Certainly!
                </button>
                <button
                  type="button"
                  className="retro-btn retro-btn-secondary retro-btn-small"
                  onClick={() => handleConfirmGate("Of course!")}
                >
                  Of course
                </button>
              </div>
            </div>
          </RetroWindow>
        ) : (
          <div className="gallery-unlocked-pill">
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>GALLERY.EXE ACTIVE · READY FOR MEDIA UPLOADS</span>
          </div>
        )}
      </div>

      {/* Category filters */}
      <div className="gallery-filters" role="group" aria-label="Filter creative gallery">
        {galleryCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`filter-pill ${activeCategory === cat.id ? "is-active" : ""}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Asymmetric editorial mosaic */}
      <div className="gallery-mosaic">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className={`gallery-card size-${item.layoutSize} accent-${item.accent}`}
          >
            <div className="gallery-media-frame">
              {!item.isPlaceholder && item.mediaSrc ? (
                item.type === "video" ? (
                  <div className="gallery-video-wrap">
                    <video
                      src={item.mediaSrc}
                      poster={item.posterSrc || undefined}
                      controls
                      muted
                      playsInline
                      preload="metadata"
                      className="gallery-video"
                    />
                  </div>
                ) : (
                  <img
                    src={item.mediaSrc}
                    alt={item.title}
                    loading="lazy"
                    className="gallery-img"
                  />
                )
              ) : (
                <div className="gallery-placeholder-surface">
                  <div className="placeholder-top">
                    <span className="mono-badge">PLACEHOLDER SLOT</span>
                    <span className="placeholder-kind">
                      {item.type === "video" ? (
                        <>
                          <Film size={14} aria-hidden="true" /> VIDEO
                        </>
                      ) : (
                        <>
                          <ImageIcon size={14} aria-hidden="true" /> IMAGE
                        </>
                      )}
                    </span>
                  </div>

                  <div className="placeholder-center">
                    {item.type === "video" ? (
                      <span className="placeholder-play-circle" aria-hidden="true">
                        <Play size={20} />
                      </span>
                    ) : (
                      <span className="placeholder-frame-icon" aria-hidden="true">
                        <ImageIcon size={24} />
                      </span>
                    )}
                    <p className="placeholder-cta">Replaceable slot for your work</p>
                    <code>{item.uploadPath}</code>
                  </div>
                </div>
              )}

              <button
                type="button"
                className="gallery-expand-btn"
                onClick={() => setSelectedItem(item)}
                aria-label={`Open ${item.title} in larger viewer`}
              >
                <Maximize2 size={15} aria-hidden="true" />
                <span>{item.type === "video" ? "Open player" : "Inspect"}</span>
              </button>
            </div>

            <div className="gallery-card-body">
              <div className="gallery-card-meta">
                <span className="gallery-cat-label">{item.categoryLabel}</span>
                <span className="mono-chip">{item.format}</span>
              </div>
              <h4>{item.title}</h4>
              <p>{item.subtitle}</p>
            </div>
          </article>
        ))}
      </div>

      <MediaModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}
