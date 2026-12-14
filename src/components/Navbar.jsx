import React, { useState } from "react";
import { Menu, X, Terminal } from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "engineering", label: "Engineering" },
  { id: "creative-studio", label: "Creative Studio" },
  { id: "beyond-the-screen", label: "Beyond the Screen" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ activeSection, onNavigate, onOpenWelcome }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (e, item) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(item.id, item.label);
  };

  return (
    <header className="site-nav-wrap">
      <div className="site-nav">
        <a
          href="#home"
          className="nav-brand"
          onClick={(e) => handleLinkClick(e, NAV_ITEMS[0])}
          aria-label="Abir Bani — Back to Home"
        >
          <span className="brand-monogram" aria-hidden="true">AB</span>
          <span className="brand-text">
            <strong>Abir Bani</strong>
            <small>ENGINEER × CREATIVE</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? "is-active" : ""}`}
              aria-current={activeSection === item.id ? "page" : undefined}
              onClick={(e) => handleLinkClick(e, item)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-welcome-btn"
            onClick={onOpenWelcome}
            title="Open WELCOME.EXE dialog"
          >
            <Terminal size={14} aria-hidden="true" />
            <span>WELCOME.EXE</span>
          </button>

          <button
            type="button"
            className="nav-burger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mobile-drawer" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`mobile-nav-link ${activeSection === item.id ? "is-active" : ""}`}
              onClick={(e) => handleLinkClick(e, item)}
            >
              <span>{item.label}</span>
              <span className="mono-badge" aria-hidden="true">↗</span>
            </a>
          ))}
          <button
            type="button"
            className="retro-btn retro-btn-secondary mobile-welcome-trigger"
            onClick={() => {
              setMenuOpen(false);
              onOpenWelcome();
            }}
          >
            Open WELCOME.EXE
          </button>
        </nav>
      )}
    </header>
  );
}
