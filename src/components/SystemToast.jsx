import React from "react";
import { Terminal, X } from "lucide-react";

export default function SystemToast({ message, onDismiss }) {
  if (!message) return null;

  return (
    <aside className="system-toast" role="status" aria-live="polite">
      <div className="system-toast-bar">
        <span className="system-toast-title">
          <Terminal size={13} aria-hidden="true" />
          SYSTEM.NOTIFY
        </span>
        <button
          type="button"
          className="system-toast-close"
          onClick={onDismiss}
          aria-label="Dismiss notification"
        >
          <X size={13} />
        </button>
      </div>
      <p className="system-toast-msg">{message}</p>
    </aside>
  );
}
