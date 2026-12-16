import React, { useEffect, useState } from "react";

const HOLD_MS = 2300;
const FADE_MS = 340;

const WORD_TREATMENTS = [
  "tone-1 font-display",
  "tone-2 font-editorial",
  "tone-3 font-rounded",
  "tone-4 font-display",
  "tone-1 font-editorial",
  "tone-3 font-rounded",
  "tone-2 font-display",
];

/**
 * Single-position inline animated domain cycler.
 * Shows one word/domain at a time with rotating palette color + typographic voice;
 * fades & subtly scales out before the next appears without horizontal sliding.
 */
export default function InlineAnimatedDomain({ prefix, domains }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setIndex(0);
    setVisible(true);
  }, [domains]);

  useEffect(() => {
    if (!domains || domains.length <= 1) return undefined;

    let swapTimer;
    const holdTimer = window.setTimeout(() => {
      setVisible(false);
      swapTimer = window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % domains.length);
        setVisible(true);
      }, FADE_MS);
    }, HOLD_MS);

    return () => {
      window.clearTimeout(holdTimer);
      if (swapTimer) window.clearTimeout(swapTimer);
    };
  }, [index, domains]);

  const currentDomain = domains[index] || domains[0];
  const treatment = WORD_TREATMENTS[index % WORD_TREATMENTS.length];

  return (
    <div className="inline-intro-block">
      <p className="inline-intro-prefix">{prefix}</p>
      <div className="inline-word-slot" aria-live="polite" aria-atomic="true">
        <span
          className={`inline-word ${treatment} ${visible ? "is-visible" : "is-hidden"}`}
        >
          {currentDomain}
        </span>
      </div>
    </div>
  );
}
