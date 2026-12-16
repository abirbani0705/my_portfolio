import React from "react";

/**
 * Scalloped Half-Circle Boundary for Creative Studio Ending
 * ---------------------------------------------------------
 * Uses pixel-unit SVG pattern so every semicircle keeps a true,
 * consistent half-circle shape across all screen sizes without blur.
 * Pine Green in Light mode; Baby Pink in Dark mode.
 */
export default function CreativeStudioEnding() {
  return (
    <div className="cs-scallop-divider" aria-hidden="true">
      <svg className="cs-scallop-svg" width="100%" height="46">
        <defs>
          <pattern
            id="cs-scallop-pattern"
            width="68"
            height="46"
            patternUnits="userSpaceOnUse"
          >
            {/* Upper area matching Creative Studio bottom tone */}
            <path
              d="M 0,0 H 68 V 10 A 34,30 0 0,1 0,10 Z"
              fill="var(--cs-body-solid)"
            />
            {/* Bold scalloped semicircle edge */}
            <path
              d="M 0,10 A 34,30 0 0,0 68,10"
              fill="none"
              stroke="var(--cs-end-accent)"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
          </pattern>
        </defs>
        <rect x="0" y="0" width="100%" height="46" fill="url(#cs-scallop-pattern)" />
      </svg>
    </div>
  );
}
