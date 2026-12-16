import React from "react";
import { siteConfig } from "../data/siteConfig.js";

export default function Footer({ t }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-identity">
          <span className="footer-monogram" aria-hidden="true">
            {siteConfig.monogram}
          </span>
          <div>
            <strong className="footer-name">{siteConfig.brandName}</strong>
            <p className="footer-subtitle">{t.subtitle}</p>
          </div>
        </div>

        <nav className="footer-links" aria-label="Footer social and contact links">
          <a
            href={siteConfig.social.linkedin.url}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={siteConfig.social.github.url}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <span aria-hidden="true">·</span>
          <a href={`mailto:${siteConfig.email}`}>Email</a>
        </nav>

        <p className="footer-copy">
          © {new Date().getFullYear()} {siteConfig.brandName}. {t.rights}
        </p>
      </div>
    </footer>
  );
}
