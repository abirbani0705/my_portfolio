import React from "react";
import { GraduationCap } from "lucide-react";
import TiltSurface from "../components/TiltSurface.jsx";

export default function EducationSection({ t }) {
  return (
    <section
      id="education"
      className="flow-section education-flow-band"
      aria-labelledby="education-title"
      data-cursor-surface="light"
    >
      <div className="container">
        <div className="section-head-split">
          <div>
            <span className="section-eyebrow">{t.eyebrow}</span>
            <h2 id="education-title" className="section-display-title">
              {t.title}
            </h2>
          </div>
          <p className="section-lead-sub">{t.subtitle}</p>
        </div>

        {/* 3-Column Connected Horizontal Pipeline (transforms vertical on mobile) */}
        <ol className="edu-pipeline-grid">
          {t.items.map((stage) => (
            <li key={stage.id} className="edu-pipeline-stage">
              <div className="edu-pipeline-connector" aria-hidden="true">
                <span className="edu-pipeline-node">{stage.step}</span>
                <span className="edu-pipeline-line" />
              </div>

              <TiltSurface className="edu-stage-card" maxTilt={1.5}>
                <div className="edu-stage-top">
                  <span className="edu-stage-period">{stage.period}</span>
                  <GraduationCap size={17} aria-hidden="true" />
                </div>
                <h3>{stage.institution}</h3>
                <p className="edu-stage-degree">{stage.degree}</p>
                <p className="edu-stage-spec">{stage.specialization}</p>
              </TiltSurface>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
