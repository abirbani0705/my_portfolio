/**
 * Centralized Cover-Image Video Catalog (COUV_PHOT + Verified Playback Sources)
 * ----------------------------------------------------------------------------
 * Maps each video to its dedicated cover photograph in screenshots_vds/couv_phot/,
 * local screenshots_vds fallback, Internet Archive H.264 stream (Freelance 2),
 * YouTube Unlisted/Shorts embeds, and Instagram Reel modal permalinks.
 */
import { parseMediaEmbed } from "./videoAssets.js";

import frcCover from "../../screenshots_vds/couv_phot/frc_project/frc_proj.png";
import goraCover1 from "../../screenshots_vds/couv_phot/gora/gora1.png";
import goraCover2 from "../../screenshots_vds/couv_phot/gora/gora2.png";
import goraCover3 from "../../screenshots_vds/couv_phot/gora/gora3.png";
import freelanceCover1 from "../../screenshots_vds/couv_phot/freelance/freelance1.png";
import freelanceCover2 from "../../screenshots_vds/couv_phot/freelance/freelance2.png";
import freelanceCover3 from "../../screenshots_vds/couv_phot/freelance/freelance3.png";
import proudCover from "../../screenshots_vds/couv_phot/thingproudof/thingimproudof.png";

const localVideos = import.meta.glob("../../screenshots_vds/**/*.{mp4,MP4,mov,MOV}", {
  eager: true,
  query: "?url",
  import: "default",
});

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

const FREELANCE_2_ARCHIVE_MP4 =
  import.meta.env.VITE_DIRECT_FREELANCE_2 ||
  "https://archive.org/download/freelance2/freelance1.mp4";

export function buildVideoEntry({
  id,
  category,
  title,
  description = "",
  orientation = "vertical",
  coverImage,
  coverAlt,
  localFolder,
  localPrefix = "",
  hostedDirectUrl = "",
  embedUrl = "",
  instagramUrl = "",
}) {
  const localSrc = findLocalVideo(localFolder, localPrefix);
  const directSrc = localSrc || hostedDirectUrl || "";
  const embed = embedUrl ? parseMediaEmbed(embedUrl) : null;
  const instagramEmbed = instagramUrl ? parseMediaEmbed(instagramUrl) : null;

  return {
    id,
    category,
    title,
    description,
    orientation,
    coverImage,
    coverAlt,
    sourceType: directSrc ? "html5" : embed ? embed.platform : "none",
    directSrc,
    embed,
    instagramEmbed,
    hasPlayableMedia: Boolean(directSrc || embed || instagramEmbed),
  };
}

