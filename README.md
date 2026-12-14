# Abir Bani — Personal Portfolio

> **Building systems. Creating stories. Connecting ideas.**  
> Portfolio of **Abir Bani**, Computer Engineering Student specializing in **Cybersecurity & Cloud Engineering** at ESPRIT (Tunisia), blending systems engineering with visual storytelling and creative media.

---

## Overview

Designed as an interactive digital magazine fused with subtle retro desktop UI details, this portfolio presents both sides of my profile—analytical engineering and creative media production—within a cohesive, responsive React application.

## What the Portfolio Contains

### 1. Editorial Hero & Retro OS Experience
- **Asymmetric Editorial Composition**: Built around a warm cream and butter-yellow palette (`#FFF9D9`, `#FFF2A6`, `#FFE56B`) accented with vibrant orange-red (`#F04420`), cyan (`#38CBE8`), and coral/soft pink (`#FFB2C9`, `#F8C7E5`).
- **Custom Illustrated Avatar** (`EngineerAvatar.jsx`): Original SVG portrait with a prop-based `imageSrc` hook for effortless replacement.
- **Interactive Desktop Chrome**:
  - `WELCOME.EXE` opening dialog (dismissible and persisted per session).
  - `STATUS.SYS` live status window (`OPEN TO OPPORTUNITIES`, role, location).
  - `SYSTEM.NOTIFY` navigation and clipboard toast alerts.
  - Collapsible `SYS_STATUS.PAN` floating panel and `CustomCursor` for pointer devices.

