import React, { useState } from "react";
import { Sun, Moon, Download, Menu, X } from "lucide-react";
import { siteConfig } from "../data/siteConfig.js";

const NAV_LINKS = [
  { id: "home", key: "home" },
  { id: "about", key: "about" },
  { id: "work", key: "work" },
  { id: "experience", key: "experience" },
  { id: "skills", key: "skills" },
  { id: "education", key: "education" },
  { id: "creative-studio", key: "creative" },
  { id: "contact", key: "contact" },
];

export default function Navbar({
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
  lang,
  onChangeLang,
  onDownloadCv,
  checkingCv,
  t,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setDrawerOpen(false);
    onNavigate(id);
  };

  return (
    <header className="site-navbar-wrap">
      <div className="site-navbar">
        {/* LEFT: Brand Monogram + Name */}
        <a
          href="#home"
          className="nav-brand"
          onClick={(e) => handleLinkClick(e, "home")}
          aria-label="Abir Bani — Home"
        >
          <span className="nav-monogram" aria-hidden="true">
            {siteConfig.monogram}
          </span>
          <span className="nav-brand-name">{siteConfig.brandName}</span>
        </a>

        {/* CENTER: Navigation Links */}
        <nav className="nav-center-links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-item-link ${activeSection === item.id ? "is-active" : ""}`}
              aria-current={activeSection === item.id ? "page" : undefined}
              onClick={(e) => handleLinkClick(e, item.id)}
            >
              {t[item.key]}
            </a>
          ))}
        </nav>

        {/* RIGHT: Integrated Theme, Language & Download CV Controls */}
        <div className="nav-right-controls">
          <button
            type="button"
            className="nav-ctrl-pill"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? t.themeToLight : t.themeToDark}
          >
            {theme === "dark" ? (
              <Sun size={14} aria-hidden="true" />
            ) : (
              <Moon size={14} aria-hidden="true" />
            )}
            <span>{theme === "dark" ? t.themeToLight : t.themeToDark}</span>
          </button>

          <div className="nav-lang-pill" role="group" aria-label="Language switcher">
            <button
              type="button"
              className={`nav-lang-opt ${lang === "en" ? "is-active" : ""}`}
              aria-pressed={lang === "en"}
              onClick={() => onChangeLang("en")}
            >
              EN
            </button>
            <button
              type="button"
              className={`nav-lang-opt ${lang === "fr" ? "is-active" : ""}`}
              aria-pressed={lang === "fr"}
              onClick={() => onChangeLang("fr")}
            >
              FR
            </button>
          </div>

          <button
            type="button"
            className="nav-cv-btn"
            onClick={onDownloadCv}
            disabled={checkingCv}
          >
            <Download size={14} aria-hidden="true" />
            <span>{checkingCv ? t.checkingCv : t.downloadCv}</span>
          </button>

          <button
            type="button"
            className="nav-mobile-toggle"
            onClick={() => setDrawerOpen((o) => !o)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
          >
            {drawerOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {drawerOpen && (
        <div className="nav-mobile-drawer">
          <nav className="mobile-links-list" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-link ${activeSection === item.id ? "is-active" : ""}`}
                onClick={(e) => handleLinkClick(e, item.id)}
              >
                {t[item.key]}
              </a>
            ))}
          </nav>

          <div className="mobile-drawer-controls">
            <button type="button" className="nav-ctrl-pill" onClick={onToggleTheme}>
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
              <span>{theme === "dark" ? t.themeToLight : t.themeToDark}</span>
            </button>

            <div className="nav-lang-pill">
              <button
                type="button"
                className={`nav-lang-opt ${lang === "en" ? "is-active" : ""}`}
                onClick={() => onChangeLang("en")}
              >
                EN
              </button>
              <button
                type="button"
                className={`nav-lang-opt ${lang === "fr" ? "is-active" : ""}`}
                onClick={() => onChangeLang("fr")}
              >
                FR
              </button>
            </div>

            <button
              type="button"
              className="nav-cv-btn"
              onClick={() => {
                setDrawerOpen(false);
                onDownloadCv();
              }}
              disabled={checkingCv}
            >
              <Download size={14} aria-hidden="true" />
              <span>{checkingCv ? t.checkingCv : t.downloadCv}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
