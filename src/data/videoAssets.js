/**
 * Free External Embed + Safe Local Video Resolver
 * ---------------------------------------------
 * Supports:
 * - Official Instagram Reels / Posts (via permalink -> blockquote + embed.js)
 * - Official YouTube / YouTube Shorts / Unlisted videos (URL, short link, ID, or iframe)
 * - Official LinkedIn Video Embeds (iframe HTML or embed URL)
 * - Local screenshots_vds fallback during local development via Vite's import.meta.glob
 */
const PRODUCTION_MEDIA_INPUTS = {
  // Engineering projects (LinkedIn official embeds)
  rehla:
    import.meta.env.VITE_VIDEO_REHLA ||
    "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7460360519921778688?compact=1",
  suppertounsi:
    import.meta.env.VITE_VIDEO_SUPERTOUNSI ||
    "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7496217547915128832?compact=1",

  // Creative Studio — Instagram Reels
  gorareel1:
    import.meta.env.VITE_VIDEO_GORA_1 || "https://www.instagram.com/reels/DMx9QycNxJS/",
  gorareel2:
    import.meta.env.VITE_VIDEO_GORA_2 || "https://www.instagram.com/reels/DYadTnYtS48/",
  gorareel3:
    import.meta.env.VITE_VIDEO_GORA_3 || "https://www.instagram.com/reels/DYK7scdN-bI/",
  "THINGS I'M PROUD OF":
    import.meta.env.VITE_VIDEO_PROUD || "https://www.instagram.com/reels/DDIJpNDNhvB/",

  // Pending YouTube Unlisted URLs (provide link or ID when uploaded)
  microtrotoff: import.meta.env.VITE_VIDEO_MICROTROT || "",
  freelance1: import.meta.env.VITE_VIDEO_FREELANCE_1 || "",
  freelance2: import.meta.env.VITE_VIDEO_FREELANCE_2 || "",
  freelance3: import.meta.env.VITE_VIDEO_FREELANCE_3 || "",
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

  // 1. Instagram Reels / Posts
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

  // 2. YouTube (watch, youtu.be, shorts, embed, live, or 11-char ID — works with Unlisted videos)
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

  return {
    embed,
    localSrc,
    hasPlayableMedia: Boolean(embed || localSrc),
  };
}
