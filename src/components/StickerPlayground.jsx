import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Eraser, Shuffle, Sparkles, Stamp } from 'lucide-react';
import { TapeStrip } from './Doodles';

const STAMP_PALETTE = [
  { id: 'smile', label: '😊', text: 'Smile!', bg: 'bg-[#FFD93D]', kind: 'emoji' },
  { id: 'rocket', label: '🚀', text: 'Ship it', bg: 'bg-[#FF6B6B]', kind: 'emoji' },
  { id: 'spark', label: '✨', text: 'Magic', bg: 'bg-[#E6DCFA]', kind: 'emoji' },
  { id: 'heart', label: '💛', text: 'Cheers', bg: 'bg-[#C9F2EE]', kind: 'emoji' },
  { id: 'coffee', label: '☕', text: 'Fuel', bg: 'bg-[#FFF2B2]', kind: 'emoji' },
  { id: 'python', label: 'Python', bg: 'bg-[#C9F2EE]', kind: 'pill' },
  { id: 'pytorch', label: 'PyTorch', bg: 'bg-[#FFD6D6]', kind: 'pill' },
  { id: 'react', label: 'React', bg: 'bg-[#FFF2B2]', kind: 'pill' },
  { id: 'dsa', label: '300+ DSA', bg: 'bg-[#FFD93D]', kind: 'pill' },
  { id: 'iiitnr', label: 'IIIT NR', bg: 'bg-[#E6DCFA]', kind: 'pill' },
];

const INITIAL_STICKERS = [
  { uid: 's1', label: '😊', bg: 'bg-[#FFD93D]', kind: 'emoji', x: 8, y: 18, rotate: -10 },
  { uid: 's2', label: '300+ DSA', bg: 'bg-[#FF6B6B]', kind: 'pill', x: 24, y: 54, rotate: 6 },
  { uid: 's3', label: '🚀', bg: 'bg-[#C9F2EE]', kind: 'emoji', x: 46, y: 16, rotate: 9 },
  { uid: 's4', label: 'Python', bg: 'bg-[#FFF2B2]', kind: 'pill', x: 60, y: 52, rotate: -5 },
  { uid: 's5', label: '✨', bg: 'bg-[#E6DCFA]', kind: 'emoji', x: 78, y: 20, rotate: -8 },
  { uid: 's6', label: 'IIIT NR', bg: 'bg-[#2EC4B6]', kind: 'pill', x: 80, y: 62, rotate: 5 },
];

function randomInRange(min, max) {
  return Math.round(min + Math.random() * (max - min));
}

