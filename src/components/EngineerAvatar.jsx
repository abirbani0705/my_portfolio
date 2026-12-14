import React from "react";

/**
 * Reusable Avatar Component
 * -------------------------
 * To replace the illustration with your own photograph or custom artwork:
 * 1. Put your file in `src/assets/avatar/` (e.g. `abir.png`).
 * 2. Import it here or pass `imageSrc={abirPhoto}` from Hero.jsx.
 */
export default function EngineerAvatar({
  imageSrc = "",
  alt = "Illustrated portrait of Abir Bani, female computer engineer specializing in cybersecurity and cloud engineering",
  className = "",
}) {
  return (
    <div className={`avatar-frame ${className}`.trim()}>
      <div className="avatar-badge-top" aria-hidden="true">
        <span>CYBER × CLOUD × CREATIVE</span>
      </div>

      {imageSrc ? (
        <img src={imageSrc} alt={alt} className="avatar-photo" loading="eager" />
      ) : (
        <svg
          viewBox="0 0 420 440"
          role="img"
          aria-label={alt}
          className="avatar-svg"
        >
          <defs>
            <pattern id="avatar-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#38CBE8"
                strokeWidth="1"
                strokeOpacity="0.28"
              />
            </pattern>
            <linearGradient id="screen-glow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38CBE8" />
              <stop offset="100%" stopColor="#F8C7E5" />
            </linearGradient>
          </defs>

          {/* Warm editorial backdrop with retro cyan grid */}
          <rect x="14" y="14" width="392" height="412" rx="34" fill="#FFF9D9" />
          <rect x="14" y="14" width="392" height="412" rx="34" fill="url(#avatar-grid)" />

          {/* Sunburst yellow organic shape behind character */}
          <circle cx="212" cy="196" r="134" fill="#FFE56B" />
          <circle
            cx="212"
            cy="196"
            r="146"
            fill="none"
            stroke="#F04420"
            strokeWidth="2.5"
            strokeDasharray="8 8"
          />

          {/* Floating cloud node (top-left) */}
          <g transform="translate(42, 62)" className="avatar-float-slow">
            <rect
              x="0"
              y="0"
              width="86"
              height="44"
              rx="12"
              fill="#FFFDF4"
              stroke="#292019"
              strokeWidth="2.5"
            />
            <path
              d="M22 27h24a7 7 0 0 0 1-14 10 10 0 0 0-19-2 6.5 6.5 0 0 0-6 16Z"
              fill="#38CBE8"
              stroke="#292019"
              strokeWidth="2"
            />
            <circle cx="64" cy="21" r="4" fill="#F04420" />
            <circle cx="74" cy="21" r="4" fill="#FFB2C9" />
          </g>

          {/* Floating shield / security badge (top-right) */}
          <g transform="translate(296, 56)" className="avatar-float-alt">
            <rect
              x="0"
              y="0"
              width="80"
              height="46"
              rx="12"
              fill="#F8C7E5"
              stroke="#292019"
              strokeWidth="2.5"
            />
            <path
              d="M26 11l11 4v8c0 7-4.7 12.2-11 14-6.3-1.8-11-7-11-14v-8l11-4Z"
              fill="#FFF9D9"
              stroke="#292019"
              strokeWidth="2"
            />
            <path
              d="M22 23l3 3 6-6"
              fill="none"
              stroke="#F04420"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="44"
              y="27"
              fontFamily="JetBrains Mono, monospace"
              fontSize="10"
              fontWeight="700"
              fill="#292019"
            >
              TLS
            </text>
          </g>

          {/* Decorative star sparks */}
          <path
            d="M356 172l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z"
            fill="#F04420"
          />
          <path
            d="M66 196l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"
            fill="#38CBE8"
            stroke="#292019"
            strokeWidth="1.5"
          />

          {/* Back hair volume */}
          <path
            d="M138 164c0-54 34-92 74-92s74 38 74 92c0 38 14 78 6 108-12 16-148 16-160 0-8-30 6-70 6-108Z"
            fill="#292019"
          />

          {/* Casual sweater & collar */}
          <path
            d="M114 358c8-56 44-84 98-84s90 28 98 84v68H114v-68Z"
            fill="#FFB2C9"
            stroke="#292019"
            strokeWidth="3"
          />
          {/* Sweater orange editorial stripe */}
          <path
            d="M126 320c28 14 144 14 172 0"
            fill="none"
            stroke="#F04420"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Cream shirt collar */}
          <path
            d="M182 272l30 28 30-28"
            fill="#FFF9D9"
            stroke="#292019"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Neck */}
          <rect
            x="194"
            y="242"
            width="36"
            height="38"
            rx="14"
            fill="#F6C8A5"
            stroke="#292019"
            strokeWidth="2.5"
          />

          {/* Ears & subtle cyan earring */}
          <circle cx="152" cy="186" r="12" fill="#F6C8A5" stroke="#292019" strokeWidth="2.5" />
          <circle cx="272" cy="186" r="12" fill="#F6C8A5" stroke="#292019" strokeWidth="2.5" />
          <circle cx="150" cy="200" r="4.5" fill="#38CBE8" stroke="#292019" strokeWidth="1.8" />
          <circle cx="274" cy="200" r="4.5" fill="#38CBE8" stroke="#292019" strokeWidth="1.8" />

          {/* Face */}
          <path
            d="M154 170c0-42 26-66 58-66s58 24 58 66c0 46-24 80-58 80s-58-34-58-80Z"
            fill="#FAD2B4"
            stroke="#292019"
            strokeWidth="2.8"
          />

          {/* Soft cheeks */}
          <ellipse cx="176" cy="202" rx="10" ry="5.5" fill="#FFB2C9" opacity="0.7" />
          <ellipse cx="248" cy="202" rx="10" ry="5.5" fill="#FFB2C9" opacity="0.7" />

          {/* Expressive eyes */}
          <ellipse cx="187" cy="180" rx="5.5" ry="6.5" fill="#292019" />
          <ellipse cx="237" cy="180" rx="5.5" ry="6.5" fill="#292019" />
          <circle cx="189" cy="178" r="2" fill="#FFF9D9" />
          <circle cx="239" cy="178" r="2" fill="#FFF9D9" />

          {/* Eyebrows */}
          <path
            d="M174 164c7-5 17-5 24-1"
            fill="none"
            stroke="#292019"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M226 163c7-4 17-4 24 1"
            fill="none"
            stroke="#292019"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Editorial round glasses */}
          <circle
            cx="187"
            cy="181"
            r="17"
            fill="#FFF9D9"
            fillOpacity="0.22"
            stroke="#292019"
            strokeWidth="2.8"
          />
          <circle
            cx="237"
            cy="181"
            r="17"
            fill="#FFF9D9"
            fillOpacity="0.22"
            stroke="#292019"
            strokeWidth="2.8"
          />
          <path d="M204 181h16" stroke="#292019" strokeWidth="2.8" />
          <path d="M156 178l14 2" stroke="#292019" strokeWidth="2.5" />
          <path d="M254 180l14-2" stroke="#292019" strokeWidth="2.5" />

          {/* Nose & friendly smile */}
          <path
            d="M212 184c-2 8-3 12 2 14"
            fill="none"
            stroke="#C98A63"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M198 214c9 9 21 9 30 0"
            fill="none"
            stroke="#F04420"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Front wavy bangs + hair clip */}
          <path
            d="M148 158c6-48 36-74 68-74 36 0 64 28 66 74-16-22-36-32-58-34-14 14-36 22-76 34Z"
            fill="#292019"
          />
          <rect
            x="246"
            y="124"
            width="20"
            height="7"
            rx="3.5"
            transform="rotate(24 246 124)"
            fill="#38CBE8"
            stroke="#292019"
            strokeWidth="1.5"
          />

          {/* Laptop with stickers */}
          <g transform="translate(106, 304)">
            {/* Laptop lid */}
            <rect
              x="16"
              y="0"
              width="176"
              height="108"
              rx="14"
              fill="#FFFDF4"
              stroke="#292019"
              strokeWidth="3"
            />
            <rect
              x="24"
              y="8"
              width="160"
              height="92"
              rx="8"
              fill="url(#screen-glow)"
              fillOpacity="0.25"
              stroke="#292019"
              strokeWidth="1.8"
            />
            {/* Terminal lines & stickers on back/front */}
            <circle cx="104" cy="48" r="20" fill="#FFF2A6" stroke="#292019" strokeWidth="2.5" />
            <text
              x="104"
              y="54"
              textAnchor="middle"
              fontFamily="Fraunces, Georgia, serif"
              fontSize="17"
              fontWeight="800"
              fill="#F04420"
            >
              AB
            </text>
            {/* Mini sticker badges */}
            <rect
              x="36"
              y="22"
              width="34"
              height="16"
              rx="5"
              fill="#F8C7E5"
              stroke="#292019"
              strokeWidth="1.6"
              transform="rotate(-8 36 22)"
            />
            <text
              x="53"
              y="33"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="8"
              fontWeight="700"
              fill="#292019"
              transform="rotate(-8 36 22)"
            >
              SSH
            </text>
            <rect
              x="138"
              y="66"
              width="36"
              height="16"
              rx="5"
              fill="#38CBE8"
              stroke="#292019"
              strokeWidth="1.6"
              transform="rotate(6 138 66)"
            />
            <text
              x="156"
              y="77"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
              fontSize="8"
              fontWeight="700"
              fill="#292019"
              transform="rotate(6 138 66)"
            >
              UI/UX
            </text>
            {/* Laptop base */}
            <rect
              x="0"
              y="104"
              width="208"
              height="14"
              rx="7"
              fill="#292019"
            />
          </g>

          {/* Outer crisp border */}
          <rect
            x="14"
            y="14"
            width="392"
            height="412"
            rx="34"
            fill="none"
            stroke="#292019"
            strokeWidth="3"
          />
        </svg>
      )}
    </div>
  );
}
