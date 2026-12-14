import React from "react";
import { featuredProjects } from "../data/projects.js";
import ProjectCard from "../components/ProjectCard.jsx";

export default function Projects() {
  return (
    <div id="projects" className="subsection-block">
      <div className="subsection-header-row">
        <div>
          <span className="mono-badge">C · FEATURED ENGINEERING PROJECTS</span>
          <h3 className="subsection-title">Systems I designed, simulated, and shipped</h3>
        </div>
        <p className="subsection-note">
          Click <strong>Discover project</strong> on any project to inspect functionalities and engineering challenges.
        </p>
      </div>

      <div className="projects-stack">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            defaultExpanded={index === 1}
          />
        ))}
      </div>
    </div>
  );
}
