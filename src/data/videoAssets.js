/**
 * Safe Local Video Resolver
 * -------------------------
 * Uses Vite's import.meta.glob so all local .MP4 / .MOV files under
 * screenshots_vds/ load and bundle automatically during local dev & builds,
 * while preventing Rollup resolution failures on Vercel where large (>100 MB)
 * video files excluded from Git via .gitignore are not present in the clone.
 */
const localVideos = import.meta.glob("../../screenshots_vds/**/*.{mp4,MP4,mov,MOV}", {
  eager: true,
  query: "?url",
  import: "default",
});

export function getVideoByFolder(folderName, filePrefix = "") {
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
