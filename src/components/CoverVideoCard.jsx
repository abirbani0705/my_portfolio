import React, { useEffect, useRef, useState } from "react";
import { Play, X, Maximize2 } from "lucide-react";

/**
 * Cover-Image-First Video Card (COUV_PHOT Architecture)
 * -----------------------------------------------------
 * 1. Displays the dedicated cover photograph from screenshots_vds/couv_phot/ immediately.
 * 2. Clicking the cover smoothly transitions into inline playback:
 *    - Direct HTML5 MP4 / Internet Archive H.264 stream / local file -> inline <video controls>
 *    - YouTube Unlisted / Shorts -> inline responsive YouTube player (?autoplay=1)
 *    - Instagram-only fallback -> opens in-portfolio official Instagram modal
 * 3. Visitors can pause/resume directly or close back to restore the cover photograph cleanly.
 */
export default function CoverVideoCard({
  item,
  playLabel = "Play Video",
  closeVideoLabel = "Close",
  enlargeLabel = "Enlarge Reel",
  onEnlargeInstagram,
}) {
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const videoRef = useRef(null);

  const canPlayDirect = Boolean(item?.directSrc);
  const isYouTube = !canPlayDirect && item?.embed?.platform === "youtube";
  const hasInlinePlayer = canPlayDirect || isYouTube;
  const orientation = item?.orientation || "vertical";

  useEffect(() => {
    if (isPlayingInline && canPlayDirect && videoRef.current) {
      document.querySelectorAll("video.creative-video-player").forEach((el) => {
        if (el !== videoRef.current && !el.paused) {
          el.pause();
        }
      });
      videoRef.current.play().catch(() => {
        // Ignore browser autoplay policy interruptions; user controls remain visible
      });
    }
  }, [isPlayingInline, canPlayDirect]);

  const handleCoverClick = () => {
    if (hasInlinePlayer) {
      setIsPlayingInline(true);
    } else if (onEnlargeInstagram) {
      onEnlargeInstagram(item);
    }
  };

  const handleCloseInline = () => {
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    setIsPlayingInline(false);
  };

  const autoplayYoutubeUrl =
    isYouTube && item?.embed?.embedUrl
      ? `${item.embed.embedUrl}${item.embed.embedUrl.includes("?") ? "&" : "?"}autoplay=1`
      : "";

  return (
    <div className={`creative-video-frame cover-video-card orientation-${orientation}`}>
      {isPlayingInline && canPlayDirect && (
        <>
          <video
            ref={videoRef}
            src={item.directSrc}
            controls
            playsInline
            preload="metadata"
            aria-label={item.title}
            className="creative-video-player"
          />
          <div className="cover-player-toolbar">
            {onEnlargeInstagram && item?.instagramEmbed && (
              <button
                type="button"
                className="reel-enlarge-btn"
                onClick={() => onEnlargeInstagram(item)}
                aria-label={`${enlargeLabel}: ${item.title}`}
              >
                <Maximize2 size={12} aria-hidden="true" />
                <span>{enlargeLabel}</span>
              </button>
            )}
            <button
              type="button"
              className="cover-back-btn"
              onClick={handleCloseInline}
              aria-label={`${closeVideoLabel}: ${item.title}`}
            >
              <X size={13} aria-hidden="true" />
              <span>{closeVideoLabel}</span>
            </button>
          </div>
        </>
      )}

      {isPlayingInline && isYouTube && (
        <>
          <iframe
            src={autoplayYoutubeUrl}
            title={item.title}
            className="embed-iframe-player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <button
            type="button"
            className="cover-back-btn is-youtube-corner"
            onClick={handleCloseInline}
            aria-label={`${closeVideoLabel}: ${item.title}`}
          >
            <X size={13} aria-hidden="true" />
            <span>{closeVideoLabel}</span>
          </button>
        </>
      )}

      {!isPlayingInline && (
        <>
          <button
            type="button"
            className="cover-thumb-trigger"
            onClick={handleCoverClick}
            aria-label={`${playLabel}: ${item.title}`}
          >
            <img
              src={item.coverImage}
              alt={item.coverAlt || item.title}
              loading="lazy"
              className="cover-thumb-img"
            />
            <span className="cover-thumb-scrim" aria-hidden="true" />
            <span className="cover-play-pill" aria-hidden="true">
              <Play size={20} fill="currentColor" />
            </span>
          </button>

          {onEnlargeInstagram && item?.instagramEmbed && (
            <button
              type="button"
              className="reel-enlarge-btn"
              onClick={() => onEnlargeInstagram(item)}
              aria-label={`${enlargeLabel}: ${item.title}`}
            >
              <Maximize2 size={12} aria-hidden="true" />
              <span>{enlargeLabel}</span>
            </button>
          )}
        </>
      )}
    </div>
  );
}
