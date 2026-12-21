/**
 * Free External Embed + Direct Local/Hosted Video Resolver
 * --------------------------------------------------------
 * Mode 1 (Default Gallery Cards):
 *   - Uses `directSrc`: native local file in dev (`screenshots_vds/`) OR a
 *     publicly accessible direct `.mp4`/`.mov`/`.webm` URL in production
 *     via `DIRECT_VIDEO_URLS` (or `VITE_DIRECT_*` / `VITE_VIDEO_*` if direct).
 *
 * Mode 2 (Enlarge Reel / Modal View):
 *   - Uses `embed`: official Instagram Reel / YouTube / LinkedIn embed.
 *   - Instagram post URLs are NEVER passed into HTML5 <video src>.
 */
const PRODUCTION_MEDIA_INPUTS = {
  // Engineering projects (LinkedIn official embeds)
  rehla:
    import.meta.env.VITE_VIDEO_REHLA ||
    "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7460360519921778688?compact=1",
  suppertounsi:
    import.meta.env.VITE_VIDEO_SUPERTOUNSI ||
    "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7496217547915128832?compact=1",

  // Creative Studio — Official Instagram Reel URLs (Mode 2 Expanded Modal ONLY)
  gorareel1: "https://www.instagram.com/reels/DMx9QycNxJS/",
  gorareel2: "https://www.instagram.com/reels/DYadTnYtS48/",
  gorareel3: "https://www.instagram.com/reels/DYK7scdN-bI/",
  "THINGS I'M PROUD OF": "https://www.instagram.com/reels/DDIJpNDNhvB/",

  // Creative Studio — YouTube (Unlisted / Shorts)
  microtrotoff: import.meta.env.VITE_VIDEO_MICROTROT || "https://youtu.be/PZWsEKdiXJY",
  freelance1: import.meta.env.VITE_VIDEO_FREELANCE_1 || "https://youtube.com/shorts/j1GP_he7NhU",
  freelance2: import.meta.env.VITE_VIDEO_FREELANCE_2 || "",
  freelance3: import.meta.env.VITE_VIDEO_FREELANCE_3 || "https://youtube.com/shorts/ADZdh3k5rpQ",
};

function isDirectVideoFileUrl(url) {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  // Reject webpage embeds / non-file share URLs
  if (/instagram\.com|youtube\.com|youtu\.be|linkedin\.com/i.test(trimmed)) return false;
  return /^https?:\/\/.+/i.test(trimmed) || trimmed.startsWith("/");
}

// Publicly accessible direct MP4 / MOV URLs for production Mode 1 HTML5 <video>
const DIRECT_VIDEO_URLS = {
  rehla: import.meta.env.VITE_DIRECT_REHLA || "",
  suppertounsi: import.meta.env.VITE_DIRECT_SUPERTOUNSI || "",
  microtrotoff: import.meta.env.VITE_DIRECT_MICROTROT || "",
  gorareel1:
    import.meta.env.VITE_DIRECT_GORA_1 ||
    (isDirectVideoFileUrl(import.meta.env.VITE_VIDEO_GORA_1) ? import.meta.env.VITE_VIDEO_GORA_1 : ""),
  gorareel2:
    import.meta.env.VITE_DIRECT_GORA_2 ||
    (isDirectVideoFileUrl(import.meta.env.VITE_VIDEO_GORA_2) ? import.meta.env.VITE_VIDEO_GORA_2 : ""),
  gorareel3:
    import.meta.env.VITE_DIRECT_GORA_3 ||
    (isDirectVideoFileUrl(import.meta.env.VITE_VIDEO_GORA_3) ? import.meta.env.VITE_VIDEO_GORA_3 : ""),
  freelance1: import.meta.env.VITE_DIRECT_FREELANCE_1 || "",
  freelance2: import.meta.env.VITE_DIRECT_FREELANCE_2 || "",
  freelance3: import.meta.env.VITE_DIRECT_FREELANCE_3 || "",
  "THINGS I'M PROUD OF":
    import.meta.env.VITE_DIRECT_PROUD ||
    (isDirectVideoFileUrl(import.meta.env.VITE_VIDEO_PROUD) ? import.meta.env.VITE_VIDEO_PROUD : ""),
};

