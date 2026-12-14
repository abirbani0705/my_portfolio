import React, { useState } from "react";
import { GraduationCap, Compass, Languages, Sparkles } from "lucide-react";
import { profile } from "../data/profile.js";
import SectionTitle from "../components/SectionTitle.jsx";
import RetroWindow from "../components/RetroWindow.jsx";

export default function About() {
  const [activeTab, setActiveTab] = useState(profile.about.storyTabs[0].id);
  const currentTab =
    profile.about.storyTabs.find((t) => t.id === activeTab) ||
    profile.about.storyTabs[0];

  return (
    <section id="about" className="section-band about-band">
      <div className="container">
        <SectionTitle
          eyebrow="01 · ABOUT ME — BEYOND THE CV"
          title={profile.about.heading}
          phrase={profile.about.subhead}
          description="I love understanding how things work, and imagining how they could look."
          accent="orange"
        />

        <div className="about-spread">
          {/* Retro interactive About Me.exe window */}
          <div className="about-story-col">
            <RetroWindow title="ABOUT_ME.EXE" variant="pink" grid collapsible>
              <div className="exe-tabs" role="tablist" aria-label="About Abir tabs">
                {profile.about.storyTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`exe-tab ${activeTab === tab.id ? "is-active" : ""}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="exe-tab-panel" role="tabpanel">
                <p className="exe-panel-tag">ENGINEERING MEETS IMAGINATION</p>
                <h3>{currentTab.title}</h3>
                {currentTab.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </RetroWindow>

            <div className="editorial-pullquote">
              <Sparkles size={18} aria-hidden="true" />
              <p>
                &ldquo;{profile.editorialNote}&rdquo; — Analytical enough to trace packets
                and Harden Linux nodes; creative enough to obsess over typography, color,
                and visual stories.
              </p>
            </div>
          </div>

          {/* Education timeline */}
          <div className="about-edu-col">
            <div className="edu-header">
              <GraduationCap size={20} aria-hidden="true" />
              <h3>Education Timeline</h3>
            </div>

            <ol className="edu-timeline">
              {profile.education.map((item) => (
                <li key={item.period + item.degree} className="edu-card">
                  <div className="edu-card-top">
                    <span className="mono-badge">{item.period}</span>
                    <span className="edu-tag">{item.tag}</span>
                  </div>
                  <h4>{item.degree}</h4>
                  <p className="edu-org">{item.institution}</p>
                  {item.note && <p className="edu-note">{item.note}</p>}
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Bottom Magazine Spread: Outside the terminal + Languages */}
        <div className="about-bottom-grid">
          <div className="outside-terminal-card">
            <div className="card-head-inline">
              <Compass size={20} aria-hidden="true" />
              <h3>Outside the terminal</h3>
              <span className="mono-chip">DIFFERENT PERSPECTIVES. ONE CURIOUS MIND.</span>
            </div>

            <div className="outside-grid">
              {profile.about.outsideTerminal.map((item, idx) => (
                <div key={item.label} className="outside-item">
                  <span className="outside-num">0{idx + 1}</span>
                  <div>
                    <strong>{item.label}</strong>
                    <p>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="languages-card">
            <div className="card-head-inline">
              <Languages size={20} aria-hidden="true" />
              <h3>Languages</h3>
            </div>

            <ul className="languages-list">
              {profile.languages.map((lang) => (
                <li key={lang.name} className={`lang-passport accent-${lang.accent}`}>
                  <div className="lang-main">
                    <span className="lang-script">{lang.script}</span>
                    <div>
                      <strong>{lang.name}</strong>
                      <span className="lang-level">{lang.level}</span>
                    </div>
                  </div>
                  <div className="lang-dots" aria-label={`${lang.name}: ${lang.level}`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={`lang-dot ${n <= lang.dots ? "is-filled" : ""}`}
                      />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
