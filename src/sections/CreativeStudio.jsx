import React from "react";
import { Sparkles, Camera, PenTool, Film, Gem, Clapperboard } from "lucide-react";
import { mediaExperiences } from "../data/experiences.js";
import { creativeInterests } from "../data/gallery.js";
import SectionTitle from "../components/SectionTitle.jsx";
import MediaGallery from "../components/MediaGallery.jsx";

const INTEREST_ICONS = [Camera, PenTool, Film, Gem, Clapperboard];

export default function CreativeStudio({ onNotify }) {
  return (
    <section id="creative-studio" className="section-band creative-band">
      <div className="container">
        {/* Transition strip from Engineering to Creative Studio */}
        <div className="transition-ribbon">
          <Sparkles size={16} aria-hidden="true" />
          <span>Different tools. Same curiosity.</span>
          <span className="mono-badge">ENGINEERING × MEDIA STUDIO</span>
        </div>

        <SectionTitle
          eyebrow="03 · MY CREATIVE WORLD — MEDIA & CONTENT CREATION"
          title="Pixels, stories & imagination."
          phrase="The creative side of my brain."
          description="Graphic design, video editing, brand labels, photography, and handmade craft — treated with the same curiosity and care as engineering."
          accent="orange"
        />

        {/* A. Media Management Experience */}
        <div className="subsection-block">
          <div className="subsection-header-row">
            <div>
              <span className="mono-badge">A · MEDIA MANAGEMENT EXPERIENCE</span>
              <h3 className="subsection-title">Digital platforms, campaigns &amp; brand visuals</h3>
            </div>
          </div>

          <div className="media-exp-grid">
            {mediaExperiences.map((exp, idx) => (
              <article
                key={exp.id}
                className={`media-exp-card accent-${exp.accent} ${idx === 0 ? "is-featured" : ""}`}
              >
                <div className="media-exp-top">
                  <span className="mono-badge">{exp.period}</span>
                  <span className="media-exp-badge">{exp.badge}</span>
                </div>
                <h4>{exp.company}</h4>
                <p className="media-exp-role">{exp.role}</p>
                <ul className="media-exp-list">
                  {exp.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        {/* B. Creative Showcase / Gallery */}
        <MediaGallery onNotify={onNotify} />

        {/* C. Creative Personality */}
        <div className="subsection-block creative-personality-block">
          <div className="subsection-header-row">
            <div>
              <span className="mono-badge">C · CREATIVE PERSONALITY</span>
              <h3 className="subsection-title">What keeps my eye sharp</h3>
            </div>
          </div>

          <div className="creative-interests-grid">
            {creativeInterests.map((interest, idx) => {
              const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
              return (
                <article key={interest.title} className="interest-card">
                  <div className="interest-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h4>{interest.title}</h4>
                  <p>{interest.note}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
