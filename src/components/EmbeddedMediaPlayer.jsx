import React, { useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { ensureInstagramEmbedProcessed } from "../utils/instagramEmbed.js";

/**
 * Unified Embedded Media Player (Mode 2 Modal & YouTube/LinkedIn Embeds)
 * ----------------------------------------------------------------------
 * Renders inside the portfolio without forcing visitors off-site:
 * - Instagram Reels: official captioned blockquote.instagram-media + singleton embed.js
 * - YouTube (incl. Unlisted): responsive youtube-nocookie iframe
 * - LinkedIn: official LinkedIn embed iframe
 * - Direct video fallback: native HTML5 <video> when local/hosted direct MP4 is present
 */
export default function EmbeddedMediaPlayer({
  media,
  title,
  orientation = "horizontal",
  externalFallbackLabel = "Watch Reel",
}) {
  const embed = media?.embed || null;
  const directSrc = media?.directSrc || media?.localSrc || "";

  useEffect(() => {
    if (embed?.platform === "instagram") {
      ensureInstagramEmbedProcessed();
    }
  }, [embed]);

  if (embed?.platform === "instagram") {
    return (
      <div className="embed-instagram-shell">
        <blockquote
          key={embed.permalink}
          className="instagram-media"
          data-instgrm-captioned=""
          data-instgrm-permalink={`${embed.permalink}?utm_source=ig_embed&utm_campaign=loading`}
          data-instgrm-version="14"
          style={{
            background: "#FFFFFF",
            border: 0,
            borderRadius: "14px",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.16)",
            margin: "0 auto",
            maxWidth: "390px",
            minWidth: "280px",
            padding: 0,
            width: "100%",
          }}
        >
          <div style={{ padding: "16px", textAlign: "center" }}>
            <a
              href={embed.permalink}
              target="_blank"
              rel="noreferrer"
              className="embed-fallback-link"
            >
              <span>{title} — Instagram</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </blockquote>
      </div>
    );
  }

  if (embed?.platform === "youtube") {
    return (
      <div className={`embed-frame-shell orientation-${orientation}`}>
        <iframe
          src={embed.embedUrl}
          title={title}
          className="embed-iframe-player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    );
  }

  if (embed?.platform === "linkedin") {
    return (
      <div className="embed-linkedin-shell">
        <iframe
          src={embed.embedUrl}
          title={title}
          className="embed-iframe-player"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  if (directSrc) {
    return (
      <video
        src={`${directSrc}#t=0.1`}
        controls
        playsInline
        preload="metadata"
        aria-label={title}
        className={
          orientation === "vertical" ? "reel-lightbox-video" : "modal-project-video"
        }
      />
    );
  }

  return (
    <span className="video-empty-note">
      {externalFallbackLabel}
    </span>
  );
}
