import React, { useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { ensureInstagramEmbedProcessed } from "../utils/instagramEmbed.js";

/**
 * Unified Embedded Media Player
 * -----------------------------
 * Renders inside the portfolio without forcing visitors off-site:
 * - Instagram Reels: official blockquote.instagram-media + singleton embed.js
 * - YouTube (incl. Unlisted): responsive youtube-nocookie iframe
 * - LinkedIn: official LinkedIn embed iframe
 * - Local dev fallback: native HTML5 <video> when screenshots_vds media is present
 */
export default function EmbeddedMediaPlayer({
  media,
  title,
  orientation = "horizontal",
  externalFallbackLabel = "Open original post",
}) {
  const embed = media?.embed || null;
  const localSrc = media?.localSrc || "";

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
          data-instgrm-permalink={`${embed.permalink}?utm_source=ig_embed&utm_campaign=loading`}
          data-instgrm-version="14"
        >
          <a href={embed.permalink} target="_blank" rel="noreferrer" className="embed-fallback-link">
            <span>{title} — {embed.label}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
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

  if (localSrc) {
    return (
      <video
        src={localSrc}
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
    <a href={embed?.permalink || "#"} target="_blank" rel="noreferrer" className="embed-fallback-link">
      <span>{externalFallbackLabel}</span>
      <ExternalLink size={14} aria-hidden="true" />
    </a>
  );
}
