import React from "react";

/**
 * 3D Inflated Balloon Rainbow Title
 * ---------------------------------
 * Renders two curved rainbow-arched lines ("MY CREATIVE" / "SIDE")
 * using chunky balloon typography, glossy baby-pink 3D lighting,
 * specular highlights, and a crisp burgundy outline.
 */
export default function BalloonTitleSvg({ line1 = "MY CREATIVE", line2 = "SIDE" }) {
  return (
    <svg
      viewBox="0 0 920 228"
      className="balloon-title-svg"
      role="img"
      aria-label={`${line1} ${line2}`}
    >
      <defs>
        <path id="balloon-arc-top" d="M 40,126 Q 460,10 880,126" />
        <path id="balloon-arc-bottom" d="M 185,208 Q 460,150 735,208" />

        {/* Glossy baby-pink inflated gradient */}
        <linearGradient id="balloon-pink-fill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF0F5" />
          <stop offset="28%" stopColor="#F9C1D4" />
          <stop offset="72%" stopColor="#EB84A6" />
          <stop offset="100%" stopColor="#D45F86" />
        </linearGradient>

        {/* Glossy 3D puffy lighting + specular shine + soft drop shadow */}
        <filter id="balloon-3d-puff" x="-12%" y="-18%" width="124%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3.8" result="blur" />
          <feSpecularLighting
            in="blur"
            surfaceScale="6.5"
            specularConstant="1.05"
            specularExponent="24"
            lightingColor="#FFFFFF"
            result="specOut"
          >
            <fePointLight x="310" y="-140" z="280" />
          </feSpecularLighting>
          <feComposite in="specOut" in2="SourceAlpha" operator="in" result="specMask" />
          <feComposite
            in="SourceGraphic"
            in2="specMask"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="0.78"
            k4="0"
            result="litBalloon"
          />
          <feDropShadow dx="2" dy="6" stdDeviation="6" floodColor="#3A0F1D" floodOpacity="0.34" />
        </filter>
      </defs>

      {/* Layer 0: Subtle 3D Extruded Depth behind outline */}
      <g className="balloon-depth-group" transform="translate(3, 6)" aria-hidden="true">
        <text className="balloon-text balloon-line-1 balloon-stroke">
          <textPath href="#balloon-arc-top" startOffset="50%" textAnchor="middle">
            {line1}
          </textPath>
        </text>
        <text className="balloon-text balloon-line-2 balloon-stroke">
          <textPath href="#balloon-arc-bottom" startOffset="50%" textAnchor="middle">
            {line2}
          </textPath>
        </text>
      </g>

      {/* Layer 1: Bold Burgundy Outline */}
      <g className="balloon-outline-group" aria-hidden="true">
        <text className="balloon-text balloon-line-1 balloon-stroke">
          <textPath href="#balloon-arc-top" startOffset="50%" textAnchor="middle">
            {line1}
          </textPath>
        </text>
        <text className="balloon-text balloon-line-2 balloon-stroke">
          <textPath href="#balloon-arc-bottom" startOffset="50%" textAnchor="middle">
            {line2}
          </textPath>
        </text>
      </g>

      {/* Layer 2: Glossy 3D Puffy Baby-Pink Balloon Fill */}
      <g filter="url(#balloon-3d-puff)">
        <text className="balloon-text balloon-line-1 balloon-fill">
          <textPath href="#balloon-arc-top" startOffset="50%" textAnchor="middle">
            {line1}
          </textPath>
        </text>
        <text className="balloon-text balloon-line-2 balloon-fill">
          <textPath href="#balloon-arc-bottom" startOffset="50%" textAnchor="middle">
            {line2}
          </textPath>
        </text>
      </g>
    </svg>
  );
}
