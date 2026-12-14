import React, { useState } from "react";
import { VolumeX, Sparkles, ChevronUp, ChevronDown } from "lucide-react";

export default function FloatingStatusPanel({ onOpenWelcome }) {
  const [collapsed, setCollapsed] = useState(true);

  return (
    <div className={`floating-status ${collapsed ? "is-collapsed" : ""}`}>
      <div className="floating-status-head">
        <button
          type="button"
          className="floating-toggle"
          onClick={() => setCollapsed((c) => !c)}
          aria-expanded={!collapsed}
          aria-label="Toggle system status panel"
        >
          <span className="status-pulse" aria-hidden="true" />
          <span className="mono-text">SYS_STATUS.PAN</span>
          {collapsed ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {!collapsed && (
        <div className="floating-status-body">
          <div className="floating-row">
            <VolumeX size={14} aria-hidden="true" />
            <span>Focus Mode: Music-free &amp; fast</span>
          </div>
          <div className="floating-row">
            <span className="mono-chip">TUNISIA · UTC+1</span>
            <span className="mono-chip">ONLINE</span>
          </div>
          <button
            type="button"
            className="retro-btn retro-btn-small"
            onClick={onOpenWelcome}
          >
            <Sparkles size={13} aria-hidden="true" />
            Re-open WELCOME.EXE
          </button>
        </div>
      )}
    </div>
  );
}
