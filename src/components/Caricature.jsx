import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

function HeadphonesOverlay() {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
    >
      {/* Headband arc over top of portrait circle */}
      <path
        d="M28 164 C28 52, 292 52, 292 164"
        stroke="#231942"
        strokeWidth="20"
        strokeLinecap="round"
      />
      <path
        d="M28 164 C28 52, 292 52, 292 164"
        stroke="#2EC4B6"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M72 90 Q160 44 248 90"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.65"
      />
      {/* Left ear cup */}
      <rect
        x="4"
        y="128"
        width="36"
        height="72"
        rx="16"
        fill="#FFD93D"
        stroke="#231942"
        strokeWidth="5"
      />
      <rect x="26" y="138" width="12" height="52" rx="6" fill="#231942" />
      {/* Right ear cup */}
      <rect
        x="280"
        y="128"
        width="36"
        height="72"
        rx="16"
        fill="#FFD93D"
        stroke="#231942"
        strokeWidth="5"
      />
      <rect x="282" y="138" width="12" height="52" rx="6" fill="#231942" />
    </svg>
  );
}

function LaptopBuddy() {
  return (
    <motion.div
      initial={{ scale: 0.4, opacity: 0, rotate: -14 }}
      animate={{ scale: 1, opacity: 1, rotate: -8 }}
      exit={{ scale: 0.4, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 360, damping: 20 }}
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-2 -left-4 z-30 flex h-18 w-24 items-center justify-center rounded-2xl border-[3.5px] border-[#231942] bg-white p-1 shadow-[4px_4px_0_#231942]"
    >
      <svg viewBox="0 0 80 56" fill="none" className="h-full w-full">
        <rect
          x="12"
          y="6"
          width="56"
          height="33"
          rx="5"
          fill="#2EC4B6"
          stroke="#231942"
          strokeWidth="3.5"
        />
        <text
          x="40"
          y="28"
          textAnchor="middle"
          fill="#231942"
          fontFamily="monospace"
          fontSize="16"
          fontWeight="800"
        >
          &lt;/&gt;
        </text>
        <path
          d="M4 39 H76 L69 50 H11 Z"
          fill="#FFD93D"
          stroke="#231942"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

function LabCoatOverlay() {
  return (
    <motion.svg
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 20, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      viewBox="0 0 320 120"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute right-2 -bottom-2 left-2 z-20 w-[calc(100%-16px)] overflow-visible"
    >
      {/* Crisp white lab coat shoulders & lapels */}
      <path
        d="M36 96 C46 56, 86 44, 120 42 L160 88 L200 42 C234 44, 274 56, 284 96 C246 116, 74 116, 36 96 Z"
        fill="#FFFFFF"
        stroke="#231942"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* Inner teal shirt V */}
      <path
        d="M126 44 L160 86 L194 44 Z"
        fill="#845EC2"
        stroke="#231942"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Left & right lapel folds */}
      <path
        d="M120 42 L106 64 L132 76 L160 88"
        fill="#F0F4F8"
        stroke="#231942"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      <path
        d="M200 42 L214 64 L188 76 L160 88"
        fill="#F0F4F8"
        stroke="#231942"
        strokeWidth="3.8"
        strokeLinejoin="round"
      />
      {/* Cute pocket & pen */}
      <rect
        x="212"
        y="74"
        width="34"
        height="22"
        rx="4"
        fill="#FFFBF2"
        stroke="#231942"
        strokeWidth="3"
      />
      <line x1="224" y1="62" x2="224" y2="75" stroke="#FF6B6B" strokeWidth="5" strokeLinecap="round" />
      <line x1="234" y1="64" x2="234" y2="75" stroke="#2EC4B6" strokeWidth="5" strokeLinecap="round" />
      {/* Mini "AI" badge */}
      <rect
        x="76"
        y="72"
        width="36"
        height="20"
        rx="6"
        fill="#FFD93D"
        stroke="#231942"
        strokeWidth="3"
      />
      <text
        x="94"
        y="86"
        textAnchor="middle"
        fill="#231942"
        fontFamily="monospace"
        fontSize="11"
        fontWeight="800"
      >
        AI
      </text>
    </motion.svg>
  );
}

function RobotBuddy({ prefersReduced }) {
  return (
    <motion.div
      initial={{ scale: 0.35, opacity: 0, x: 16 }}
      animate={
        prefersReduced
          ? { scale: 1, opacity: 1, x: 0 }
          : { scale: 1, opacity: 1, x: 0, y: [0, -5, 0] }
      }
      exit={{ scale: 0.35, opacity: 0 }}
      transition={{
        y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
        default: { type: 'spring', stiffness: 360, damping: 20 },
      }}
      aria-hidden="true"
      className="pointer-events-none absolute -top-2 -right-4 z-30 flex h-22 w-20 items-center justify-center rounded-2xl border-[3.5px] border-[#231942] bg-[#E6DCFA] p-1 shadow-[4px_4px_0_#231942]"
    >
      <svg viewBox="0 0 72 80" fill="none" className="h-full w-full">
        {/* Antenna */}
        <line x1="36" y1="14" x2="36" y2="5" stroke="#231942" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="36" cy="5" r="4" fill="#FFD93D" stroke="#231942" strokeWidth="2.5" />
        {/* Head */}
        <rect x="14" y="14" width="44" height="32" rx="10" fill="#FFFFFF" stroke="#231942" strokeWidth="3.5" />
        {/* Screen */}
        <rect x="20" y="21" width="32" height="18" rx="5" fill="#231942" />
        {/* Friendly glowing eyes */}
        <circle cx="29" cy="29" r="3.4" fill="#2EC4B6" />
        <circle cx="43" cy="29" r="3.4" fill="#2EC4B6" />
        {/* Happy smile */}
        <path d="M30 35 Q36 39 42 35" stroke="#FFD93D" strokeWidth="2.4" strokeLinecap="round" />
        {/* Ears */}
        <rect x="8" y="25" width="6" height="10" rx="3" fill="#FF6B6B" stroke="#231942" strokeWidth="2.5" />
        <rect x="58" y="25" width="6" height="10" rx="3" fill="#FF6B6B" stroke="#231942" strokeWidth="2.5" />
        {/* Body */}
        <rect x="20" y="48" width="32" height="22" rx="8" fill="#FFD93D" stroke="#231942" strokeWidth="3.5" />
        <circle cx="36" cy="59" r="4.5" fill="#FF6B6B" stroke="#231942" strokeWidth="2.2" />
        {/* Waving mini arm */}
        <path d="M52 55 Q62 48 64 40" stroke="#231942" strokeWidth="4" strokeLinecap="round" />
        <circle cx="64" cy="39" r="3.5" fill="#FFFFFF" stroke="#231942" strokeWidth="2.5" />
        <path d="M20 55 Q12 60 11 66" stroke="#231942" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

/**
 * Cheerful photo / caricature frame with cursor-tracking motion and
 * role-specific outfits: headphones & laptop for SDE, lab coat & robot for AI/ML.
 */
export function Caricature({
  variant = 'hero',
  className = '',
  imageSrc = null,
  isWavingBoost = false,
  role = 'all',
}) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);

  // Smooth cursor-tracking motion (disabled when prefers-reduced-motion is on)
  useEffect(() => {
    if (prefersReduced || variant === 'mini') return undefined;

    let rafId = null;
    const handlePointerMove = (event) => {
      if (!containerRef.current) return;
      if (rafId) cancelAnimationFrame(rafId);

      rafId = requestAnimationFrame(() => {
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width * 0.48;
        const centerY = rect.top + rect.height * 0.44;
        const dx = event.clientX - centerX;
        const dy = event.clientY - centerY;
        const angle = Math.atan2(dy, dx);
        const distance = Math.min(Math.hypot(dx, dy) / 28, 4.2);
        setPupilOffset({
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
        });
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReduced, variant]);

  // Occasional cheerful blink (for SVG fallback)
  useEffect(() => {
    if (prefersReduced || imageSrc) return undefined;
    const interval = setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 150);
    }, 4200);
    return () => clearInterval(interval);
  }, [prefersReduced, imageSrc]);

  const frameColor =
    role === 'sde'
      ? '#2EC4B6'
      : role === 'aiml'
        ? '#845EC2'
        : 'var(--primary)';

  // Custom photo mode
  if (imageSrc) {
    if (variant === 'mini') {
      return (
        <div
          className={`relative inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-[2.5px] border-[#231942] bg-[var(--primary)] shadow-[3px_3px_0_#231942] ${className}`}
        >
          <img
            src={imageSrc}
            alt="Anushka Paul"
            className="h-full w-full object-cover object-top"
          />
        </div>
      );
    }

    const tiltX = prefersReduced ? 0 : pupilOffset.x * 1.4;
    const tiltY = prefersReduced ? 0 : pupilOffset.y * 1.4;

    return (
      <div
        ref={containerRef}
        className={`relative mx-auto w-full max-w-[330px] select-none ${className}`}
      >
        {/* Outer playful sticker badge */}
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : { x: tiltX, y: tiltY, rotate: tiltX * 0.45 }
          }
          transition={{ type: 'spring', stiffness: 180, damping: 18 }}
          className="relative aspect-square w-full rounded-full border-[5px] border-[#231942] p-2.5 shadow-[8px_8px_0_#231942] transition-colors duration-300"
          style={{ backgroundColor: frameColor }}
        >
          <div className="h-full w-full overflow-hidden rounded-full border-[4px] border-[#231942] bg-white">
            <img
              src={imageSrc}
              alt="Anushka Paul smiling"
              className="h-full w-full object-cover object-[50%_20%]"
            />
          </div>

          {/* Role Outfit Overlays */}
          <AnimatePresence>
            {role === 'sde' && <HeadphonesOverlay key="headphones" />}
            {role === 'aiml' && <LabCoatOverlay key="labcoat" />}
          </AnimatePresence>

          {/* Decorative sticker dots */}
          <span
            aria-hidden="true"
            className="absolute top-6 -left-1 h-7 w-7 rounded-full border-[3px] border-[#231942] bg-[#FF6B6B]"
          />
          <span
            aria-hidden="true"
            className="absolute -top-1 right-12 h-8 w-8 rounded-full border-[3px] border-[#231942] bg-[#FFD93D]"
          />
          {role === 'all' && (
            <svg
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="absolute -bottom-1 left-8 h-9 w-9 drop-shadow-[2px_2px_0_#231942]"
            >
              <path
                d="M16 2 L19.2 12.8 L30 16 L19.2 19.2 L16 30 L12.8 19.2 L2 16 L12.8 12.8 Z"
                fill="#FFD93D"
                stroke="#231942"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </motion.div>

        {/* Sidekick buddies per mode */}
        <AnimatePresence>
          {role === 'sde' && <LaptopBuddy key="laptop-buddy" />}
          {role === 'aiml' && (
            <RobotBuddy key="robot-buddy" prefersReduced={prefersReduced} />
          )}
        </AnimatePresence>

        {/* Waving hand sticker badge */}
        <motion.div
          aria-hidden="true"
          style={{ transformOrigin: '70% 80%' }}
          animate={
            prefersReduced
              ? { rotate: 0 }
              : isWavingBoost
                ? { rotate: [0, -24, 18, -22, 16, 0], scale: [1, 1.15, 1] }
                : { rotate: [0, -18, 12, -16, 0] }
          }
          transition={{
            duration: isWavingBoost ? 0.85 : 2.1,
            repeat: isWavingBoost ? 0 : Infinity,
            repeatDelay: isWavingBoost ? 0 : 2.4,
            ease: 'easeInOut',
          }}
          className="absolute -right-1 bottom-6 z-30 flex h-15 w-15 items-center justify-center rounded-full border-[4px] border-[#231942] bg-white text-3xl shadow-[4px_4px_0_#231942]"
        >
          👋
        </motion.div>
      </div>
    );
  }

  if (variant === 'mini') {
    return (
      <div
        className={`relative inline-flex h-12 w-12 items-center justify-center rounded-full border-[2.5px] border-[#231942] bg-[#FFD93D] shadow-[3px_3px_0_#231942] ${className}`}
      >
        <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
          <path
            d="M22 64 C18 32, 36 16, 60 16 C84 16, 102 32, 98 64 C99 88, 92 98, 83 102 L37 102 C28 98, 21 88, 22 64 Z"
            fill="#2B1E3E"
            stroke="#231942"
            strokeWidth="4"
          />
          <circle cx="60" cy="64" r="32" fill="#F4C29F" stroke="#231942" strokeWidth="4" />
          <circle cx="48" cy="61" r="4.2" fill="#231942" />
          <circle cx="72" cy="61" r="4.2" fill="#231942" />
          <path
            d="M45 72 Q60 91 75 72 Z"
            fill="#FFFFFF"
            stroke="#231942"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  // Fallback SVG caricature mode (also switches outfit!)
  return (
    <div
      ref={containerRef}
      className={`relative mx-auto w-full max-w-[340px] select-none ${className}`}
    >
      <svg
        viewBox="0 0 320 320"
        className="h-auto w-full overflow-visible drop-shadow-[0_6px_0_rgba(35,25,66,0.12)]"
        role="img"
        aria-label="Smiling cartoon caricature waving hello"
      >
        <circle cx="155" cy="168" r="128" fill={frameColor} stroke="#231942" strokeWidth="6" />
        <path
          d="M78 266 C82 224, 114 206, 155 206 C196 206, 228 224, 232 266 C210 286, 184 295, 155 295 C126 295, 100 286, 78 266 Z"
          fill={role === 'aiml' ? '#FFFFFF' : '#2EC4B6'}
          stroke="#231942"
          strokeWidth="5.5"
          strokeLinejoin="round"
        />
        <rect x="139" y="186" width="32" height="32" rx="10" fill="#E8AE88" stroke="#231942" strokeWidth="4.5" />
        <ellipse cx="155" cy="138" rx="72" ry="68" fill="#F4C29F" stroke="#231942" strokeWidth="5.5" />
        <g transform="translate(128, 134)">
          <ellipse cx="0" cy="0" rx="13.5" ry={isBlinking ? 2 : 14.5} fill="#FFFFFF" stroke="#231942" strokeWidth="4" />
          {!isBlinking && (
            <g transform={`translate(${pupilOffset.x}, ${pupilOffset.y})`}>
              <circle cx="0" cy="1" r="6.8" fill="#231942" />
            </g>
          )}
        </g>
        <g transform="translate(182, 134)">
          <ellipse cx="0" cy="0" rx="13.5" ry={isBlinking ? 2 : 14.5} fill="#FFFFFF" stroke="#231942" strokeWidth="4" />
          {!isBlinking && (
            <g transform={`translate(${pupilOffset.x}, ${pupilOffset.y})`}>
              <circle cx="0" cy="1" r="6.8" fill="#231942" />
            </g>
          )}
        </g>
        <path d="M123 163 Q155 204 187 163 Z" fill="#FFFFFF" stroke="#231942" strokeWidth="4.8" strokeLinejoin="round" />
      </svg>
      <AnimatePresence>
        {role === 'sde' && <HeadphonesOverlay key="svg-hp" />}
        {role === 'sde' && <LaptopBuddy key="svg-lap" />}
        {role === 'aiml' && <RobotBuddy key="svg-bot" prefersReduced={prefersReduced} />}
      </AnimatePresence>
    </div>
  );
}
