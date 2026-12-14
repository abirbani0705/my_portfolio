import React from "react";
import { Shield, Server, Cloud, Code2, Layers, Database, Wrench } from "lucide-react";

const ICON_MAP = {
  security: Shield,
  systems: Server,
  cloud: Cloud,
  languages: Code2,
  frameworks: Layers,
  databases: Database,
  methods: Wrench,
};

export default function SkillCategory({ domain }) {
  const Icon = ICON_MAP[domain.id] || Code2;

  return (
    <article className={`skill-domain-card accent-${domain.accent}`}>
      <div className="skill-domain-head">
        <div className="skill-icon-box" aria-hidden="true">
          <Icon size={18} />
        </div>
        <span className="mono-badge">{domain.code}</span>
      </div>

      <h3>{domain.title}</h3>
      <p className="skill-domain-summary">{domain.summary}</p>

      <ul className="skill-tag-list">
        {domain.items.map((item) => (
          <li key={item} className="skill-tag">
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
