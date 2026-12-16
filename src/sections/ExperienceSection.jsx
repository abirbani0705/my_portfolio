import React, { useEffect, useRef, useState } from "react";
import TiltSurface from "../components/TiltSurface.jsx";

export default function ExperienceSection({ t }) {
  const listRef = useRef(null);
  const rowRefs = useRef([]);
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setProgress(1);
      return undefined;
    }

    let rafId = null;

    const updateTimeline = () => {
      rafId = null;
      const listEl = listRef.current;
      if (!listEl) return;

      const vh = window.innerHeight || 800;
      const focalY = vh * 0.48;
      const listRect = listEl.getBoundingClientRect();

      // Progressive fill from top of list to bottom of list relative to focal band
      const raw = (focalY - listRect.top) / Math.max(1, listRect.height);
      const clamped = Math.min(1, Math.max(0, raw));
      setProgress(clamped);

      // Find which experience row is currently centered nearest focalY
      let bestIdx = 0;
      let bestDist = Infinity;
      rowRefs.current.forEach((row, idx) => {
        if (!row) return;
        const r = row.getBoundingClientRect();
        const center = r.top + r.height * 0.45;
        const dist = Math.abs(center - focalY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      setActiveIndex(bestIdx);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateTimeline);
    };

    updateTimeline();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [t.items.length]);

  return (
    <section
      id="experience"
      className="flow-section experience-flow-band"
      aria-labelledby="experience-title"
      data-cursor-surface="light"
    >
      <div className="container">
        <div className="section-head-split">
          <div>
            <span className="section-eyebrow">{t.eyebrow}</span>
            <h2 id="experience-title" className="section-display-title">
              {t.title}
            </h2>
          </div>
          <p className="section-lead-sub">{t.subtitle}</p>
        </div>

        <div
          ref={listRef}
          className="exp-timeline-wrap"
          style={{ "--timeline-progress": `${(progress * 100).toFixed(1)}%` }}
        >
          {/* Continuous animated vertical timeline track */}
          <div className="exp-progress-track" aria-hidden="true">
            <div className="exp-progress-fill" />
          </div>

          <ol className="exp-editorial-list">
            {t.items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li
                  key={item.id}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  className={`exp-editorial-row track-${item.track} ${
                    isActive ? "is-active" : ""
                  }`}
                >
                  <div className="exp-date-col">
                    <span className="exp-period-label">{item.period}</span>
                  </div>

                  <div className="exp-spine" aria-hidden="true">
                    <span className="exp-node-dot" />
                  </div>

                  <TiltSurface className="exp-body-panel" maxTilt={2.2}>
                    <div className="exp-header-line">
                      <h3>{item.company}</h3>
                      <span className="exp-track-badge">
                        {item.track === "creative" ? "MEDIA & CREATIVE" : "ENGINEERING"}
                      </span>
                    </div>

                    <p className="exp-role-line">{item.role}</p>
                    <p className="exp-summary-line">{item.summary}</p>

                    {item.technologies.length > 0 && (
                      <ul className="exp-tech-row">
                        {item.technologies.map((tech) => (
                          <li key={tech}>{tech}</li>
                        ))}
                      </ul>
                    )}
                  </TiltSurface>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