export function getCreativeVideoCatalog(lang = "en") {
  const isFr = lang === "fr";

  return {
    microTrottoir: buildVideoEntry({
      id: "frc-micro-trottoir",
      category: "french-project",
      title: isFr
        ? "Cours de Français à l'Université — Micro-trottoir"
        : "University French Class — Micro-trottoir",
      description: isFr
        ? "Vidéo de type micro-trottoir réalisée pour un cours de français universitaire : organisation du concept, préparation des questions d'entretien et montage complet."
        : "Street-interview style video produced for a university French class — organizing the concept, preparing interview questions, directing shoots, and editing the final cut.",
      orientation: "horizontal",
      coverImage: frcCover,
      coverAlt: isFr
        ? "Couverture de la vidéo Micro-trottoir"
        : "Cover image for University French Class Micro-trottoir video",
      localFolder: "micro trotoir",
      localPrefix: "microtrotoff",
      hostedDirectUrl: import.meta.env.VITE_DIRECT_MICROTROT || "",
      embedUrl: import.meta.env.VITE_VIDEO_MICROTROT || "https://youtu.be/PZWsEKdiXJY",
    }),

    goraReels: [
      buildVideoEntry({
        id: "gora-1",
        category: "gora",
        title: isFr ? "Reel GORA 01" : "GORA Reel 01",
        orientation: "vertical",
        coverImage: goraCover1,
        coverAlt: isFr ? "Couverture Reel GORA 01" : "Cover image for GORA Reel 01",
        localFolder: "reelsgora",
        localPrefix: "gorareel1",
        hostedDirectUrl: import.meta.env.VITE_DIRECT_GORA_1 || "",
        embedUrl: "https://www.instagram.com/reels/DMx9QycNxJS/",
        instagramUrl: "https://www.instagram.com/reels/DMx9QycNxJS/",
      }),
      buildVideoEntry({
        id: "gora-2",
        category: "gora",
        title: isFr ? "Reel GORA 02" : "GORA Reel 02",
        orientation: "vertical",
        coverImage: goraCover2,
        coverAlt: isFr ? "Couverture Reel GORA 02" : "Cover image for GORA Reel 02",
        localFolder: "reelsgora",
        localPrefix: "gorareel2",
        hostedDirectUrl: import.meta.env.VITE_DIRECT_GORA_2 || "",
        embedUrl: "https://www.instagram.com/reels/DYadTnYtS48/",
        instagramUrl: "https://www.instagram.com/reels/DYadTnYtS48/",
      }),
      buildVideoEntry({
        id: "gora-3",
        category: "gora",
        title: isFr ? "Reel GORA 03" : "GORA Reel 03",
        orientation: "vertical",
        coverImage: goraCover3,
        coverAlt: isFr ? "Couverture Reel GORA 03" : "Cover image for GORA Reel 03",
        localFolder: "reelsgora",
        localPrefix: "gorareel3",
        hostedDirectUrl: import.meta.env.VITE_DIRECT_GORA_3 || "",
        embedUrl: "https://www.instagram.com/reels/DYK7scdN-bI/",
        instagramUrl: "https://www.instagram.com/reels/DYK7scdN-bI/",
      }),
    ],

    freelanceReels: [
      buildVideoEntry({
        id: "fl-1",
        category: "freelance",
        title: isFr ? "Reel Freelance 01" : "Freelance Reel 01",
        orientation: "vertical",
        coverImage: freelanceCover1,
        coverAlt: isFr ? "Couverture Reel Freelance 01" : "Cover image for Freelance Reel 01",
        localFolder: "freelancereels",
        localPrefix: "freelance1",
        hostedDirectUrl: import.meta.env.VITE_DIRECT_FREELANCE_1 || "",
        embedUrl: import.meta.env.VITE_VIDEO_FREELANCE_1 || "https://youtube.com/shorts/j1GP_he7NhU",
      }),
      buildVideoEntry({
        id: "fl-2",
        category: "freelance",
        title: isFr ? "Reel Freelance 02" : "Freelance Reel 02",
        orientation: "vertical",
        coverImage: freelanceCover2,
        coverAlt: isFr ? "Couverture Reel Freelance 02" : "Cover image for Freelance Reel 02",
        localFolder: "freelancereels",
        localPrefix: "freelance2",
        hostedDirectUrl: FREELANCE_2_ARCHIVE_MP4,
      }),
      buildVideoEntry({
        id: "fl-3",
        category: "freelance",
        title: isFr ? "Reel Freelance 03" : "Freelance Reel 03",
        orientation: "vertical",
        coverImage: freelanceCover3,
        coverAlt: isFr ? "Couverture Reel Freelance 03" : "Cover image for Freelance Reel 03",
        localFolder: "freelancereels",
        localPrefix: "freelance3",
        hostedDirectUrl: import.meta.env.VITE_DIRECT_FREELANCE_3 || "",
        embedUrl: import.meta.env.VITE_VIDEO_FREELANCE_3 || "https://youtube.com/shorts/ADZdh3k5rpQ",
      }),
    ],

    proudVideo: buildVideoEntry({
      id: "something-proud-of",
      category: "proud",
      title: isFr
        ? "Atelier de Fabrication de Bracelets pour Étudiants"
        : "Bracelet-Making Workshop for Fellow Students",
      orientation: "vertical",
      coverImage: proudCover,
      coverAlt: isFr
        ? "Couverture de l'atelier bracelets — Something I'm Proud Of"
        : "Cover image for Bracelet-Making Workshop video",
      localFolder: "THINGS I'M PROUD OF",
      hostedDirectUrl: import.meta.env.VITE_DIRECT_PROUD || "",
      embedUrl: "https://www.instagram.com/reels/DDIJpNDNhvB/",
      instagramUrl: "https://www.instagram.com/reels/DDIJpNDNhvB/",
    }),
  };
}

