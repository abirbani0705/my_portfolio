import React, { useCallback, useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import WelcomeDialog from "./components/WelcomeDialog.jsx";
import SystemToast from "./components/SystemToast.jsx";
import FloatingStatusPanel from "./components/FloatingStatusPanel.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Engineering from "./sections/Engineering.jsx";
import CreativeStudio from "./sections/CreativeStudio.jsx";
import Community from "./sections/Community.jsx";
import Contact from "./sections/Contact.jsx";
import { profile } from "./data/profile.js";

const SECTION_IDS = [
  "home",
  "about",
  "engineering",
  "creative-studio",
  "beyond-the-screen",
  "contact",
];

const WELCOME_STORAGE_KEY = "abir_portfolio_welcome_seen";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [welcomeOpen, setWelcomeOpen] = useState(() => {
    try {
      return !sessionStorage.getItem(WELCOME_STORAGE_KEY);
    } catch {
      return true;
    }
  });
  const [toastMessage, setToastMessage] = useState("");
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage("");
    }, 3400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.3, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const dismissWelcome = useCallback(() => {
    setWelcomeOpen(false);
    try {
      sessionStorage.setItem(WELCOME_STORAGE_KEY, "1");
    } catch {
      // ignore storage restrictions
    }
  }, []);

  const navigateToSection = useCallback(
    (sectionId, label) => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(sectionId);
        if (label) {
          showToast(`NAVIGATED → ${label}`);
        }
      }
    },
    [showToast]
  );

  const handleStartTour = useCallback(() => {
    dismissWelcome();
    navigateToSection("about", "About Me");
  }, [dismissWelcome, navigateToSection]);

  return (
    <div className="app-shell">
      <CustomCursor />
      <a className="skip-link" href="#about">
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onOpenWelcome={() => setWelcomeOpen(true)}
      />

      <main>
        <Hero onNavigate={navigateToSection} />
        <About />
        <Engineering />
        <CreativeStudio onNotify={showToast} />
        <Community />
        <Contact onNotify={showToast} />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="brand-monogram" aria-hidden="true">AB</span>
            <div>
              <strong>{profile.name}</strong>
              <p>{profile.tagline}</p>
            </div>
          </div>

          <div className="footer-right">
            <span className="mono-badge">
              © {new Date().getFullYear()} {profile.name} · TUNISIA
            </span>
            <button
              type="button"
              className="retro-btn retro-btn-small"
              onClick={() => setWelcomeOpen(true)}
            >
              WELCOME.EXE
            </button>
          </div>
        </div>
      </footer>

      <WelcomeDialog
        isOpen={welcomeOpen}
        onClose={dismissWelcome}
        onStartTour={handleStartTour}
      />

      <SystemToast
        message={toastMessage}
        onDismiss={() => setToastMessage("")}
      />

      <FloatingStatusPanel onOpenWelcome={() => setWelcomeOpen(true)} />
    </div>
  );
}
