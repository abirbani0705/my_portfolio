import React, { useState } from "react";
import { Mail, MapPin, Copy, Check } from "lucide-react";
import { siteConfig } from "../data/siteConfig.js";
import SocialIdentityLinks from "../components/SocialIdentityLinks.jsx";
import TiltSurface from "../components/TiltSurface.jsx";

export default function ContactSection({ t }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="flow-section contact-flow-band"
      aria-labelledby="contact-title"
      data-cursor-surface="light"
    >
      <div className="container">
        <TiltSurface className="contact-editorial-card" maxTilt={1.2}>
          <div className="contact-left">
            <span className="section-eyebrow">{t.eyebrow}</span>
            <h2 id="contact-title" className="section-display-title">
              {t.title}
            </h2>
            <p className="contact-invite">{t.subtitle}</p>

            <div className="contact-cta-row">
              <a href={`mailto:${siteConfig.email}`} className="btn-primary-hero">
                <Mail size={17} aria-hidden="true" />
                <span>{t.sendMail}</span>
              </a>

              <button type="button" className="contact-copy-btn" onClick={handleCopy}>
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                <span>{copied ? t.copiedEmail : t.copyEmail}</span>
              </button>
            </div>
          </div>

          <div className="contact-right">
            <div className="contact-detail-block">
              <span className="contact-micro-label">{t.emailLabel}</span>
              <a href={`mailto:${siteConfig.email}`} className="contact-big-email">
                {siteConfig.email}
              </a>
            </div>

            <div className="contact-detail-block">
              <span className="contact-micro-label">{t.locationLabel}</span>
              <p className="contact-loc-line">
                <MapPin size={16} aria-hidden="true" />
                <span>{t.locationValue}</span>
              </p>
            </div>

            <div className="contact-detail-block">
              <SocialIdentityLinks />
            </div>
          </div>
        </TiltSurface>
      </div>
    </section>
  );
}
