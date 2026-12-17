import { getVideoAsset } from "./videoAssets.js";

const rehlaVideo = getVideoAsset("rehla", "rehla");
const supertounsiVideo = getVideoAsset("suppertounsi");

import gns3_1 from "../../screenshots_vds/gns3/Screenshot 2026-12-16 001718.png";
import gns3_2 from "../../screenshots_vds/gns3/Screenshot 2026-12-16 001744.png";
import gns3_3 from "../../screenshots_vds/gns3/Screenshot 2026-12-16 001755.png";
import gns3_4 from "../../screenshots_vds/gns3/Screenshot 2026-12-16 001806.png";
import gns3_5 from "../../screenshots_vds/gns3/Screenshot 2026-12-16 001817.png";

import bati_1 from "../../screenshots_vds/bati_vite/Screenshot 2026-12-16 001849.png";
import bati_2 from "../../screenshots_vds/bati_vite/Screenshot 2026-12-16 001859.png";
import bati_3 from "../../screenshots_vds/bati_vite/Screenshot 2026-12-16 001908.png";
import bati_4 from "../../screenshots_vds/bati_vite/Screenshot 2026-12-16 001923.png";
import bati_5 from "../../screenshots_vds/bati_vite/Screenshot 2026-12-16 001936.png";
import bati_6 from "../../screenshots_vds/bati_vite/Screenshot 2026-12-16 001947.png";

const GNS3_SCREENSHOTS = [gns3_1, gns3_2, gns3_3, gns3_4, gns3_5];
const BATI_SCREENSHOTS = [bati_1, bati_2, bati_3, bati_4, bati_5, bati_6];

