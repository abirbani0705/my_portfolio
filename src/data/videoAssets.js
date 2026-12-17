/**
 * Safe Local + Production Video Resolver
 * --------------------------------------
 * 1. If a hosted CDN / Vercel Blob / Cloudinary URL is configured in
 *    PRODUCTION_VIDEO_URLS below (or via VITE_VIDEO_* env var), use it in
 *    both development and production.
 * 2. Otherwise, Vite's import.meta.glob automatically resolves local .MP4/.MOV
 *    files under screenshots_vds/ when present on disk, while safely returning
 *    "" on Vercel when >100 MB video binaries are excluded via .gitignore.
 */
const PRODUCTION_VIDEO_URLS = {
  rehla: import.meta.env.VITE_VIDEO_REHLA || "",
  suppertounsi: import.meta.env.VITE_VIDEO_SUPERTOUNSI || "",
  microtrotoff: import.meta.env.VITE_VIDEO_MICROTROT || "",
  gorareel1: import.meta.env.VITE_VIDEO_GORA_1 || "",
  gorareel2: import.meta.env.VITE_VIDEO_GORA_2 || "",
  gorareel3: import.meta.env.VITE_VIDEO_GORA_3 || "",
  freelance1: import.meta.env.VITE_VIDEO_FREELANCE_1 || "",
  freelance2: import.meta.env.VITE_VIDEO_FREELANCE_2 || "",
  freelance3: import.meta.env.VITE_VIDEO_FREELANCE_3 || "",
  "THINGS I'M PROUD OF": import.meta.env.VITE_VIDEO_PROUD || "",
};

const localVideos = import.meta.glob("../../screenshots_vds/**/*.{mp4,MP4,mov,MOV}", {
  eager: true,
  query: "?url",
  import: "default",
});

export function getVideoByFolder(folderName, filePrefix = "") {
  const overrideKey = filePrefix || folderName;
  if (PRODUCTION_VIDEO_URLS[overrideKey]) {
    return PRODUCTION_VIDEO_URLS[overrideKey];
  }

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
