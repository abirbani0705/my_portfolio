import { getVideoAsset } from "./videoAssets.js";

const microtrotVideo = getVideoAsset("micro trotoir", "microtrotoff");

const goraReel1 = getVideoAsset("reelsgora", "gorareel1");
const goraReel2 = getVideoAsset("reelsgora", "gorareel2");
const goraReel3 = getVideoAsset("reelsgora", "gorareel3");

const freelanceReel1 = getVideoAsset("freelancereels", "freelance1");
const freelanceReel2 = getVideoAsset("freelancereels", "freelance2");
const freelanceReel3 = getVideoAsset("freelancereels", "freelance3");

const proudVideo = getVideoAsset("THINGS I'M PROUD OF");

import perfum1 from "../../screenshots_vds/perfums/Screenshot 2026-12-16 005309.png";
import perfum2 from "../../screenshots_vds/perfums/Screenshot 2026-12-16 005316.png";
import perfum3 from "../../screenshots_vds/perfums/Screenshot 2026-12-16 005344.png";

import gommage1 from "../../screenshots_vds/gommage/1.png";
import gommage2 from "../../screenshots_vds/gommage/2.png";
import sable1 from "../../screenshots_vds/sable parfumé/1.png";
import sable2 from "../../screenshots_vds/sable parfumé/2.png";
import kariteImg from "../../screenshots_vds/beurre de karité/beurre de karité.png";
import cryoImg from "../../screenshots_vds/enveloppement cryo/enveloppement cryo  28.86cm.png";

import yaourtFraiseImg from "../../screenshots_vds/design yaourt à boire/fraise.png";
import yaourtRealPhoto from "../../screenshots_vds/design yaourt à boire/photo_reelle_de_produit.PNG";
import yaourtNatureImg from "../../screenshots_vds/design yaourt à boire/nature.png";

import card1Front from "../../screenshots_vds/cartes visite/face carte visite 1.png";
import card1Back from "../../screenshots_vds/cartes visite/dos carte visite 1.png";
import card2Front from "../../screenshots_vds/cartes visite/face carte visite 2.png";
import card2Back from "../../screenshots_vds/cartes visite/dos carte visite 2.png";

export const GORA_INSTAGRAM_URL =
  "https://www.instagram.com/labo_gora?utm_source=ig_web_button_share_sheet&gwpx=ZDNlMzQwMzIxNw==";

