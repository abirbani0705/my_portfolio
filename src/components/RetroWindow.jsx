import React, { useState } from "react";

export default function RetroWindow({
  title = "WINDOW.EXE",
  variant = "pink", // "pink" | "cyan" | "yellow" | "orange"
  grid = false,
  collapsible = false,
  onClose,
  className = "",
  headerRight = null,
  children,
}) {
  const [minimized, setMinimized] = useState(false);

  return (
    <div
      className={`retro-window retro-${variant} ${grid ? "retro-grid-bg" : ""} ${className}`.trim()}
    >
      <div className="retro-titlebar">
        <div className="retro-title-left">
          <span className="retro-dot" aria-hidden="true" />
          <span className="retro-title-text">{title}</span>
        </div>

        <div className="retro-controls">
          {headerRight}
          {collapsible && (
            <button
              type="button"
              className="retro-ctrl-btn"
              onClick={() => setMinimized((m) => !m)}
              aria-label={minimized ? `Expand ${title}` : `Minimize ${title}`}
              title={minimized ? "Expand" : "Minimize"}
            >
              {minimized ? "□" : "_"}
            </button>
          )}
          {onClose ? (
            <button
              type="button"
              className="retro-ctrl-btn retro-ctrl-close"
              onClick={onClose}
              aria-label={`Close ${title}`}
              title="Close"
            >
              ×
            </button>
          ) : (
            <span className="retro-ctrl-deco" aria-hidden="true">
              <span>_</span>
              <span>□</span>
              <span>×</span>
            </span>
          )}
        </div>
      </div>

      {!minimized && <div className="retro-body">{children}</div>}
    </div>
  );
}
