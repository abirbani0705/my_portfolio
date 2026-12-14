import React, { useState } from "react";
import { Terminal } from "lucide-react";
import { technicalDomains } from "../data/skills.js";
import { engineeringExperiences } from "../data/experiences.js";
import SectionTitle from "../components/SectionTitle.jsx";
import SkillCategory from "../components/SkillCategory.jsx";
import ExperienceTimeline from "../components/ExperienceTimeline.jsx";
import Projects from "./Projects.jsx";

export default function Engineering() {
  const [selectedDomain, setSelectedDomain] = useState("all");

  const visibleDomains =
    selectedDomain === "all"
      ? technicalDomains
      : technicalDomains.filter((d) => d.id === selectedDomain);

  return (
    <section id="engineering" className="section-band engineering-band">
      <div className="container">
        <SectionTitle
          eyebrow="02 · MY ENGINEERING WORLD"
          title="Where ideas become systems."
          phrase="Behind the scenes: My engineering world."
          description="Networks, Linux services, cloud monitoring, and full-stack engineering — built with structure, security, and observability."
          accent="cyan"
        />

        {/* Terminal status strip */}
        <div className="terminal-strip" role="region" aria-label="Engineering environment summary">
          <div className="terminal-strip-left">
            <Terminal size={16} aria-hidden="true" />
            <code>abir@esprit:~/systems$ inspect --domains=7 --internships=3 --projects=4</code>
          </div>
          <span className="mono-chip">CYBERSECURITY · CLOUD · SYSTEMS · DEV</span>
        </div>

        {/* A. Technical Domains */}
        <div className="subsection-block">
          <div className="subsection-header-row">
            <div>
              <span className="mono-badge">A · TECHNICAL DOMAINS</span>
              <h3 className="subsection-title">Tools, stacks &amp; infrastructure I work with</h3>
            </div>

            <div className="domain-filters" role="group" aria-label="Filter technical domains">
              <button
                type="button"
                className={`filter-pill ${selectedDomain === "all" ? "is-active" : ""}`}
                onClick={() => setSelectedDomain("all")}
              >
                All Domains ({technicalDomains.length})
              </button>
              {technicalDomains.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  className={`filter-pill ${selectedDomain === d.id ? "is-active" : ""}`}
                  onClick={() => setSelectedDomain(d.id)}
                >
                  {d.code}
                </button>
              ))}
            </div>
          </div>

          <div className="skills-masonry-grid">
            {visibleDomains.map((domain) => (
              <SkillCategory key={domain.id} domain={domain} />
            ))}
          </div>
        </div>

        {/* B. Engineering Experience */}
        <div className="subsection-block">
          <div className="subsection-header-row">
            <div>
              <span className="mono-badge">B · ENGINEERING EXPERIENCE</span>
              <h3 className="subsection-title">Internships &amp; production environments</h3>
            </div>
          </div>

          <ExperienceTimeline items={engineeringExperiences} />
        </div>

        {/* C. Featured Engineering Projects */}
        <Projects />
      </div>
    </section>
  );
}
