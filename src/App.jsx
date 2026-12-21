import React, { useCallback, useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import Footer from "./components/Footer.jsx";
import HeroSection from "./sections/HeroSection.jsx";
import AboutSection from "./sections/AboutSection.jsx";
import WorkSection from "./sections/WorkSection.jsx";
import ExperienceSection from "./sections/ExperienceSection.jsx";
import SkillsSection from "./sections/SkillsSection.jsx";
import EducationSection from "./sections/EducationSection.jsx";
import CreativeStudioSection from "./sections/CreativeStudioSection.jsx";
import ContactSection from "./sections/ContactSection.jsx";
import { siteConfig } from "./data/siteConfig.js";
import { translations } from "./data/translations.js";
import { animatedDomains } from "./data/domains.js";
import { workContent } from "./data/workProjects.js";
import { skillsContent } from "./data/skillsData.js";
import { experienceContent, educationContent } from "./data/experience.js";
import { creativeStudioContent } from "./data/creativeGallery.js";

const THEME_STORAGE_KEY = "abir_portfolio_theme";
const LANG_STORAGE_KEY = "abir_portfolio_lang";

const OBSERVED_SECTIONS = [
  "home",
  "about",
  "work",
  "experience",
  "skills",
  "education",
  "creative-studio",
  "contact",
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      // ignore storage errors
    }
    return "dark";
  });

  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "en" || saved === "fr") return saved;
    } catch {
      // ignore storage errors
    }
    return "en";
  });

  const [activeSection, setActiveSection] = useState("home");
  const [checkingCv, setCheckingCv] = useState(false);
  const [cvFeedback, setCvFeedback] = useState("");
  const feedbackTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#431623" : "#FFD7E7");
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const nodes = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    if (nodes.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -56% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    nodes.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  const t = translations[lang] || translations.en;
  const domains = animatedDomains[lang] || animatedDomains.en;
  const work = workContent[lang] || workContent.en;
  const exp = experienceContent[lang] || experienceContent.en;
  const skills = skillsContent[lang] || skillsContent.en;
  const edu = educationContent[lang] || educationContent.en;
  const creative = creativeStudioContent[lang] || creativeStudioContent.en;

  const showCvFeedback = useCallback((msg) => {
    setCvFeedback(msg);
    if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = window.setTimeout(() => setCvFeedback(""), 4500);
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(sectionId);
    }
  }, []);

  // Language-Aware CV Download (EN -> CV_Abir_Bani_EN.pdf, FR -> Abir_Bani_CV_FR.pdf)
  const handleDownloadCv = useCallback(async () => {
    const cvAsset = siteConfig.cvFiles[lang] || siteConfig.cvFiles.en;
    setCheckingCv(true);
    try {
      const res = await fetch(cvAsset.path, { method: "HEAD" });
      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.toLowerCase().includes("pdf")) {
        const link = document.createElement("a");
        link.href = cvAsset.path;
        link.download = cvAsset.fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showCvFeedback(t.hero.cvDownloadNote);
      } else {
        showCvFeedback(t.hero.cvMissingNote);
      }
    } catch {
      showCvFeedback(t.hero.cvMissingNote);
    } finally {
      setCheckingCv(false);
    }
  }, [lang, showCvFeedback, t.hero.cvDownloadNote, t.hero.cvMissingNote]);

  return (
    <div className="portfolio-app">
      <CustomCursor />

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
        lang={lang}
        onChangeLang={setLang}
        onDownloadCv={handleDownloadCv}
        checkingCv={checkingCv}
        t={t.nav}
      />

      <main>
        <HeroSection
          t={t.hero}
          domains={domains}
          onExploreWork={() => handleNavigate("work")}
          cvFeedback={cvFeedback}
          theme={theme}
        />

        <AboutSection t={t.about} />

        <WorkSection t={work} />

        <ExperienceSection t={exp} />

        <SkillsSection t={skills} />

        <EducationSection t={edu} />

        <CreativeStudioSection t={creative} lang={lang} />

        <ContactSection t={t.contact} />
      </main>

      <Footer t={t.footer} />
    </div>
  );
}
