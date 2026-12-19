export function AtlasCompass() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto hidden h-[260px] w-[260px] select-none items-center justify-center lg:flex"
    >
      <span className="font-mono-tech absolute left-0 top-0 text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
        NG // 06.51N
      </span>
      <span className="font-mono-tech absolute bottom-0 right-0 text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
        UNILAG // V1
      </span>

      <svg
        viewBox="0 0 260 260"
        className="h-full w-full overflow-visible"
        fill="none"
      >
        {/* Crosshair axes */}
        <line
          x1="130"
          y1="14"
          x2="130"
          y2="246"
          stroke="#111312"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
        <line
          x1="14"
          y1="130"
          x2="246"
          y2="130"
          stroke="#111312"
          strokeOpacity="0.14"
          strokeWidth="1"
        />

        {/* Static outer reference ring */}
        <circle
          cx="130"
          cy="130"
          r="112"
          stroke="#111312"
          strokeOpacity="0.22"
          strokeWidth="1"
        />

        {/* Slow clockwise orbital track */}
        <g className="atlas-spin">
          <circle
            cx="130"
            cy="130"
            r="96"
            stroke="#111312"
            strokeOpacity="0.55"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <rect x="127" y="31" width="6" height="6" fill="#111312" />
          <rect x="223" y="127" width="6" height="6" fill="#0B6B3A" />
          <rect x="127" y="223" width="6" height="6" fill="#111312" />
          <rect x="31" y="127" width="6" height="6" fill="#F59E0B" />
        </g>

        {/* Counter-rotating dotted reticle */}
        <g className="atlas-spin-reverse">
          <circle
            cx="130"
            cy="130"
            r="68"
            stroke="#0B6B3A"
            strokeOpacity="0.55"
            strokeWidth="1.25"
            strokeDasharray="2 7"
          />
          <line
            x1="130"
            y1="56"
            x2="130"
            y2="68"
            stroke="#111312"
            strokeWidth="1.5"
          />
          <line
            x1="130"
            y1="192"
            x2="130"
            y2="204"
            stroke="#111312"
            strokeWidth="1.5"
          />
        </g>

        {/* Inner calibration circle */}
        <circle
          cx="130"
          cy="130"
          r="38"
          stroke="#111312"
          strokeOpacity="0.2"
          strokeWidth="1"
        />

        {/* Cardinal stage indices */}
        <text
          x="130"
          y="10"
          textAnchor="middle"
          fill="#111312"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1"
        >
          01
        </text>
        <text
          x="253"
          y="133"
          textAnchor="middle"
          fill="#111312"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1"
        >
          02
        </text>
        <text
          x="130"
          y="257"
          textAnchor="middle"
          fill="#111312"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1"
        >
          03
        </text>
        <text
          x="7"
          y="133"
          textAnchor="middle"
          fill="#111312"
          fontSize="9"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="1"
        >
          04
        </text>

        {/* Center architectural diamond */}
        <rect
          x="118"
          y="118"
          width="24"
          height="24"
          transform="rotate(45 130 130)"
          fill="#111312"
        />
        <rect
          x="126.5"
          y="126.5"
          width="7"
          height="7"
          fill="#3EE88A"
          className="signal-pulse"
        />
      </svg>
    </div>
  );
}