export function StickerPlayground() {
  const boardRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [stickers, setStickers] = useState(INITIAL_STICKERS);
  const [selectedStamp, setSelectedStamp] = useState(STAMP_PALETTE[0]);

  const handleBoardClick = (event) => {
    if (!boardRef.current) return;
    // Only stamp when clicking directly on the board background
    if (event.target !== event.currentTarget) return;

    const rect = boardRef.current.getBoundingClientRect();
    const xPct = Math.min(86, Math.max(6, ((event.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.min(78, Math.max(10, ((event.clientY - rect.top) / rect.height) * 100));

    setStickers((prev) => [
      ...prev.slice(-19),
      {
        uid: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        label: selectedStamp.label,
        bg: selectedStamp.bg,
        kind: selectedStamp.kind,
        x: xPct,
        y: yPct,
        rotate: randomInRange(-14, 14),
      },
    ]);
  };

  const handleShuffle = () => {
    setStickers((prev) =>
      prev.map((item) => ({
        ...item,
        x: randomInRange(6, 82),
        y: randomInRange(10, 72),
        rotate: randomInRange(-15, 15),
      }))
    );
  };

  const handleReset = () => {
    setStickers(INITIAL_STICKERS);
  };

  const handleQuickAdd = () => {
    setStickers((prev) => [
      ...prev.slice(-19),
      {
        uid: `q-${Date.now()}`,
        label: selectedStamp.label,
        bg: selectedStamp.bg,
        kind: selectedStamp.kind,
        x: randomInRange(8, 82),
        y: randomInRange(12, 72),
        rotate: randomInRange(-14, 14),
      },
    ]);
  };

  return (
    <section
      id="stickers"
      aria-labelledby="stickers-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="sticker-sm accent-teal-soft mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wider uppercase">
            <Stamp className="h-3.5 w-3.5" />
            Interactive Notebook
          </span>
          <h2 id="stickers-heading" className="text-4xl font-bold text-[#231942] sm:text-5xl">
            Decorate My Sticker Board
          </h2>
          <p className="mt-1.5 text-sm font-bold text-[#433a63]">
            Pick a sticker below and click anywhere on the board to stamp it — then drag them around!
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleShuffle}
            className="sticker-sm inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white px-4 text-xs font-extrabold text-[#231942] hover:bg-[var(--sun-soft)]"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Shuffle
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="sticker-sm inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white px-4 text-xs font-extrabold text-[#231942] hover:bg-[var(--coral-soft)]"
          >
            <Eraser className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Sticker Picker Bar */}
      <div
        role="group"
        aria-label="Choose a sticker to stamp"
        className="mb-4 flex flex-wrap items-center gap-2"
      >
        {STAMP_PALETTE.map((stamp) => {
          const active = selectedStamp.id === stamp.id;
          return (
            <button
              key={stamp.id}
              type="button"
              onClick={() => setSelectedStamp(stamp)}
              aria-pressed={active}
              className={`sticker-sm inline-flex min-h-[40px] items-center justify-center rounded-full px-3.5 text-xs font-extrabold text-[#231942] transition-transform ${stamp.bg} ${
                active
                  ? '-translate-y-1 ring-2 ring-[#231942] ring-offset-2'
                  : 'opacity-85 hover:opacity-100'
              }`}
            >
              {stamp.kind === 'emoji' ? (
                <span className="text-base">{stamp.label}</span>
              ) : (
                stamp.label
              )}
            </button>
          );
        })}

        <button
          type="button"
          onClick={handleQuickAdd}
          className="sticker-sm accent-primary inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 text-xs font-extrabold"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Stamp Random
        </button>
      </div>

      {/* Interactive Board */}
      <div
        ref={boardRef}
        onClick={handleBoardClick}
        className="sticker-lg relative h-[270px] w-full cursor-crosshair overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#FFF9E6] via-[#FFF0F3] to-[#E7FAF8] sm:h-[300px]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(35,25,66,0.12) 1.5px, transparent 1.5px), linear-gradient(135deg, #FFF7DB 0%, #FFE8EE 48%, #E0FAF7 100%)',
          backgroundSize: '22px 22px, 100% 100%',
        }}
      >
        <TapeStrip className="absolute -top-2 left-10 -rotate-3" />
        <TapeStrip className="absolute -top-2 right-10 rotate-3" />

        <p className="pointer-events-none absolute right-4 bottom-3 rounded-full border-2 border-dashed border-[#231942]/30 bg-white/75 px-3 py-1 text-[11px] font-bold text-[#433a63]">
          {stickers.length}/20 stickers • Drag or tap to stamp!
        </p>

        {stickers.map((item) => (
          <motion.div
            key={item.uid}
            drag={!prefersReduced}
            dragConstraints={boardRef}
            dragElastic={0.2}
            whileHover={prefersReduced ? undefined : { scale: 1.12, zIndex: 30 }}
            whileDrag={{ scale: 1.18, zIndex: 40, cursor: 'grabbing' }}
            initial={{ scale: 0.2, opacity: 0, rotate: item.rotate - 12 }}
            animate={{ scale: 1, opacity: 1, rotate: item.rotate }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
            className={`sticker-sm absolute cursor-grab touch-none select-none font-extrabold text-[#231942] ${item.bg} ${
              item.kind === 'emoji'
                ? 'flex h-12 w-12 items-center justify-center rounded-2xl text-2xl sm:h-14 sm:w-14 sm:text-3xl'
                : 'rounded-full px-3.5 py-1.5 text-xs sm:text-sm'
            }`}
          >
            {item.label}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

