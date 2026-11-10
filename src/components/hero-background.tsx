"use client";

import { useEffect, useState } from "react";

export function HeroBackground() {
  const [pageHidden, setPageHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateVisibility = () => setPageHidden(document.hidden);
    const updatePreference = () => setReducedMotion(preference.matches);

    updateVisibility();
    updatePreference();
    document.addEventListener("visibilitychange", updateVisibility);
    preference.addEventListener("change", updatePreference);

    return () => {
      document.removeEventListener("visibilitychange", updateVisibility);
      preference.removeEventListener("change", updatePreference);
    };
  }, []);

  const stopped = pageHidden || reducedMotion;

  return (
    <div
      aria-hidden="true"
      className="hero-gradient"
      data-paused={stopped}
      style={{ animationPlayState: stopped ? "paused" : "running" }}
    />
  );
}
