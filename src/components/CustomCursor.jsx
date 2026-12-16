import React, { useEffect, useRef, useState } from "react";

/**
 * Enhanced Custom Cursor with Noticeable Adaptive Aura & Smooth Trail
 * -------------------------------------------------------------------
 * Adapts automatically between dark pine and light pastel backgrounds,
 * stays responsive without obstructing content, and hides on touch devices.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [surfaceTone, setSurfaceTone] = useState("dark");

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const targetRef = useRef({ x: -150, y: -150 });
  const ringPosRef = useRef({ x: -150, y: -150 });
  const glowPosRef = useRef({ x: -150, y: -150 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return undefined;

    setEnabled(true);

    let frameId;
    const tick = () => {
      const tgt = targetRef.current;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tgt.x}px, ${tgt.y}px, 0)`;
      }

      ringPosRef.current.x += (tgt.x - ringPosRef.current.x) * 0.24;
      ringPosRef.current.y += (tgt.y - ringPosRef.current.y) * 0.24;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0)`;
      }

      glowPosRef.current.x += (tgt.x - glowPosRef.current.x) * 0.14;
      glowPosRef.current.y += (tgt.y - glowPosRef.current.y) * 0.14;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowPosRef.current.x}px, ${glowPosRef.current.y}px, 0)`;
      }

      frameId = window.requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);

      const el = e.target;
      if (el && el.closest) {
        setInteractive(
          Boolean(el.closest("a, button, [role='button'], summary, input, select, video"))
        );

        const isLightTheme = document.documentElement.dataset.theme === "light";
        setSurfaceTone(isLightTheme ? "light" : "dark");
      }
    };

    const onLeave = () => setVisible(false);

    frameId = window.requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [visible]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={glowRef}
        className={`cursor-glow tone-${surfaceTone} ${visible ? "is-visible" : ""} ${
          interactive ? "is-interactive" : ""
        }`}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`cursor-ring tone-${surfaceTone} ${visible ? "is-visible" : ""} ${
          interactive ? "is-interactive" : ""
        }`}
        aria-hidden="true"
      />
      <div
        ref={dotRef}
        className={`cursor-dot tone-${surfaceTone} ${visible ? "is-visible" : ""}`}
        aria-hidden="true"
      />
    </>
  );
}
