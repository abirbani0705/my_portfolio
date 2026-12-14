import React, { useEffect } from "react";
import { Sparkles } from "lucide-react";
import RetroWindow from "./RetroWindow.jsx";

export default function WelcomeDialog({ isOpen, onClose, onStartTour }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="welcome-dock"
      role="dialog"
      aria-modal="false"
      aria-labelledby="welcome-dialog-title"
    >
      <RetroWindow
        title="WELCOME.EXE"
        variant="pink"
        grid
        onClose={onClose}
        className="welcome-window"
      >
        <div className="welcome-content">
          <div className="welcome-header-row">
            <span className="welcome-icon-badge" aria-hidden="true">
              <Sparkles size={18} />
            </span>
            <span className="mono-badge">ABIR_OS · v2.6</span>
          </div>

          <h2 id="welcome-dialog-title" className="welcome-heading">
            Hello there!
          </h2>

          <p className="welcome-copy">
            You&apos;ve just entered Abir&apos;s creative universe.
            <br />
            A little engineering, a little creativity, and lots of curiosity.
            <br />
            <strong>Ready to explore?</strong>
          </p>

          <div className="welcome-actions">
            <button type="button" className="retro-btn retro-btn-primary" onClick={onStartTour}>
              Let&apos;s go!
            </button>
            <button type="button" className="retro-btn retro-btn-secondary" onClick={onClose}>
              Explore first
            </button>
          </div>
        </div>
      </RetroWindow>
    </div>
  );
}
