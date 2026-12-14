import React from "react";
import { ArrowDownRight, Sparkles, Download, MapPin, ShieldCheck, Cpu } from "lucide-react";
import { profile } from "../data/profile.js";
import EngineerAvatar from "../components/EngineerAvatar.jsx";
import RetroWindow from "../components/RetroWindow.jsx";

export default function Hero({ onNavigate }) {
  return (
    <section id="home" className="hero-band">
      <div className="container hero-grid">
        <div className="hero-editorial">
          <div className="hero-eyebrow-row">
            <span className="pill-badge pill-orange">
              <Sparkles size={13} aria-hidden="true" />
              TECHNOLOGY × CREATIVITY × CURIOSITY
            </span>
            <span className="mono-badge">ISSUE NO. 01 · TUNISIA</span>
          </div>

          <p className="hero-nameplate">{profile.name.toUpperCase()}</p>

          <h1 className="hero-headline">
            Engineer by <span className="headline-highlight">logic</span>,{" "}
            <span className="headline-italic">creative</span> by nature.
          </h1>

          <p className="hero-intro">{profile.intro}</p>

          <div className="hero-actions">
            <a
              href="#engineering"
              className="btn-editorial btn-primary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("engineering", "Engineering");
              }}
            >
              <span>Explore my work</span>
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>

            <a
              href="#about"
              className="btn-editorial btn-cyan"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("about", "About");
              }}
            >
              <span>Get to know me</span>
            </a>

            {profile.cvUrl && (
              <a href={profile.cvUrl} download className="btn-editorial btn-outline">
                <Download size={16} aria-hidden="true" />
                <span>Download CV</span>
              </a>
            )}
          </div>

          <div className="hero-tagline-strip">
            <span className="tagline-dot" aria-hidden="true" />
            <p>{profile.tagline}</p>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-sticker sticker-top-left" aria-hidden="true">
            <ShieldCheck size={15} />
            <span>Cyber &amp; Cloud</span>
          </div>

          <div className="hero-sticker sticker-top-right" aria-hidden="true">
            <Cpu size={15} />
            <span>IoT Roots</span>
          </div>

          <EngineerAvatar className="hero-avatar-card" />

          <div className="hero-status-float">
            <RetroWindow title="STATUS.SYS" variant="pink" grid collapsible>
              <dl className="status-list">
                <div>
                  <dt>STATUS</dt>
                  <dd className="status-highlight">
                    <span className="status-live-dot" aria-hidden="true" />
                    {profile.statusCard.status}
                  </dd>
                </div>
                <div>
                  <dt>ROLE</dt>
                  <dd>{profile.statusCard.role}</dd>
                </div>
                <div>
                  <dt>LOCATION</dt>
                  <dd className="status-loc">
                    <MapPin size={13} aria-hidden="true" />
                    {profile.statusCard.location}
                  </dd>
                </div>
              </dl>
            </RetroWindow>
          </div>
        </div>
      </div>
    </section>
  );
}
