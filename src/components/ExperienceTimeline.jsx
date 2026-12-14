import React from "react";
import { Briefcase, MapPin } from "lucide-react";

export default function ExperienceTimeline({ items }) {
  return (
    <ol className="exp-timeline">
      {items.map((exp) => (
        <li key={exp.id} className={`exp-card accent-${exp.accent}`}>
          <div className="exp-meta-col">
            <span className="mono-badge">{exp.period}</span>
            <p className="exp-location">
              <MapPin size={13} aria-hidden="true" />
              <span>{exp.location}</span>
            </p>
          </div>

          <div className="exp-content-col">
            <div className="exp-title-row">
              <div>
                <p className="exp-company">
                  <Briefcase size={15} aria-hidden="true" />
                  <span>{exp.company}</span>
                </p>
                <h4>{exp.role}</h4>
              </div>
            </div>

            <p className="exp-summary">{exp.summary}</p>

            {exp.responsibilities && exp.responsibilities.length > 0 && (
              <ul className="exp-resp-list">
                {exp.responsibilities.map((resp) => (
                  <li key={resp}>{resp}</li>
                ))}
              </ul>
            )}

            <ul className="tech-pill-list">
              {exp.technologies.map((tech) => (
                <li key={tech} className="tech-pill">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
