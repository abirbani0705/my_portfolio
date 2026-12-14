import React from "react";
import SectionTitle from "../components/SectionTitle.jsx";
import ContactSection from "../components/ContactSection.jsx";

export default function Contact({ onNotify }) {
  return (
    <section id="contact" className="section-band contact-band">
      <div className="container">
        <SectionTitle
          eyebrow="05 · LET'S CONNECT"
          title="Have an idea? Let's make something happen."
          phrase="Let's build something interesting together."
          accent="orange"
        />

        <ContactSection onNotify={onNotify} />
      </div>
    </section>
  );
}
