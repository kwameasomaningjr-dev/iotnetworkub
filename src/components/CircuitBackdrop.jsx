/**
 * Subtle decorative PCB circuit trace overlay with animated cobalt & emerald signal pulses.
 * Strictly aria-hidden and GPU-accelerated via SVG stroke-dashoffset.
 */
export default function CircuitBackdrop({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 320"
      fill="none"
      preserveAspectRatio="xMaxYMin slice"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Static structural circuit paths */}
      <g stroke="#CBD5E1" strokeWidth="1.25" strokeOpacity="0.65">
        <path d="M520 0 V70 L560 110 H720 L760 150 V320" />
        <path d="M620 0 V45 L660 85 H800" />
        <path d="M440 320 V220 L490 170 H640 L690 120 H800" />
        <path d="M360 0 V90 L420 150 V260 L460 300 H800" />
      </g>

      {/* Animated cobalt & emerald telemetry signal pulses */}
      <path
        d="M520 0 V70 L560 110 H720 L760 150 V320"
        stroke="#0284C7"
        strokeWidth="2"
        strokeLinecap="round"
        className="animate-circuit"
      />
      <path
        d="M440 320 V220 L490 170 H640 L690 120 H800"
        stroke="#059669"
        strokeWidth="2"
        strokeLinecap="round"
        className="animate-circuit-slow"
      />

      {/* Solder pad nodes */}
      <g fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5">
        <circle cx="560" cy="110" r="4" />
        <circle cx="720" cy="110" r="4" />
        <circle cx="660" cy="85" r="4" />
        <circle cx="490" cy="170" r="4" />
        <circle cx="640" cy="170" r="4" />
        <circle cx="420" cy="150" r="4" />
      </g>
      <circle cx="560" cy="110" r="2" fill="#0284C7" />
      <circle cx="640" cy="170" r="2" fill="#059669" />
      <circle cx="660" cy="85" r="2" fill="#D97706" />
    </svg>
  );
}