### 2. About Me — Beyond the CV (`#about`)
- **`ABOUT_ME.EXE` Tabbed Window**: Switchable `profile.txt`, `systems.log`, and `studio.cfg` views covering academic background, engineering mindset, and creative practice.
- **Education Timeline**: ESPRIT (Cybersecurity & Cloud Engineering), ISTIC Borj Cédria (Bachelor's in Computer Systems Engineering — IoT & Embedded Systems), and Scientific Baccalaureate (Korba).
- **Outside the Terminal & Languages**: Creative interests alongside visual language cards for Arabic (Native), French (Fluent), English (Fluent), and Turkish (Intermediate).

### 3. Engineering World & Featured Projects (`#engineering`, `#projects`)
- **Technical Domains (`SEC-01` – `TLS-07`)**: Interactive domain filter across Cybersecurity & Networking, Systems & Administration, Cloud/Virtualization/Monitoring, Programming Languages, Frameworks & Technologies, Databases, and Tools & Methods.
- **Engineering Experience Timeline**: Internships at **Attijari Bank** (*SuperTounsi* mobile app), **SAGEM** (*TrackFlow*), and **VioreDigital** (*Bati Vite*).
- **Featured Engineering Projects** (with expandable *Discover project* drawers):
  - **01 — RE7LA**: Smart Tourism Management Platform (`Symfony 6.4`, `JavaFX`, `MySQL`, `Doctrine ORM`).
  - **02 — Integrated Network Infrastructure**: Multi-machine GNS3 & VMware architecture with an **interactive clickable topology diagram** (`GNS3`, `VLANs`, `ACLs`, `IPsec VPN`, `MySQL`, `NFS`, `Prometheus`, `Grafana`).
  - **03 — TrackFlow**: Industrial Traceability Web Application (`Python`, `Flask`, `MySQL`).
  - **04 — Bati Vite**: Construction Materials E-commerce Platform (`Vite`, `JavaScript`, `Node.js`, `Express.js`, `SQLite3`).

### 4. Creative Studio (`#creative-studio`)
- **Media Management Experience**: Roles at **GORA** (Online Media Manager) and **LABO des senteurs** (Digital Marketing & Media Management).
- **Interactive Creative Gallery**:
  - Playful `GALLERY_ACCESS.EXE` confirmation prompt.
  - Category filtering across *Video Creation*, *Graphic Design*, *Photography & Visual Experiments*, and *Product & Handmade Design*.
  - Asymmetric mosaic layout supporting images, muted/controlled video previews, and a full lightbox modal (`MediaModal.jsx`), pre-configured with replaceable placeholder slots.

### 5. Community & Beyond the Screen (`#beyond-the-screen`)
- Editorial collage highlighting health awareness and screening campaigns with Korba Hospital, Women's Day handmade accessories stand, ActivISTIC Club jewelry-making workshop, and IEEE ISTIC Student Branch involvement (TSYP11 Congress & Logistics Team).

### 6. Contact (`#contact`)
- Interactive `MESSAGE.EXE` dialog with a working `mailto:` action and one-click email copy, paired with phone, location, LinkedIn, GitHub, and a CV download slot.

---

## Tech Stack

- **Frontend**: React 18 (`react`, `react-dom`)
- **Build Tool**: Vite 5 (`@vitejs/plugin-react`)
- **Icons**: `lucide-react` + custom inline SVG illustrations
- **Styling**: Modular CSS custom properties (`src/styles/tokens.css`, `src/styles/global.css`) with full mobile/tablet/desktop responsiveness and `prefers-reduced-motion` support
- **Typography**: `Fraunces` (editorial display), `DM Sans` (body), `JetBrains Mono` (retro UI & technical metadata)

---

## Project Structure

```text
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── public/                        # Static files (e.g., your CV PDF)
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── assets/
    │   ├── avatar/                # Personal photo or custom illustration
    │   ├── designs/               # Graphic design exports & labels
    │   ├── photography/           # Photography & handmade product shots
    │   ├── projects/              # Project screenshots
    │   └── videos/                # Promotional & product video files
    ├── components/
    │   ├── ContactSection.jsx
    │   ├── CustomCursor.jsx
    │   ├── EngineerAvatar.jsx
    │   ├── ExperienceTimeline.jsx
    │   ├── FloatingStatusPanel.jsx
    │   ├── MediaGallery.jsx
    │   ├── MediaModal.jsx
    │   ├── Navbar.jsx
    │   ├── NetworkTopologyIllustration.jsx
    │   ├── ProjectCard.jsx
    │   ├── ProjectCoverPreview.jsx
    │   ├── RetroWindow.jsx
    │   ├── SectionTitle.jsx
    │   ├── SkillCategory.jsx
    │   ├── SystemToast.jsx
    │   └── WelcomeDialog.jsx
    ├── data/
    │   ├── community.js           # Community & volunteering timeline
    │   ├── experiences.js         # Engineering & media internships
    │   ├── gallery.js             # Creative gallery items & categories
    │   ├── profile.js             # Bio, education, languages, links & CV path
    │   ├── projects.js            # Featured engineering projects
    │   └── skills.js              # Technical domains & tool stacks
    ├── sections/
    │   ├── About.jsx
    │   ├── Community.jsx
    │   ├── Contact.jsx
    │   ├── CreativeStudio.jsx
    │   ├── Engineering.jsx
    │   ├── Hero.jsx
    │   └── Projects.jsx
    └── styles/
        ├── tokens.css             # Color palette, font families & shadows
        └── global.css             # Layout, retro windows & responsive rules
```

---

## Getting Started

### Prerequisites
- **Node.js** 18+ and **npm**

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open the local URL printed in your terminal (typically `http://localhost:5173`).

### Production Build & Preview

```bash
# Build optimized static assets into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Customizing Content & Media

All portfolio content is centralized in `src/data/`:
- **Personal info, GitHub/LinkedIn URLs & CV**: Edit `src/data/profile.js`. To enable the **Download CV** button, place your PDF in `public/` (e.g., `public/Abir_Bani_CV.pdf`) and set `cvUrl: "/Abir_Bani_CV.pdf"`.
- **Avatar**: Place your image in `src/assets/avatar/` and pass `imageSrc` to `<EngineerAvatar />` in `src/sections/Hero.jsx`.
- **Creative Gallery Media**: Drop images/videos into `src/assets/designs/`, `src/assets/photography/`, or `src/assets/videos/`, import them in `src/data/gallery.js`, and set `isPlaceholder: false`.
- **Project Captures**: Add screenshots in `src/assets/projects/` and set `imageSrc` on the target entry in `src/data/projects.js`.

---

## Deployment

This project builds to static files in `dist/` and deploys cleanly to **Vercel**, **Netlify**, or **GitHub Pages**:

- **Build command**: `npm run build`
- **Output directory**: `dist`
