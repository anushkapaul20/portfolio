export function SparkleDoodle({ className = 'w-6 h-6', color = '#FFD93D' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 2 L19.2 12.8 L30 16 L19.2 19.2 L16 30 L12.8 19.2 L2 16 L12.8 12.8 Z"
        fill={color}
        stroke="#231942"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarBurstDoodle({ className = 'w-10 h-10', color = '#FF6B6B' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 4 L28 16 L41 11 L33 22 L44 30 L30 31 L31 44 L22 34 L12 43 L14 29 L3 25 L16 19 L11 7 L22 15 Z"
        fill={color}
        stroke="#231942"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SquiggleDoodle({ className = 'w-24 h-6', color = '#2EC4B6' }) {
  return (
    <svg viewBox="0 0 120 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 14 Q16 2 28 14 T52 14 T76 14 T100 14 T116 10"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M4 14 Q16 2 28 14 T52 14 T76 14 T100 14 T116 10"
        stroke="#231942"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 0"
        opacity="0.35"
      />
    </svg>
  );
}

export function CurvedArrowDoodle({ className = 'w-16 h-12', color = '#231942' }) {
  return (
    <svg viewBox="0 0 80 56" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 10 C28 6, 48 16, 56 44"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="5 5"
      />
      <path
        d="M46 38 L57 46 L63 34"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SmileBadgeDoodle({ className = 'w-8 h-8' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="17"
        fill="#FFD93D"
        stroke="#231942"
        strokeWidth="2.6"
      />
      <circle cx="14" cy="16" r="2.3" fill="#231942" />
      <circle cx="26" cy="16" r="2.3" fill="#231942" />
      <path
        d="M12.5 23.5 Q20 31.5 27.5 23.5"
        stroke="#231942"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <ellipse cx="10.5" cy="21" rx="2.4" ry="1.4" fill="#FF6B6B" opacity="0.65" />
      <ellipse cx="29.5" cy="21" rx="2.4" ry="1.4" fill="#FF6B6B" opacity="0.65" />
    </svg>
  );
}

export function TapeStrip({ className = '' }) {
  return (
    <span
      className={`tape-strip pointer-events-none block h-5 w-16 rounded-sm ${className}`}
      aria-hidden="true"
    />
  );
}

export function CodeTagDoodle({ className = 'w-14 h-10', color = '#2EC4B6' }) {
  return (
    <svg viewBox="0 0 68 44" fill="none" className={className} aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="62"
        height="38"
        rx="12"
        fill={color}
        stroke="#231942"
        strokeWidth="3"
      />
      <text
        x="34"
        y="28"
        textAnchor="middle"
        fill="#231942"
        fontFamily="monospace"
        fontSize="16"
        fontWeight="700"
      >
        &lt;/&gt;
      </text>
    </svg>
  );
}

export function BinaryBadgeDoodle({ className = 'w-16 h-11', color = '#E6DCFA' }) {
  return (
    <svg viewBox="0 0 76 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M10 4 H66 A6 6 0 0 1 72 10 V30 A6 6 0 0 1 66 36 H22 L11 44 L14 36 H10 A6 6 0 0 1 4 30 V10 A6 6 0 0 1 10 4 Z"
        fill={color}
        stroke="#231942"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <text
        x="38"
        y="24"
        textAnchor="middle"
        fill="#231942"
        fontFamily="monospace"
        fontSize="12"
        fontWeight="700"
      >
        10101
      </text>
    </svg>
  );
}

export function DaisyDoodle({ className = 'w-9 h-9', color = '#FF8FAB' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="11" r="6.8" fill={color} stroke="#231942" strokeWidth="2.4" />
      <circle cx="36" cy="20" r="6.8" fill={color} stroke="#231942" strokeWidth="2.4" />
      <circle cx="32" cy="35" r="6.8" fill={color} stroke="#231942" strokeWidth="2.4" />
      <circle cx="16" cy="35" r="6.8" fill={color} stroke="#231942" strokeWidth="2.4" />
      <circle cx="12" cy="20" r="6.8" fill={color} stroke="#231942" strokeWidth="2.4" />
      <circle cx="24" cy="24" r="6.2" fill="#FFD93D" stroke="#231942" strokeWidth="2.4" />
    </svg>
  );
}

export function HeartStickerDoodle({ className = 'w-7 h-7', color = '#FF6B6B' }) {
  return (
    <svg viewBox="0 0 36 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 29 C18 29 4 20 4 11 C4 6.5 7.5 3.5 11.5 3.5 C14.5 3.5 16.8 5.2 18 7.5 C19.2 5.2 21.5 3.5 24.5 3.5 C28.5 3.5 32 6.5 32 11 C32 20 18 29 18 29 Z"
        fill={color}
        stroke="#231942"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LightningDoodle({ className = 'w-8 h-10', color = '#FFD93D' }) {
  return (
    <svg viewBox="0 0 36 44" fill="none" className={className} aria-hidden="true">
      <path
        d="M21 3 L6 24 H18 L14 41 L30 19 H18 L21 3 Z"
        fill={color}
        stroke="#231942"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TerminalDoodle({ className = 'w-14 h-10' }) {
  return (
    <svg viewBox="0 0 68 46" fill="none" className={className} aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="62"
        height="40"
        rx="8"
        fill="#231942"
        stroke="#231942"
        strokeWidth="2.6"
      />
      <circle cx="13" cy="12" r="2.5" fill="#FF6B6B" />
      <circle cx="21" cy="12" r="2.5" fill="#FFD93D" />
      <circle cx="29" cy="12" r="2.5" fill="#2EC4B6" />
      <path
        d="M14 23 L21 28 L14 33"
        stroke="#2EC4B6"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="26"
        y1="33"
        x2="42"
        y2="33"
        stroke="#FFD93D"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WaveDivider({ topColor = 'transparent', bottomColor = '#FFF5D6', flip = false }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative -mb-px w-full overflow-hidden leading-none ${
        flip ? 'rotate-180' : ''
      }`}
      style={{ backgroundColor: topColor }}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="block h-10 w-full sm:h-14"
      >
        <path
          d="M0,36 C180,74 360,2 540,34 C720,66 900,4 1080,36 C1260,68 1360,20 1440,30 L1440,72 L0,72 Z"
          fill={bottomColor}
        />
        <path
          d="M0,36 C180,74 360,2 540,34 C720,66 900,4 1080,36 C1260,68 1360,20 1440,30"
          fill="none"
          stroke="#231942"
          strokeWidth="3"
          opacity="0.18"
        />
      </svg>
    </div>
  );
}

