import React, { useRef } from "react";

/**
 * Noticeable Yet Smooth 3D Tilt & Corner Light Surface
 * ----------------------------------------------------
 * Responds to cursor coordinates across corners with subtle perspective tilt,
 * localized gradient glow, and lifted physical depth; returns smoothly on leave.
 */
export default function TiltSurface({
  as: Tag = "div",
  className = "",
  maxTilt = 3.2,
  children,
  ...rest
}) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);
    const shiftX = (px - 0.5) * 10;
    const shiftY = (py - 0.5) * 10;

    el.style.setProperty("--tilt-rx", `${rotateX.toFixed(2)}deg`);
    el.style.setProperty("--tilt-ry", `${rotateY.toFixed(2)}deg`);
    el.style.setProperty("--parallax-x", `${shiftX.toFixed(1)}px`);
    el.style.setProperty("--parallax-y", `${shiftY.toFixed(1)}px`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--glow-opacity", "1");
    el.classList.add("is-tilted");
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-rx", "0deg");
    el.style.setProperty("--tilt-ry", "0deg");
    el.style.setProperty("--parallax-x", "0px");
    el.style.setProperty("--parallax-y", "0px");
    el.style.setProperty("--glow-opacity", "0");
    el.classList.remove("is-tilted");
  };

  return (
    <Tag
      ref={ref}
      className={`tilt-surface ${className}`.trim()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      {children}
    </Tag>
  );
}
