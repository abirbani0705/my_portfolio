import React from "react";
import { siteConfig } from "../data/siteConfig.js";
import TiltSurface from "./TiltSurface.jsx";

export default function PortraitFrame({ alt, keywords }) {
  return (
    <TiltSurface className="portrait-stage" maxTilt={3.6}>
      <div className="portrait-aura-arch" aria-hidden="true" />

      <div className="portrait-crown" aria-hidden="true">
        <span className="crown-word crown-left">{keywords.crownLeft}</span>
        <span className="crown-sep">·</span>
        <span className="crown-word crown-center">{keywords.crownCenter}</span>
        <span className="crown-sep">·</span>
        <span className="crown-word crown-right">{keywords.crownRight}</span>
      </div>

      <span className="editorial-tag tag-left" aria-hidden="true">
        {keywords.tagLeft}
      </span>
      <span className="editorial-tag tag-top-right" aria-hidden="true">
        {keywords.tagTopRight}
      </span>
      <span className="editorial-tag tag-bottom-right" aria-hidden="true">
        {keywords.tagBottomRight}
      </span>

      <figure className="portrait-figure">
        <div className="portrait-crop-window">
          <img
            src={siteConfig.photoSrc}
            alt={alt}
            className="portrait-transparent-img"
          />
        </div>
        <div className="portrait-ground-line" aria-hidden="true" />
      </figure>
    </TiltSurface>
  );
}
