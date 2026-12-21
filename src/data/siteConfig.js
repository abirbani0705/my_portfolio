import abirHeroPhoto from "../assets/avatar/abir-bani.png";
import abirCreativePhoto from "../assets/avatar/abir-creative.png";

/**
 * Central Site Configuration
 * --------------------------
 * Single source of truth for portraits, email, CV path, and social profiles.
 */
export const siteConfig = {
  brandName: "ABIR BANI",
  monogram: "AB",
  email: "abirbanipro@gmail.com",
  photoSrc: abirHeroPhoto,
  creativePhotoSrc: abirCreativePhoto,
  cvPath: "/assets/cv/CV_Abir_Bani_EN.pdf",
  cvFileName: "CV_Abir_Bani_EN.pdf",
  cvFiles: {
    en: {
      path: "/assets/cv/CV_Abir_Bani_EN.pdf",
      fileName: "CV_Abir_Bani_EN.pdf",
    },
    fr: {
      path: "/assets/cv/Abir_Bani_CV_FR.pdf",
      fileName: "Abir_Bani_CV_FR.pdf",
    },
  },
  social: {
    linkedin: {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/abir-bani/",
    },
    github: {
      label: "GitHub",
      url: "https://github.com/abirbani0705",
    },
  },
};
