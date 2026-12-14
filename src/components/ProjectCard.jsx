import React, { useState } from "react";
import { ChevronDown, ChevronUp, Compass } from "lucide-react";
import ProjectCoverPreview from "./ProjectCoverPreview.jsx";

export default function ProjectCard({ project, defaultExpanded = false }) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <article className={`project-editorial-card ${expanded ? "is-expanded" : ""}`}>
      <div className="project-card-grid">
        <div className="project-visual-col">
          <ProjectCoverPreview project={project} />
        </div>

        <div className="project-info-col">
          <div className="project-top-meta">
            <span className="project-number">PROJECT {project.number}</span>
            <span className="mono-badge">{project.context}</span>
          </div>

          <h3 className="project-name">{project.name}</h3>
          <p className="project-subtitle">{project.title}</p>
          <p className="project-intro">{project.shortIntro}</p>

          <div className="project-role-row">
            <span className="role-label">ROLE</span>
            <span>{project.role}</span>
          </div>

          <ul className="tech-pill-list">
            {project.technologies.map((tech) => (
              <li key={tech} className="tech-pill">
                {tech}
              </li>
            ))}
          </ul>

          <div className="project-card-actions">
            <button
              type="button"
              className="retro-btn retro-btn-primary"
              aria-expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
            >
              <Compass size={15} aria-hidden="true" />
              <span>{expanded ? "Hide project details" : "Discover project"}</span>
              {expanded ? (
                <ChevronUp size={15} aria-hidden="true" />
              ) : (
                <ChevronDown size={15} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {expanded && (
        <div className="project-expanded-drawer">
          <div className="project-drawer-col">
            <h4>Main Functionalities &amp; Technical Work</h4>
            <ul>
              {project.functionalities.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </div>

          <div className="project-drawer-col">
            <h4>Technical Challenges &amp; Contributions</h4>
            <ul>
              {project.challenges.map((chal) => (
                <li key={chal}>{chal}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </article>
  );
}
