import React from "react";
import { HeartHandshake, Calendar } from "lucide-react";
import { communityEvents } from "../data/community.js";
import SectionTitle from "../components/SectionTitle.jsx";

export default function Community() {
  return (
    <section id="beyond-the-screen" className="section-band community-band">
      <div className="container">
        <SectionTitle
          eyebrow="04 · COMMUNITY & BEYOND THE SCREEN"
          title="People, teamwork & local impact."
          phrase="Volunteering, student branches & creative workshops."
          description="Beyond code and cameras — health campaigns, craft workshops, and student leadership in Korba and ISTIC."
          accent="pink"
        />

        <div className="community-collage-grid">
          {communityEvents.map((ev) => (
            <article key={ev.id} className={`community-card accent-${ev.accent}`}>
              <div className="community-card-head">
                <span className="community-date">
                  <Calendar size={13} aria-hidden="true" />
                  {ev.date}
                </span>
                <span className="mono-chip">{ev.tag}</span>
              </div>

              <h3>{ev.title}</h3>
              <p className="community-org">
                <HeartHandshake size={14} aria-hidden="true" />
                <span>{ev.org}</span>
              </p>
              <p className="community-desc">{ev.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