export const creativeStudioContent = {
  en: {
    eyebrow: "06 · CREATIVE STUDIO",
    heroTitle: "MY CREATIVE SIDE",
    photoAlt: "Portrait of Abir Bani layered over My Creative Side typography",
    floatingLabels: {
      topLeft: "Content Creation",
      bottomLeft: "Video Editing",
      topRight: "Media Management",
      bottomRight: "Graphic Design",
    },
    videoSection: {
      heading: "A. Video Editing",
      subheading: "Interviews, short-form reels, and brand storytelling.",
      missingVideoNote: "YouTube Unlisted link or video file ready to be added",
      openModalLabel: "Watch Reel",
      playVideoLabel: "Play Video",
      microTrottoir: {
        title: "University French Class — Micro-trottoir",
        description:
          "Street-interview style video produced for a university French class — organizing the concept, preparing interview questions, directing shoots, and editing the final cut.",
        videoMedia: microtrotVideo,
        videoSrc: microtrotVideo.localSrc,
      },
      goraReels: {
        heading: "GORA — Three Reels",
        subtitle: "Examples of my video work for GORA.",
        instagramLabel: "GORA – View Instagram",
        instagramUrl: GORA_INSTAGRAM_URL,
        items: [
          { id: "gora-1", title: "GORA Reel 01", videoMedia: goraReel1, videoSrc: goraReel1.localSrc },
          { id: "gora-2", title: "GORA Reel 02", videoMedia: goraReel2, videoSrc: goraReel2.localSrc },
          { id: "gora-3", title: "GORA Reel 03", videoMedia: goraReel3, videoSrc: goraReel3.localSrc },
        ],
      },
      freelanceReels: {
        heading: "Freelance Work — Three Reels",
        subtitle: "Selected vertical video edits for independent projects.",
        badge: "FREELANCE PRODUCTION",
        items: [
          { id: "fl-1", title: "Freelance Reel 01", videoMedia: freelanceReel1, videoSrc: freelanceReel1.localSrc },
          { id: "fl-2", title: "Freelance Reel 02", videoMedia: freelanceReel2, videoSrc: freelanceReel2.localSrc },
          { id: "fl-3", title: "Freelance Reel 03", videoMedia: freelanceReel3, videoSrc: freelanceReel3.localSrc },
        ],
      },
    },
    graphicSection: {
      heading: "B. Graphic Design",
      subheading: "Product packaging, custom client perfume labels, and print-ready identity pieces.",
      rows: [
        {
          id: "perfumes",
          columns: 3,
          aspectRatio: "730 / 776",
          title: "Perfume Labels — Client Editions",
          items: [
            { id: "p1", src: perfum1, alt: "Perfume label design 1 created to client preferences" },
            { id: "p2", src: perfum2, alt: "Perfume label design 2 created to client preferences" },
            { id: "p3", src: perfum3, alt: "Perfume label design 3 created to client preferences" },
          ],
        },
        {
          id: "gommage",
          columns: 2,
          aspectRatio: "1999 / 571",
          title: "Gommage Designs — Orange & Coffee",
          items: [
            { id: "g1", src: gommage1, alt: "Orange gommage skincare product label design" },
            { id: "g2", src: gommage2, alt: "Coffee gommage skincare product label design" },
          ],
        },
        {
          id: "sable",
          columns: 2,
          aspectRatio: "2000 / 480",
          title: "Scented Sand — Sable Parfumé",
          items: [
            { id: "s1", src: sable1, alt: "Sable parfumé product packaging design 1" },
            { id: "s2", src: sable2, alt: "Sable parfumé product packaging design 2" },
          ],
        },
        {
          id: "karite-cryo",
          columns: 2,
          aspectRatio: "2000 / 417",
          title: "Shea Butter & Enveloppement Cryo",
          items: [
            { id: "k1", src: kariteImg, alt: "Beurre de karité product label design" },
            { id: "c1", src: cryoImg, alt: "Enveloppement cryo product packaging design" },
          ],
        },
        {
          id: "yaourt-boire",
          layout: "trio-bridge",
          title: "Yaourt à Boire — Strawberry, Final Product & Nature",
          items: [
            {
              id: "yb-fraise",
              role: "design",
              label: "Strawberry Design",
              aspectRatio: "1656 / 578",
              src: yaourtFraiseImg,
              alt: "Yaourt à boire strawberry packaging design",
            },
            {
              id: "yb-real",
              role: "photo",
              label: "Real Final Product",
              aspectRatio: "433 / 577",
              src: yaourtRealPhoto,
              alt: "Real photograph of the final Yaourt à boire product",
            },
            {
              id: "yb-nature",
              role: "design",
              label: "Nature Design",
              aspectRatio: "1691 / 592",
              src: yaourtNatureImg,
              alt: "Yaourt à boire nature packaging design",
            },
          ],
        },
      ],
      businessCardsTitle: "Business Cards",
      frontLabel: "Front",
      backLabel: "Back",
      businessCards: [
        {
          id: "card-1",
          title: "Business Card 01",
          frontSrc: card1Front,
          backSrc: card1Back,
        },
        {
          id: "card-2",
          title: "Business Card 02",
          frontSrc: card2Front,
          backSrc: card2Back,
        },
      ],
    },
    proudSection: {
      heading: "THINGS I'M PROUD OF",
      subtitle: "Bracelet-Making Workshop for Fellow Students",
      description:
        "I organized a hands-on bracelet-making workshop for students like me — creating a welcoming creative pause where participants could design, assemble, and leave with handmade pieces of their own.",
      highlights: ["Student Community", "Hands-on Craft", "Creative Workshop"],
      videoMedia: proudVideo,
      videoSrc: proudVideo.localSrc,
      missingVideoNote: "Instagram Reel linked cleanly",
    },
  },
  fr: {
    eyebrow: "06 · STUDIO CRÉATIF",
    heroTitle: "MY CREATIVE SIDE",
    photoAlt: "Portrait d'Abir Bani superposé au titre My Creative Side",
    floatingLabels: {
      topLeft: "Création de Contenu",
      bottomLeft: "Montage Vidéo",
      topRight: "Gestion Média",
      bottomRight: "Design Graphique",
    },
    videoSection: {
      heading: "A. Montage Vidéo",
      subheading: "Micro-trottoir, reels verticaux et narration visuelle de marque.",
      missingVideoNote: "Lien YouTube Non Répertorié ou vidéo prêt à être ajouté",
      openModalLabel: "Voir le Reel",
      playVideoLabel: "Lire la vidéo",
      microTrottoir: {
        title: "Cours de Français à l'Université — Micro-trottoir",
        description:
          "Vidéo de type micro-trottoir réalisée pour un cours de français universitaire : organisation du concept, préparation des questions d'entretien et montage complet.",
        videoMedia: microtrotVideo,
        videoSrc: microtrotVideo.localSrc,
      },
      goraReels: {
        heading: "GORA — Trois Reels",
        subtitle: "Exemples de mes réalisations vidéo pour GORA.",
        instagramLabel: "GORA – Voir Instagram",
        instagramUrl: GORA_INSTAGRAM_URL,
        items: [
          { id: "gora-1", title: "Reel GORA 01", videoMedia: goraReel1, videoSrc: goraReel1.localSrc },
          { id: "gora-2", title: "Reel GORA 02", videoMedia: goraReel2, videoSrc: goraReel2.localSrc },
          { id: "gora-3", title: "Reel GORA 03", videoMedia: goraReel3, videoSrc: goraReel3.localSrc },
        ],
      },
      freelanceReels: {
        heading: "Projets Freelance — Trois Reels",
        subtitle: "Sélection de montages verticaux pour des projets indépendants.",
        badge: "PRODUCTION FREELANCE",
        items: [
          { id: "fl-1", title: "Reel Freelance 01", videoMedia: freelanceReel1, videoSrc: freelanceReel1.localSrc },
          { id: "fl-2", title: "Reel Freelance 02", videoMedia: freelanceReel2, videoSrc: freelanceReel2.localSrc },
          { id: "fl-3", title: "Reel Freelance 03", videoMedia: freelanceReel3, videoSrc: freelanceReel3.localSrc },
        ],
      },
    },
    graphicSection: {
      heading: "B. Design Graphique",
      subheading: "Packaging produits, étiquettes de parfums sur mesure et supports imprimés.",
      rows: [
        {
          id: "perfumes",
          columns: 3,
          aspectRatio: "730 / 776",
          title: "Étiquettes de Parfums — Éditions Clients",
          items: [
            { id: "p1", src: perfum1, alt: "Design d'étiquette de parfum 1 selon le choix du client" },
            { id: "p2", src: perfum2, alt: "Design d'étiquette de parfum 2 selon le choix du client" },
            { id: "p3", src: perfum3, alt: "Design d'étiquette de parfum 3 selon le choix du client" },
          ],
        },
        {
          id: "gommage",
          columns: 2,
          aspectRatio: "1999 / 571",
          title: "Designs Gommage — Orange & Café",
          items: [
            { id: "g1", src: gommage1, alt: "Design produit pour gommage à l'orange" },
            { id: "g2", src: gommage2, alt: "Design produit pour gommage au café" },
          ],
        },
        {
          id: "sable",
          columns: 2,
          aspectRatio: "2000 / 480",
          title: "Sable Parfumé",
          items: [
            { id: "s1", src: sable1, alt: "Design produit pour sable parfumé 1" },
            { id: "s2", src: sable2, alt: "Design produit pour sable parfumé 2" },
          ],
        },
        {
          id: "karite-cryo",
          columns: 2,
          aspectRatio: "2000 / 417",
          title: "Beurre de Karité & Enveloppement Cryo",
          items: [
            { id: "k1", src: kariteImg, alt: "Design produit pour beurre de karité" },
            { id: "c1", src: cryoImg, alt: "Design produit pour enveloppement cryo" },
          ],
        },
        {
          id: "yaourt-boire",
          layout: "trio-bridge",
          title: "Yaourt à Boire — Fraise, Produit Réel & Nature",
          items: [
            {
              id: "yb-fraise",
              role: "design",
              label: "Design Fraise",
              aspectRatio: "1656 / 578",
              src: yaourtFraiseImg,
              alt: "Design packaging yaourt à boire fraise",
            },
            {
              id: "yb-real",
              role: "photo",
              label: "Produit Réel",
              aspectRatio: "433 / 577",
              src: yaourtRealPhoto,
              alt: "Photo réelle du produit final yaourt à boire",
            },
            {
              id: "yb-nature",
              role: "design",
              label: "Design Nature",
              aspectRatio: "1691 / 592",
              src: yaourtNatureImg,
              alt: "Design packaging yaourt à boire nature",
            },
          ],
        },
      ],
      businessCardsTitle: "Cartes de Visite",
      frontLabel: "Recto",
      backLabel: "Verso",
      businessCards: [
        {
          id: "card-1",
          title: "Carte de Visite 01",
          frontSrc: card1Front,
          backSrc: card1Back,
        },
        {
          id: "card-2",
          title: "Carte de Visite 02",
          frontSrc: card2Front,
          backSrc: card2Back,
        },
      ],
    },
    proudSection: {
      heading: "THINGS I'M PROUD OF",
      subtitle: "Atelier de Fabrication de Bracelets pour Étudiants",
      description:
        "J'ai organisé un atelier pratique de création de bracelets pour des étudiants comme moi — un moment convivial, créatif et participatif autour du fait main.",
      highlights: ["Communauté Étudiante", "Création Manuelle", "Atelier Créatif"],
      videoMedia: proudVideo,
      videoSrc: proudVideo.localSrc,
      missingVideoNote: "Reel Instagram prêt à être lu",
    },
  },
};
