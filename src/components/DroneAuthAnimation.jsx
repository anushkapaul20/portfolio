import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Cpu, Zap } from 'lucide-react';

export function DroneAuthAnimation() {
  const [batched, setBatched] = useState(true);
  const prefersReduced = useReducedMotion();

  const cycleDuration = batched ? 1.3 : 2.5;
  const authLabel = batched ? '5.7 ms / drone' : '~11 ms / drone';

  return (
    <div className="mt-4 rounded-2xl border-2 border-[#231942] bg-[#FFFBF2] p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#231942] bg-[#2EC4B6]">
            <Zap className="h-3.5 w-3.5 text-[#231942]" />
          </span>
          <span className="text-xs font-extrabold tracking-wide text-[#231942] uppercase">
            SeBAC-IoD Visual Comparison
          </span>
        </div>

        {/* Toggle */}
        <div
          role="group"
          aria-label="Compare unbatched and batched authentication speed"
          className="inline-flex rounded-full border-2 border-[#231942] bg-white p-0.5 text-xs font-extrabold"
        >
          <button
            type="button"
            onClick={() => setBatched(false)}
            aria-pressed={!batched}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              !batched ? 'bg-[#FF6B6B] text-[#231942]' : 'text-[#433a63] hover:text-[#231942]'
            }`}
          >
            Unbatched
          </button>
          <button
            type="button"
            onClick={() => setBatched(true)}
            aria-pressed={batched}
            className={`rounded-full px-2.5 py-1 transition-colors ${
              batched ? 'bg-[#2EC4B6] text-[#231942]' : 'text-[#433a63] hover:text-[#231942]'
            }`}
          >
            Batched
          </button>
        </div>
      </div>

      {/* Animated stage */}
      <div className="relative mt-3 h-28 overflow-hidden rounded-xl border-2 border-[#231942] bg-[#E8F9F7]">
        {/* Sky dots */}
        <svg viewBox="0 0 400 112" className="h-full w-full" aria-hidden="true">
          {/* Cloud puffs */}
          <ellipse cx="70" cy="24" rx="22" ry="9" fill="#FFFFFF" opacity="0.85" />
          <ellipse cx="86" cy="20" rx="14" ry="8" fill="#FFFFFF" opacity="0.85" />
          <ellipse cx="320" cy="26" rx="24" ry="9" fill="#FFFFFF" opacity="0.85" />

          {/* Signal arcs from Pi station */}
          <motion.circle
            cx="336"
            cy="74"
            r="26"
            fill="none"
            stroke={batched ? '#2EC4B6' : '#FF6B6B'}
            strokeWidth="2.5"
            strokeDasharray="6 4"
            animate={
              prefersReduced
                ? { opacity: 0.6 }
                : { r: [20, 56], opacity: [0.9, 0] }
            }
            transition={{
              duration: cycleDuration,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />

          {/* 3 mini drones flying packets to the Raspberry Pi station */}
          {[0, 1, 2].map((idx) => {
            const yBase = 28 + idx * 24;
            const delay = batched ? idx * 0.08 : idx * 0.55;
            return (
              <motion.g
                key={idx}
                initial={{ x: 26, y: yBase }}
                animate={
                  prefersReduced
                    ? { x: 150, y: yBase }
                    : { x: [28, 250, 28], y: [yBase, yBase - 4, yBase] }
                }
                transition={{
                  duration: cycleDuration * 2.2,
                  repeat: Infinity,
                  delay,
                  ease: 'easeInOut',
                }}
              >
                {/* Drone propellers */}
                <line
                  x1="-14"
                  y1="-8"
                  x2="-4"
                  y2="-8"
                  stroke="#231942"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <line
                  x1="4"
                  y1="-8"
                  x2="14"
                  y2="-8"
                  stroke="#231942"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                {/* Arms */}
                <path
                  d="M-9 -8 L-5 -2 M9 -8 L5 -2"
                  stroke="#231942"
                  strokeWidth="2.2"
                />
                {/* Body */}
                <rect
                  x="-11"
                  y="-3"
                  width="22"
                  height="10"
                  rx="5"
                  fill={batched ? '#FFD93D' : '#FF6B6B'}
                  stroke="#231942"
                  strokeWidth="2.2"
                />
                <circle cx="0" cy="2" r="2.2" fill="#231942" />
              </motion.g>
            );
          })}

          {/* Raspberry Pi base station */}
          <g transform="translate(310, 48)">
            <rect
              x="0"
              y="18"
              width="52"
              height="34"
              rx="6"
              fill="#FFFFFF"
              stroke="#231942"
              strokeWidth="2.8"
            />
            <rect
              x="7"
              y="25"
              width="22"
              height="16"
              rx="3"
              fill="#2EC4B6"
              stroke="#231942"
              strokeWidth="2"
            />
            <circle cx="40" cy="30" r="3.5" fill={batched ? '#2EC4B6' : '#FF6B6B'} />
            <circle cx="40" cy="40" r="3.5" fill="#FFD93D" />
            {/* Antenna */}
            <line
              x1="26"
              y1="18"
              x2="26"
              y2="4"
              stroke="#231942"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="26" cy="3" r="4" fill="#FF6B6B" stroke="#231942" strokeWidth="2" />
          </g>
        </svg>

        {/* Speed readout chip */}
        <div className="sticker-sm absolute right-2.5 bottom-2 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-[#231942]">
          <Cpu className="h-3.5 w-3.5 text-[#845EC2]" />
          {authLabel}
        </div>
      </div>

      {/* Bar comparison */}
      <div className="mt-3 space-y-1.5 text-xs font-bold text-[#231942]">
        <div className="flex items-center gap-2">
          <span className="w-24 shrink-0 text-[#433a63]">Unbatched</span>
          <div className="h-3 flex-1 overflow-hidden rounded-full border-2 border-[#231942] bg-white">
            <motion.div
              className="h-full bg-[#FF6B6B]"
              initial={false}
              animate={{ width: '92%' }}
            />
          </div>
          <span className="w-16 text-right font-mono">~11 ms</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-24 shrink-0 text-[#433a63]">Batched</span>
          <div className="h-3 flex-1 overflow-hidden rounded-full border-2 border-[#231942] bg-white">
            <motion.div
              className="h-full bg-[#2EC4B6]"
              initial={false}
              animate={{ width: '48%' }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            />
          </div>
          <span className="w-16 text-right font-mono">5.7 ms</span>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between text-[11px] font-bold text-[#433a63]">
        <span className="inline-flex items-center gap-1">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#2EC4B6]" />
          105 unit tests written
        </span>
        <span>IEEE TVT 2026 • Raspberry Pi</span>
      </div>
    </div>
  );
}

