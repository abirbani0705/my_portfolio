import React from "react";

/**
 * Hand-Drawn Ribbon Bow Entrance Separator
 * ----------------------------------------
 * Inspired by the reference composition:
 * - Upper half blends transparently with Education
 * - Full-width horizontal ribbon passes behind the bow
 * - Lower half transitions directly into the vertical alternating stripes
 *   of Creative Studio, adapting to both Light & Dark theme variables.
 */
export default function RibbonBowDivider() {
  return (
    <div className="bow-transition-band" aria-hidden="true">
      {/* Upper transparent half + lower striped half split right behind the horizontal ribbon */}
      <div className="bow-upper-clear" />
      <div className="bow-lower-striped" />

      {/* Full-width horizontal ribbon passing behind the bow */}
      <div className="bow-horizontal-ribbon" />

      {/* Centered hand-drawn SVG bow */}
      <svg
        viewBox="0 0 640 240"
        className="bow-svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Left hanging ribbon tail */}
        <path
          d="M 308 106 C 266 138, 224 176, 250 226 L 269 212 L 284 228 C 268 184, 290 144, 316 112 Z"
          fill="var(--bow-fill)"
          stroke="var(--bow-stroke)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M 294 128 C 272 156, 260 184, 268 206"
          fill="none"
          stroke="var(--bow-stroke)"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Right hanging ribbon tail */}
        <path
          d="M 332 106 C 374 138, 416 176, 390 226 L 371 212 L 356 228 C 372 184, 350 144, 324 112 Z"
          fill="var(--bow-fill)"
          stroke="var(--bow-stroke)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M 346 128 C 368 156, 380 184, 372 206"
          fill="none"
          stroke="var(--bow-stroke)"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Left bow loop */}
        <path
          d="M 312 96 C 242 40, 140 34, 134 86 C 128 134, 232 128, 312 108 Z"
          fill="var(--bow-fill)"
          stroke="var(--bow-stroke)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M 296 99 C 238 64, 174 60, 166 86 C 162 104, 226 106, 294 103"
          fill="none"
          stroke="var(--bow-stroke)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M 284 106 C 246 112, 206 114, 184 104"
          fill="none"
          stroke="var(--bow-stroke)"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Right bow loop */}
        <path
          d="M 328 96 C 398 40, 500 34, 506 86 C 512 134, 408 128, 328 108 Z"
          fill="var(--bow-fill)"
          stroke="var(--bow-stroke)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M 344 99 C 402 64, 466 60, 474 86 C 478 104, 414 106, 346 103"
          fill="none"
          stroke="var(--bow-stroke)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M 356 106 C 394 112, 434 114, 456 104"
          fill="none"
          stroke="var(--bow-stroke)"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.6"
        />

        {/* Central knot */}
        <path
          d="M 304 89 C 310 82, 330 82, 336 89 C 340 96, 340 112, 335 117 C 328 122, 312 122, 305 117 C 300 112, 300 96, 304 89 Z"
          fill="var(--bow-fill)"
          stroke="var(--bow-stroke)"
          strokeWidth="2.5"
        />
        <path
          d="M 310 95 C 316 92, 324 92, 330 95"
          fill="none"
          stroke="var(--bow-stroke)"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.65"
        />
      </svg>
    </div>
  );
}
