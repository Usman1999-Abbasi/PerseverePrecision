/** Brand-led abstract visual for the homepage hero. Deliberately contains no
 * product UI, dashboards, logos or text — product evidence lives on the
 * individual product pages. Pure CSS/SVG animation; the site's global
 * prefers-reduced-motion rule freezes it automatically. */
export function HeroMotif() {
  const ribbon =
    "M 40 420 C 150 420 150 220 280 220 C 410 220 410 60 560 60";
  return (
    <svg
      className="hero-motif"
      viewBox="0 0 600 480"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={ribbon}
        className="hero-motif-ribbon-glow"
        stroke="url(#hero-motif-gradient)"
      />
      <path
        d={ribbon}
        className="hero-motif-ribbon"
        stroke="url(#hero-motif-gradient)"
      />
      <circle
        cx="90"
        cy="410"
        r="46"
        className="hero-motif-shape hero-motif-shape-a"
      />
      <rect
        x="250"
        y="170"
        width="100"
        height="100"
        rx="26"
        className="hero-motif-shape hero-motif-shape-b"
      />
      <polygon
        points="560,22 602,62 560,102 518,62"
        className="hero-motif-shape hero-motif-shape-c"
      />
      <circle r="7" className="hero-motif-light" style={{ offsetPath: `path('${ribbon}')` }} />
      <defs>
        <linearGradient
          id="hero-motif-gradient"
          x1="0"
          y1="480"
          x2="600"
          y2="0"
        >
          <stop offset="0%" stopColor="var(--color-brand)" />
          <stop offset="100%" stopColor="var(--color-ink)" />
        </linearGradient>
      </defs>
    </svg>
  );
}
