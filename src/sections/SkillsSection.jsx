import React from "react";
import { Shield, Code2, Sparkles } from "lucide-react";
import { marqueeRowOne, marqueeRowTwo } from "../data/skillsData.js";
import TechLogoMark from "../components/TechLogoMark.jsx";
import TiltSurface from "../components/TiltSurface.jsx";

const ZONE_META = {
  "cloud-security": { Icon: Shield, variant: "zone-sage", num: "01" },
  development: { Icon: Code2, variant: "zone-cream", num: "02" },
  "databases-creative": { Icon: Sparkles, variant: "zone-pink", num: "03" },
};

function MarqueeTrack({ items, direction = "ltr" }) {
  return (
    <div className={`marquee-viewport dir-${direction}`}>
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <ul
            key={dup}
            className="marquee-group"
            aria-hidden={dup === 1 ? "true" : undefined}
          >
            {items.map((tech) => (
              <li key={`${dup}-${tech.id}`} className="marquee-logo-pill">
                <TechLogoMark id={tech.id} />
                <span>{tech.label}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function SkillsSection({ t }) {
  return (
    <section
      id="skills"
      className="flow-section skills-flow-band"
      aria-labelledby="skills-title"
      data-cursor-surface="dark"
    >
      <div className="container">
        <div className="section-head-split">
          <div>
            <span className="section-eyebrow eyebrow-light">{t.eyebrow}</span>
            <h2 id="skills-title" className="section-display-title title-light">
              {t.title}
            </h2>
          </div>
          <p className="section-lead-sub lead-light">{t.subtitle}</p>
        </div>
      </div>

      {/* Two Seamless Opposite-Direction Animated Logo Rows */}
      <div className="skills-marquees-stack" aria-label="Technologies and tools showcase">
        <MarqueeTrack items={marqueeRowOne} direction="ltr" />
        <MarqueeTrack items={marqueeRowTwo} direction="rtl" />
      </div>

      {/* Three Lively Visually Connected Pastel Skill Zones */}
      <div className="container">
        <div className="skills-zones-wrap">
          <div className="skills-connector-line" aria-hidden="true" />

          <div className="skills-three-zones">
            {t.categories.map((cat) => {
              const meta = ZONE_META[cat.id] || ZONE_META.development;
              const Icon = meta.Icon;

              return (
                <TiltSurface
                  key={cat.id}
                  as="article"
                  className={`skills-zone-card ${meta.variant}`}
                  maxTilt={2.6}
                >
                  <div className="skills-zone-top">
                    <span className="skills-zone-num">{meta.num}</span>
                    <span className="skills-zone-float-icon" aria-hidden="true">
                      <Icon size={19} />
                    </span>
                  </div>

                  <h3>{cat.title}</h3>

                  <ul className="skills-zone-pills">
                    {cat.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </TiltSurface>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
