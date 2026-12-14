import React from "react";
import NetworkTopologyIllustration from "./NetworkTopologyIllustration.jsx";

/**
 * Conceptual architectural previews for engineering projects.
 * Clearly labeled as diagrams/wireframes—never claiming to be real product screenshots.
 */
export default function ProjectCoverPreview({ project }) {
  if (project.imageSrc) {
    return (
      <figure className="project-cover-figure">
        <img
          src={project.imageSrc}
          alt={`${project.name} project preview`}
          className="project-cover-img"
          loading="lazy"
        />
        {project.coverCaption && <figcaption>{project.coverCaption}</figcaption>}
      </figure>
    );
  }

  if (project.coverType === "topology") {
    return (
      <figure className="project-cover-figure">
        <NetworkTopologyIllustration />
        <figcaption>{project.coverCaption}</figcaption>
      </figure>
    );
  }

  if (project.coverType === "re7la") {
    return (
      <figure className="project-cover-figure">
        <div className="conceptual-preview conceptual-re7la" aria-label="RE7LA conceptual architecture">
          <div className="preview-window">
            <div className="preview-titlebar">
              <span>RE7LA_ARCHITECTURE.SYS</span>
              <span>CONCEPTUAL DIAGRAM</span>
            </div>
            <div className="preview-split">
              <div className="preview-pane">
                <span className="mono-chip">WEB · SYMFONY 6.4</span>
                <p>Accommodations, Reservations, Promotions &amp; AI Travel Pack Builder</p>
              </div>
              <div className="preview-pane">
                <span className="mono-chip">DESKTOP · JAVAFX</span>
                <p>Admin Operations, Analytics Dashboards &amp; Activity Management</p>
              </div>
            </div>
            <div className="preview-db-bridge">
              <span>SHARED PERSISTENCE → MYSQL + DOCTRINE ORM</span>
            </div>
          </div>
        </div>
        <figcaption>{project.coverCaption}</figcaption>
      </figure>
    );
  }

  if (project.coverType === "trackflow") {
    return (
      <figure className="project-cover-figure">
        <div className="conceptual-preview conceptual-trackflow" aria-label="TrackFlow workflow preview">
          <div className="preview-window">
            <div className="preview-titlebar">
              <span>TRACKFLOW_PIPELINE.PY</span>
              <span>CONCEPTUAL WORKFLOW</span>
            </div>
            <div className="preview-flow">
              <div className="flow-step">01 · Production Entry</div>
              <span aria-hidden="true">→</span>
              <div className="flow-step">02 · Flask Validation</div>
              <span aria-hidden="true">→</span>
              <div className="flow-step">03 · MySQL Trace Log</div>
            </div>
            <p className="preview-note">
              Traceable shop-floor request state transitions engineered at SAGEM.
            </p>
          </div>
        </div>
        <figcaption>{project.coverCaption}</figcaption>
      </figure>
    );
  }

  return (
    <figure className="project-cover-figure">
      <div className="conceptual-preview conceptual-bativite" aria-label="Bati Vite conceptual preview">
        <div className="preview-window">
          <div className="preview-titlebar">
            <span>BATI_VITE_UML.MOD</span>
            <span>CONCEPTUAL SCHEMA</span>
          </div>
          <div className="preview-split">
            <div className="preview-pane">
              <span className="mono-chip">VITE + JS UI</span>
              <p>Construction Material Catalog &amp; Order Views</p>
            </div>
            <div className="preview-pane">
              <span className="mono-chip">EXPRESS + SQLITE3</span>
              <p>UML Entity Schema &amp; Product Inventory Routes</p>
            </div>
          </div>
        </div>
      </div>
      <figcaption>{project.coverCaption}</figcaption>
    </figure>
  );
}