export const workContent = {
  en: {
    eyebrow: "02 · SELECTED WORK",
    title: "WORK",
    subtitle:
      "Academic, personal, and internship engineering projects — from mobile apps and web platforms to monitored network architectures.",
    viewDetailsLabel: "View Details",
    closeLabel: "Close",
    purposeHeading: "Purpose & Main Features",
    contributionHeading: "My Contribution",
    techHeading: "Technologies & Tools",
    resourceButtons: {
      screenshots: "See Screenshots",
      video: "Watch Video",
      sourceCode: "View Source Code",
      liveDemo: "Live Demo",
      unavailable: "Media Unavailable",
    },
    projects: [
      {
        id: "re7la",
        name: "RE7LA",
        context: "Academic · ESPRIT",
        shortDescription:
          "Smart tourism management platform uniting a Symfony web application and a JavaFX desktop application over one shared MySQL database.",
        fullDescription:
          "RE7LA is a dual-interface tourism management ecosystem connecting travelers and administrators across a Symfony 6.4 web platform and a JavaFX desktop application backed by a unified MySQL schema.",
        purposeFeatures: [
          "Accommodation and curated local activities management.",
          "End-to-end reservations and promotional campaign workflows.",
          "AI-assisted tourist package generation based on preferences.",
          "Interactive administrative dashboards and data visualization.",
        ],
        contribution:
          "Designed and implemented full-stack modules across both PHP/Symfony (Doctrine ORM) and JavaFX clients while maintaining consistent data modeling on the shared MySQL database.",
        technologies: ["Java", "JavaFX", "PHP", "Symfony 6.4", "MySQL", "Doctrine ORM"],
        resourceType: "video",
        videoMedia: rehlaVideo,
        videoSrc: rehlaVideo.localSrc,
        screenshots: [],
        repoUrl: "",
      },
      {
        id: "network-infra",
        name: "Integrated Network Infrastructure",
        context: "Academic · Networking & Security",
        shortDescription:
          "Design, simulation, and centralized supervision of a segmented multi-machine network architecture using GNS3 and VMware.",
        fullDescription:
          "An end-to-end enterprise-style lab topology combining GNS3 routing and switching with VMware Ubuntu servers, encrypted VPN connectivity, shared storage, and real-time Prometheus/Grafana monitoring.",
        purposeFeatures: [
          "Router and switch configuration with VLAN segmentation and ACL filtering.",
          "Encrypted IPsec VPN links across network segments.",
          "Remote MySQL database server and centralized NFS file sharing.",
          "Centralized observability pipeline with Prometheus and Grafana.",
        ],
        contribution:
          "Architected the topology in GNS3 and VMware, configured Linux services, user/permission policies, remote database connectivity, and supervision dashboards.",
        technologies: ["GNS3", "VMware", "Ubuntu Linux", "MySQL", "NFS", "Prometheus", "Grafana"],
        resourceType: "screenshots",
        videoSrc: "",
        screenshots: GNS3_SCREENSHOTS,
        repoUrl: "",
      },
      {
        id: "supertounsi",
        name: "SuperTounsi",
        context: "Internship · Attijari Bank",
        shortDescription:
          "Cross-platform Mega App mobile application developed during my mobile development internship at Attijari Bank.",
        fullDescription:
          "SuperTounsi is a mobile Mega App client built with React Native and Expo SDK 54, connected to a Spring Boot REST API and relational MySQL database.",
        purposeFeatures: [
          "Cross-platform mobile interface built with React Native and Expo SDK 54.",
          "RESTful backend communication powered by Spring Boot and MySQL.",
          "Endpoint testing and payload validation using Apidog.",
        ],
        contribution:
          "Developed mobile application screens, integrated backend API requests, and validated REST endpoints with Apidog and phpMyAdmin/XAMPP.",
        technologies: ["React Native", "Expo SDK 54", "Spring Boot", "MySQL", "Apidog"],
        resourceType: "video",
        videoMedia: supertounsiVideo,
        videoSrc: supertounsiVideo.localSrc,
        screenshots: [],
        repoUrl: "",
      },
      {
        id: "trackflow",
        name: "TrackFlow",
        context: "Internship · SAGEM",
        shortDescription:
          "Industrial traceability web application built to track production operations and validate shop-floor requests.",
        fullDescription:
          "Developed during my final-year internship at SAGEM, TrackFlow structures production operation workflows and enforces request validation rules backed by MySQL.",
        purposeFeatures: [
          "Production operation management and stage-by-stage tracking.",
          "Request submission and structured validation workflows.",
          "Relational database integration for operational traceability.",
        ],
        contribution:
          "Designed and developed the Flask application, implemented production operation management and validation modules, and integrated the MySQL database.",
        technologies: ["Python", "Flask", "MySQL", "HTML", "CSS", "JavaScript"],
        resourceType: "source",
        videoSrc: "",
        screenshots: [],
        repoUrl: "https://github.com/abirbani0705/trackflow",
      },
      {
        id: "bati-vite",
        name: "Bati Vite",
        context: "Internship · VioreDigital",
        shortDescription:
          "Construction materials e-commerce web platform featuring catalog browsing, UML modeling, and SQLite3 persistence.",
        fullDescription:
          "Bati Vite is a web application for selling construction materials online, taken from UML modeling and database design through interactive frontend implementation.",
        purposeFeatures: [
          "Construction materials storefront and responsive browsing UI.",
          "UML business workflow and entity modeling.",
          "Lightweight Express.js API backed by SQLite3.",
        ],
        contribution:
          "Built user interfaces with HTML5/CSS3/JavaScript/Vite, created UML diagrams, and designed the SQLite3 database schema.",
        technologies: ["HTML5", "CSS3", "JavaScript", "Vite", "Node.js", "Express.js", "SQLite3"],
        resourceType: "screenshots",
        videoSrc: "",
        screenshots: BATI_SCREENSHOTS,
        repoUrl: "",
      },
      {
        id: "credit-risk",
        name: "Credit Risk Scoring",
        context: "Machine Learning · Deployed App",
        shortDescription:
          "Credit risk scoring classification pipeline built with CRISP-DM on the German Credit dataset and deployed as a public Streamlit web app.",
        fullDescription:
          "Scoring du risque de crédit : modèle de classification et application web Streamlit. Built an end-to-end Machine Learning pipeline using the CRISP-DM methodology on the German Credit dataset (1,000 clients, 70/30 class imbalance) to predict credit default risk and deployed it publicly on Streamlit.",
        purposeFeatures: [
          "Full CRISP-DM pipeline with leak-free data cleaning, feature engineering, and preprocessing.",
          "Compared Logistic Regression, Random Forest, and Support Vector Machine (SVM) via 5-fold cross-validation.",
          "Selected SVM using a business-cost-oriented evaluation criterion, achieving a 0.785 ROC-AUC score.",
          "Reached 78% recall for bad payers (detecting 47 out of 60 bad payers in a 200-client test set) and deployed on Streamlit.",
        ],
        contribution:
          "Engineered the complete Machine Learning pipeline from preprocessing and model benchmarking to business-cost optimization and public Streamlit Cloud deployment.",
        technologies: [
          "Python",
          "Scikit-learn",
          "Pandas",
          "Machine Learning",
          "Streamlit",
          "Git",
          "GitHub",
          "CRISP-DM",
        ],
        mlMetrics: [
          { label: "Dataset", value: "1,000 clients (70/30)" },
          { label: "Selected Model", value: "SVM (5-Fold CV)" },
          { label: "ROC-AUC", value: "0.785" },
          { label: "Bad-Payer Recall", value: "78% (47/60 test)" },
        ],
        resourceType: "source",
        videoSrc: "",
        screenshots: [],
        liveDemoUrl: "https://credit-risk-app-abirbani.streamlit.app/",
        repoUrl: "https://github.com/abirbani0705/credit-risk-app",
      },
    ],
  },
  fr: {
    eyebrow: "02 · PROJETS SÉLECTIONNÉS",
    title: "PROJETS",
    subtitle:
      "Projets académiques, personnels et de stages — des applications mobiles et web aux architectures réseau supervisées.",
    viewDetailsLabel: "Voir les détails",
    closeLabel: "Fermer",
    purposeHeading: "Objectif & Fonctionnalités",
    contributionHeading: "Ma Contribution",
    techHeading: "Technologies & Outils",
    resourceButtons: {
      screenshots: "Voir les captures",
      video: "Voir la vidéo",
      sourceCode: "Voir le code source",
      liveDemo: "Démo Live",
      unavailable: "Média indisponible",
    },
    projects: [
      {
        id: "re7la",
        name: "RE7LA",
        context: "Académique · ESPRIT",
        shortDescription:
          "Plateforme touristique intelligente combinant une application web Symfony et une application desktop JavaFX sur une base MySQL partagée.",
        fullDescription:
          "RE7LA réunit une plateforme web Symfony 6.4 et un client desktop JavaFX autour d'une base de données MySQL commune pour gérer l'écosystème touristique.",
        purposeFeatures: [
          "Gestion des hébergements et des activités locales.",
          "Parcours complet de réservations et gestion des promotions.",
          "Génération de packs touristiques assistée par IA.",
          "Tableaux de bord interactifs et visualisation de données.",
        ],
        contribution:
          "Développement des modules web PHP/Symfony (Doctrine ORM) et desktop JavaFX connectés à la base de données MySQL partagée.",
        technologies: ["Java", "JavaFX", "PHP", "Symfony 6.4", "MySQL", "Doctrine ORM"],
        resourceType: "video",
        videoMedia: rehlaVideo,
        videoSrc: rehlaVideo.localSrc,
        screenshots: [],
        repoUrl: "",
      },
      {
        id: "network-infra",
        name: "Integrated Network Infrastructure",
        context: "Académique · Réseaux & Sécurité",
        shortDescription:
          "Conception, simulation et supervision centralisée d'une infrastructure réseau multi-machines sous GNS3 et VMware.",
        fullDescription:
          "Architecture réseau simulée reliant routeurs et commutateurs GNS3 à des serveurs Ubuntu VMware avec VPN IPsec, partage NFS, MySQL distant et supervision Prometheus/Grafana.",
        purposeFeatures: [
          "Configuration de routeurs, switchs, VLANs et règles ACL.",
          "Tunnel VPN IPsec sécurisé entre segments.",
          "Serveur MySQL distant et partage de fichiers NFS.",
          "Supervision centralisée avec Prometheus et Grafana.",
        ],
        contribution:
          "Conception complète de la topologie sous GNS3 et VMware, configuration des services Linux, gestion des utilisateurs/permissions et tableaux de bord de monitoring.",
        technologies: ["GNS3", "VMware", "Ubuntu Linux", "MySQL", "NFS", "Prometheus", "Grafana"],
        resourceType: "screenshots",
        videoSrc: "",
        screenshots: GNS3_SCREENSHOTS,
        repoUrl: "",
      },
      {
        id: "supertounsi",
        name: "SuperTounsi",
        context: "Stage · Attijari Bank",
        shortDescription:
          "Application mobile Mega App développée lors de mon stage en développement mobile chez Attijari Bank.",
        fullDescription:
          "Application mobile multiplateforme réalisée avec React Native et Expo SDK 54, connectée à une API REST Spring Boot et une base de données MySQL.",
        purposeFeatures: [
          "Interface mobile React Native sous Expo SDK 54.",
          "Communication API REST avec Spring Boot et MySQL.",
          "Tests et validation des endpoints avec Apidog.",
        ],
        contribution:
          "Développement des écrans mobiles, intégration des appels API REST et validation fonctionnelle sous Apidog et phpMyAdmin/XAMPP.",
        technologies: ["React Native", "Expo SDK 54", "Spring Boot", "MySQL", "Apidog"],
        resourceType: "video",
        videoMedia: supertounsiVideo,
        videoSrc: supertounsiVideo.localSrc,
        screenshots: [],
        repoUrl: "",
      },
      {
        id: "trackflow",
        name: "TrackFlow",
        context: "Stage · SAGEM",
        shortDescription:
          "Application web de traçabilité industrielle conçue pour suivre les opérations de production et valider les demandes.",
        fullDescription:
          "Développée durant mon stage de fin d'études chez SAGEM, TrackFlow structure le suivi des opérations de production et la validation des demandes avec Flask et MySQL.",
        purposeFeatures: [
          "Gestion des opérations de production industrielle.",
          "Workflows structurés de validation des demandes.",
          "Intégration relationnelle MySQL pour la traçabilité.",
        ],
        contribution:
          "Conception et développement de l'application Flask, implémentation des modules de production et validation, et intégration de la base MySQL.",
        technologies: ["Python", "Flask", "MySQL", "HTML", "CSS", "JavaScript"],
        resourceType: "source",
        videoSrc: "",
        screenshots: [],
        repoUrl: "https://github.com/abirbani0705/trackflow",
      },
      {
        id: "bati-vite",
        name: "Bati Vite",
        context: "Stage · VioreDigital",
        shortDescription:
          "Plateforme web e-commerce de matériaux de construction incluant interfaces, modélisation UML et base SQLite3.",
        fullDescription:
          "Plateforme de vente en ligne de matériaux de construction couvrant la modélisation UML, la conception de base de données et le développement d'interfaces sous Vite.",
        purposeFeatures: [
          "Catalogue de matériaux de construction et interface utilisateur responsive.",
          "Modélisation UML des cas d'utilisation et entités.",
          "Backend Node.js / Express.js connecté à SQLite3.",
        ],
        contribution:
          "Réalisation des interfaces utilisateurs, modélisation UML et conception du schéma de base de données SQLite3.",
        technologies: ["HTML5", "CSS3", "JavaScript", "Vite", "Node.js", "Express.js", "SQLite3"],
        resourceType: "screenshots",
        videoSrc: "",
        screenshots: BATI_SCREENSHOTS,
        repoUrl: "",
      },
      {
        id: "credit-risk",
        name: "Credit Risk Scoring — Classification Machine Learning & Application Web Streamlit",
        context: "Machine Learning · App Déployée",
        shortDescription:
          "Scoring du risque de crédit selon la méthodologie CRISP-DM sur le jeu German Credit, déployé en application web publique Streamlit.",
        fullDescription:
          "Scoring du risque de crédit : modèle de classification et application web Streamlit. Conception d'un pipeline Machine Learning complet selon CRISP-DM sur le dataset German Credit (1 000 clients, classes déséquilibrées 70/30) et déploiement public sous Streamlit.",
        purposeFeatures: [
          "Pipeline CRISP-DM complet avec nettoyage, feature engineering et prétraitement sans fuite de données.",
          "Comparaison de Régression Logistique, Random Forest et Support Vector Machine (SVM) par validation croisée à 5 plis.",
          "Sélection du modèle SVM selon un critère de coût métier avec un score ROC-AUC de 0,785.",
          "Rappel de 78 % sur les mauvais payeurs (47 détectés sur 60 dans un test de 200 clients) et déploiement public Streamlit.",
        ],
        contribution:
          "Réalisation complète du pipeline Machine Learning, de la préparation des données à l'évaluation orientée coût métier et au déploiement public sur Streamlit.",
        technologies: [
          "Python",
          "Scikit-learn",
          "Pandas",
          "Machine Learning",
          "Streamlit",
          "Git",
          "GitHub",
          "CRISP-DM",
        ],
        mlMetrics: [
          { label: "Jeu de données", value: "1 000 clients (70/30)" },
          { label: "Modèle retenu", value: "SVM (CV 5-fold)" },
          { label: "Score ROC-AUC", value: "0.785" },
          { label: "Rappel défauts", value: "78% (47/60 test)" },
        ],
        resourceType: "source",
        videoSrc: "",
        screenshots: [],
        liveDemoUrl: "https://credit-risk-app-abirbani.streamlit.app/",
        repoUrl: "https://github.com/abirbani0705/credit-risk-app",
      },
    ],
  },
};
