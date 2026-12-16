import React from "react";

/**
 * Consistent Character Illustrations for the About Section
 * --------------------------------------------------------
 * Both illustrations share the same character design (dark wavy hair,
 * stylish glasses, warm skin tone, Pine Green × Baby Pink × Coral palette).
 */

export function EngineeringAvatar({ alt }) {
  return (
    <svg
      viewBox="0 0 180 180"
      role="img"
      aria-label={alt}
      className="about-avatar-svg"
    >
      {/* Soft circular backdrop */}
      <circle cx="90" cy="90" r="82" fill="#FFF5DF" stroke="#173D32" strokeWidth="2" />

      {/* Subtle cloud & shield badges */}
      <g transform="translate(20, 26)">
        <rect width="42" height="22" rx="11" fill="#173D32" />
        <path
          d="M12 14h15a3.5 3.5 0 0 0 .5-7 5 5 0 0 0-9.6-1 3.2 3.2 0 0 0-5.9 8Z"
          fill="#F8DCE5"
        />
      </g>
      <g transform="translate(124, 28)">
        <circle cx="15" cy="15" r="14" fill="#E98F9F" stroke="#173D32" strokeWidth="1.8" />
        <path
          d="M15 8l6 2.3v4.4c0 3.7-2.6 6.6-6 7.7-3.4-1.1-6-4-6-7.7v-4.4L15 8Z"
          fill="#FFF5DF"
          stroke="#173D32"
          strokeWidth="1.5"
        />
      </g>

      {/* Back hair */}
      <path
        d="M58 72c0-25 14-40 32-40s32 15 32 40c0 18 4 36 0 48-8 6-56 6-64 0-4-12 0-30 0-48Z"
        fill="#241B17"
      />

      {/* Pine green casual blazer over baby pink top */}
      <path
        d="M44 156c4-28 20-42 46-42s42 14 46 42H44Z"
        fill="#173D32"
        stroke="#102B23"
        strokeWidth="2"
      />
      <path d="M76 114l14 22 14-22c-9-2-19-2-28 0Z" fill="#F8DCE5" />

      {/* Neck & face */}
      <rect x="82" y="96" width="16" height="20" rx="7" fill="#F2C7A8" />
      <path
        d="M65 74c0-20 11-31 25-31s25 11 25 31c0 22-11 37-25 37s-25-15-25-37Z"
        fill="#F5CEB2"
        stroke="#173D32"
        strokeWidth="2"
      />

      {/* Friendly eyes & glasses */}
      <circle cx="80" cy="76" r="2.5" fill="#173D32" />
      <circle cx="100" cy="76" r="2.5" fill="#173D32" />
      <circle cx="80" cy="76" r="7.5" fill="none" stroke="#173D32" strokeWidth="2" />
      <circle cx="100" cy="76" r="7.5" fill="none" stroke="#173D32" strokeWidth="2" />
      <path d="M87.5 76h5" stroke="#173D32" strokeWidth="2" />

      {/* Smile & blush */}
      <ellipse cx="73" cy="85" rx="4" ry="2.2" fill="#E98F9F" opacity="0.6" />
      <ellipse cx="107" cy="85" rx="4" ry="2.2" fill="#E98F9F" opacity="0.6" />
      <path
        d="M84 92c4 4 9 4 13 0"
        fill="none"
        stroke="#173D32"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Front hair & clip */}
      <path
        d="M62 71c2-22 14-34 29-34 16 0 28 12 29 34-8-10-18-14-28-15-8 7-18 11-30 15Z"
        fill="#241B17"
      />
      <rect
        x="104"
        y="53"
        width="10"
        height="3.5"
        rx="1.7"
        transform="rotate(22 104 53)"
        fill="#E98F9F"
      />

      {/* Sleek laptop */}
      <g transform="translate(45, 118)">
        <rect
          x="8"
          y="0"
          width="74"
          height="42"
          rx="7"
          fill="#102B23"
          stroke="#F8DCE5"
          strokeWidth="2"
        />
        <rect x="14" y="6" width="62" height="30" rx="4" fill="#1F5142" />
        <circle cx="45" cy="21" r="8" fill="#E98F9F" />
        <path d="M42 21l2 2 4-4" fill="none" stroke="#102B23" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="0" y="40" width="90" height="6" rx="3" fill="#EABBCB" />
      </g>
    </svg>
  );
}