const EXPECTED_FILE_NAMES = {
  rehla: "screenshots_vds/rehla/rehla.MP4.MP4",
  suppertounsi: "screenshots_vds/suppertounsi/Screen Recording 2026-12-16 001342.mp4",
  microtrotoff: "screenshots_vds/micro trotoir/microtrotoff.MP4",
  gorareel1: "screenshots_vds/reelsgora/gorareel1.MP4",
  gorareel2: "screenshots_vds/reelsgora/gorareel2.MOV",
  gorareel3: "screenshots_vds/reelsgora/gorareel3.MP4",
  freelance1: "screenshots_vds/freelancereels/freelance1.MOV",
  freelance2: "screenshots_vds/freelancereels/freelance2.MOV",
  freelance3: "screenshots_vds/freelancereels/freelance3.MP4",
  "THINGS I'M PROUD OF": "screenshots_vds/THINGS I'M PROUD OF/THINGS I'M PROUD OF.MOV",
};

const localVideos = import.meta.glob("../../screenshots_vds/**/*.{mp4,MP4,mov,MOV}", {
  eager: true,
  query: "?url",
  import: "default",
});

function extractIframeSrc(raw) {
  const match = raw.match(/src=["']([^"']+)["']/i);
  return match ? match[1] : raw;
}

export function parseMediaEmbed(rawInput) {
  if (!rawInput || typeof rawInput !== "string") return null;
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  const candidateUrl = trimmed.includes("<iframe") ? extractIframeSrc(trimmed) : trimmed;

  // 1. Instagram Reels / Posts (Mode 2 Expanded Reel Modal ONLY)
  const igMatch = candidateUrl.match(
    /(?:https?:\/\/)?(?:www\.)?instagram\.com\/(?:[^/]+\/)?(reel|reels|p)\/([A-Za-z0-9_-]+)/i
  );
  if (igMatch) {
    const kindSegment = igMatch[1].toLowerCase() === "p" ? "p" : "reel";
    const code = igMatch[2];
    const permalink = `https://www.instagram.com/${kindSegment}/${code}/`;
    return {
      platform: "instagram",
      label: "Instagram Reel",
      id: code,
      permalink,
    };
  }

  // 2. YouTube (watch, youtu.be, shorts, embed, live, or 11-char ID — supports Unlisted)
  const ytMatch = candidateUrl.match(
    /(?:https?:\/\/)?(?:(?:www|m)\.)?(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i
  );
  if (ytMatch || /^[A-Za-z0-9_-]{11}$/.test(candidateUrl)) {
    const id = ytMatch ? ytMatch[1] : candidateUrl;
    const isShort = /\/shorts\//i.test(candidateUrl);
    return {
      platform: "youtube",
      label: isShort ? "YouTube Shorts" : "YouTube",
      id,
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`,
      permalink: `https://www.youtube.com/watch?v=${id}`,
    };
  }

  // 3. LinkedIn Official Embed URL or iframe
  if (/linkedin\.com\/embed\/feed\/update\//i.test(candidateUrl)) {
    return {
      platform: "linkedin",
      label: "LinkedIn Video",
      embedUrl: candidateUrl,
      permalink: candidateUrl,
    };
  }

  return null;
}

function findLocalVideo(folderName, filePrefix = "") {
  const folderNeedle = `/screenshots_vds/${folderName.toLowerCase()}/`;
  const matches = Object.entries(localVideos)
    .filter(([key]) => key.toLowerCase().includes(folderNeedle))
    .sort(([a], [b]) => a.localeCompare(b));

  if (filePrefix) {
    const prefixLower = filePrefix.toLowerCase();
    const exact = matches.find(([key]) => {
      const fileName = key.split("/").pop()?.toLowerCase() || "";
      return fileName.startsWith(prefixLower);
    });
    return exact ? exact[1] : "";
  }

  return matches.length > 0 ? matches[0][1] : "";
}

export function getVideoAsset(folderName, filePrefix = "") {
  const configKey = filePrefix || folderName;
  const embed = parseMediaEmbed(PRODUCTION_MEDIA_INPUTS[configKey] || "");
  const localSrc = findLocalVideo(folderName, filePrefix);
  const directSrc = localSrc || DIRECT_VIDEO_URLS[configKey] || "";

  return {
    embed,
    localSrc,
    directSrc,
    expectedFileName: EXPECTED_FILE_NAMES[configKey] || folderName,
    hasPlayableMedia: Boolean(directSrc || embed),
  };
}
