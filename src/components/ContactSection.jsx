import React from "react";
import { Mail, Phone, MapPin, Download, Copy, Send, ExternalLink } from "lucide-react";
import { profile } from "../data/profile.js";
import RetroWindow from "./RetroWindow.jsx";

function LinkedInIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function ContactSection({ onNotify }) {
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      if (onNotify) onNotify(`CLIPBOARD — Copied ${profile.email}`);
    } catch {
      if (onNotify) onNotify(`EMAIL — Reach Abir at ${profile.email}`);
    }
  };

  const handleMissingCv = () => {
    if (onNotify) {
      onNotify("CV_SLOT — Add your PDF to public/ and set cvUrl in src/data/profile.js.");
    }
  };

  return (
    <div className="contact-layout">
      <div className="contact-retro-col">
        <RetroWindow title="MESSAGE.EXE" variant="pink" grid>
          <div className="message-exe-body">
            <span className="mono-badge">DIRECT_DISPATCH · TUNISIA</span>
            <h3>Interesting things start with a conversation.</h3>
            <p>
              Want to collaborate, exchange ideas, or discuss an engineering internship,
              cloud/cybersecurity project, or creative media mission?
            </p>
            <div className="message-exe-actions">
              <a
                href={`mailto:${profile.email}?subject=Hello%20Abir%20%E2%80%94%20Let%27s%20Connect`}
                className="retro-btn retro-btn-primary"
              >
                <Send size={15} aria-hidden="true" />
                <span>Say hello!</span>
              </a>
              <button
                type="button"
                className="retro-btn retro-btn-secondary"
                onClick={handleCopyEmail}
              >
                <Copy size={15} aria-hidden="true" />
                <span>Copy email</span>
              </button>
            </div>
          </div>
        </RetroWindow>
      </div>

      <div className="contact-info-col">
        <div className="contact-cards-grid">
          <a href={`mailto:${profile.email}`} className="contact-tile">
            <Mail size={19} aria-hidden="true" />
            <div>
              <span className="contact-tile-label">EMAIL</span>
              <strong>{profile.email}</strong>
            </div>
          </a>

          <a href={profile.phoneHref} className="contact-tile">
            <Phone size={19} aria-hidden="true" />
            <div>
              <span className="contact-tile-label">PHONE</span>
              <strong>{profile.phone}</strong>
            </div>
          </a>

          <div className="contact-tile is-static">
            <MapPin size={19} aria-hidden="true" />
            <div>
              <span className="contact-tile-label">LOCATION</span>
              <strong>{profile.location}</strong>
            </div>
          </div>
        </div>

        <div className="contact-links-row">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn-editorial btn-cyan"
          >
            <LinkedInIcon />
            <span>LinkedIn</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="btn-editorial btn-outline"
            title="GitHub profile (configurable in src/data/profile.js)"
          >
            <GitHubIcon />
            <span>GitHub</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>

          {profile.cvUrl ? (
            <a href={profile.cvUrl} download className="btn-editorial btn-primary">
              <Download size={17} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn-editorial btn-outline"
              onClick={handleMissingCv}
              title="Place your CV PDF in public/ and set cvUrl in src/data/profile.js"
            >
              <Download size={17} aria-hidden="true" />
              <span>CV Slot Ready</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