export function CreativeCameraAvatar({ alt }) {
  return (
    <svg
      viewBox="0 0 180 180"
      role="img"
      aria-label={alt}
      className="about-avatar-svg"
    >
      {/* Soft circular backdrop */}
      <circle cx="90" cy="90" r="82" fill="#FFF5DF" stroke="#173D32" strokeWidth="2" />

      {/* Decorative editorial framing sparks */}
      <path d="M26 42v-10h10M154 42v-10h-10" fill="none" stroke="#E98F9F" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M142 68l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5Z" fill="#173D32" />

      {/* Back hair */}
      <path
        d="M56 72c0-26 15-42 34-42s34 16 34 42c0 18 4 36 0 48-8 6-60 6-68 0-4-12 0-30 0-48Z"
        fill="#241B17"
      />

      {/* Coral-pink sweater / creative outfit */}
      <path
        d="M44 156c4-28 20-42 46-42s42 14 46 42H44Z"
        fill="#E98F9F"
        stroke="#173D32"
        strokeWidth="2"
      />
      <path d="M74 114l16 18 16-18" fill="#FFF5DF" stroke="#173D32" strokeWidth="1.8" strokeLinejoin="round" />

      {/* Neck & upper head peeking above camera */}
      <rect x="82" y="96" width="16" height="19" rx="7" fill="#F2C7A8" />
      <path
        d="M65 72c0-20 11-31 25-31s25 11 25 31c0 20-11 33-25 33s-25-13-25-33Z"
        fill="#F5CEB2"
        stroke="#173D32"
        strokeWidth="2"
      />

      {/* One eye visible above camera viewfinder + glasses */}
      <circle cx="79" cy="70" r="2.5" fill="#173D32" />
      <circle cx="101" cy="70" r="2.5" fill="#173D32" />
      <circle cx="79" cy="70" r="7.5" fill="none" stroke="#173D32" strokeWidth="1.9" />
      <circle cx="101" cy="70" r="7.5" fill="none" stroke="#173D32" strokeWidth="1.9" />
      <path d="M86.5 70h7" stroke="#173D32" strokeWidth="1.9" />

      {/* Front hair & clip */}
      <path
        d="M61 68c2-22 14-34 29-34 16 0 28 12 29 34-8-10-18-14-28-15-8 7-18 11-30 15Z"
        fill="#241B17"
      />
      <rect
        x="104"
        y="50"
        width="10"
        height="3.5"
        rx="1.7"
        transform="rotate(22 104 50)"
        fill="#A9C5B2"
      />

      {/* Clearly visible camera held in front of her face */}
      <g transform="translate(46, 76)">
        {/* Viewfinder top hump */}
        <path
          d="M28 8l6-8h20l6 8H28Z"
          fill="#173D32"
          stroke="#102B23"
          strokeWidth="1.8"
        />
        {/* Shutter button */}
        <rect x="14" y="3" width="10" height="5" rx="2" fill="#E98F9F" stroke="#173D32" strokeWidth="1.4" />
        {/* Camera main body */}
        <rect
          x="6"
          y="8"
          width="76"
          height="46"
          rx="10"
          fill="#173D32"
          stroke="#102B23"
          strokeWidth="2"
        />
        {/* Accent stripe */}
        <rect x="6" y="18" width="76" height="8" fill="#A9C5B2" opacity="0.35" />
        {/* Prominent camera lens */}
        <circle cx="44" cy="31" r="18" fill="#FFF5DF" stroke="#102B23" strokeWidth="2.2" />
        <circle cx="44" cy="31" r="12.5" fill="#102B23" stroke="#E98F9F" strokeWidth="2" />
        <circle cx="44" cy="31" r="6" fill="#265748" />
        <circle cx="48" cy="27" r="2.2" fill="#F8DCE5" />
        {/* Flash / sensor dot */}
        <circle cx="71" cy="17" r="3" fill="#F8DCE5" />
        {/* Hands gripping sides of camera */}
        <rect x="0" y="22" width="11" height="22" rx="5.5" fill="#F5CEB2" stroke="#173D32" strokeWidth="1.8" />
        <rect x="77" y="22" width="11" height="22" rx="5.5" fill="#F5CEB2" stroke="#173D32" strokeWidth="1.8" />
      </g>
    </svg>
  );
}
