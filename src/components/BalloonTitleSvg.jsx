import React from "react";

/**
 * Single 3D Inflated Baby-Pink Balloon Word
 * ----------------------------------------
 * Renders an individual balloon word with consistent cap height,
 * glossy 3D lighting, specular shine, and burgundy outline.
 */
export function BalloonWord({ word, width = 220, idSuffix }) {
  const gradId = `balloon-pink-${idSuffix}`;
  const filterId = `balloon-3d-${idSuffix}`;

  return (
    <svg
      viewBox={`0 0 ${width} 112`}
      className="balloon-word-svg"
      role="img"
      aria-label={word}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF2F7" />
          <stop offset="28%" stopColor="#FFD7E7" />
          <stop offset="72%" stopColor="#F294B8" />
          <stop offset="100%" stopColor="#D7608C" />
        </linearGradient>

        <filter id={filterId} x="-15%" y="-20%" width="130%" height="145%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3.4" result="blur" />
          <feSpecularLighting
            in="blur"
            surfaceScale="6"
            specularConstant="1.05"
            specularExponent="24"
            lightingColor="#FFFFFF"
            result="specOut"
          >
            <fePointLight x={width * 0.35} y="-120" z="240" />
          </feSpecularLighting>
          <feComposite in="specOut" in2="SourceAlpha" operator="in" result="specMask" />
          <feComposite
            in="SourceGraphic"
            in2="specMask"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="0.76"
            k4="0"
            result="litBalloon"
          />
          <feDropShadow dx="2" dy="5" stdDeviation="5" floodColor="#431623" floodOpacity="0.36" />
        </filter>
      </defs>

      {/* Subtle 3D Extruded Depth */}
      <g transform="translate(3, 5)" aria-hidden="true">
        <text x="50%" y="86" textAnchor="middle" className="balloon-word-text balloon-stroke">
          {word}
        </text>
      </g>

      {/* Crisp Burgundy Outline */}
      <g aria-hidden="true">
        <text x="50%" y="86" textAnchor="middle" className="balloon-word-text balloon-stroke">
          {word}
        </text>
      </g>

      {/* Glossy 3D Baby-Pink Balloon Fill */}
      <g filter={`url(#${filterId})`}>
        <text
          x="50%"
          y="86"
          textAnchor="middle"
          className="balloon-word-text"
          fill={`url(#${gradId})`}
        >
          {word}
        </text>
      </g>
    </svg>
  );
}

export default BalloonWord;
