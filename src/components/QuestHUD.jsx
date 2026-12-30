import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, RotateCcw, Sparkles, Star, X } from 'lucide-react';
import { TOTAL_STARS, useQuest } from '../context/QuestContext';

/**
 * Playful shimmering collectible star hidden in each section (inspired by
 * Andy's Portfolio side-quest collectibles).
 */
export function CollectibleStar({ id, className = '', label = 'Hidden star' }) {
  const { foundStars, collectStar } = useQuest();
  const prefersReduced = useReducedMotion();
  const isFound = foundStars.has(id);

  if (isFound) {
    return null;
  }

  return (
    <motion.button
      type="button"
      onClick={(e) => collectStar(id, e)}
      aria-label={`Collect ${label} for the Star Hunt side quest`}
      title="Side quest star — click to collect!"
      whileHover={prefersReduced ? undefined : { scale: 1.28, rotate: 18 }}
      whileTap={{ scale: 0.75 }}
      animate={
        prefersReduced
          ? undefined
          : { y: [0, -5, 0], rotate: [-8, 8, -8] }
      }
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      className={`z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#231942] bg-[#FFD93D] text-[#231942] shadow-[3px_3px_0_#231942] transition-colors hover:bg-[#FFF2B2] ${className}`}
    >
      <Star className="h-5 w-5 fill-[#FFFFFF] stroke-[#231942] stroke-[2.2]" />
    </motion.button>
  );
}

/**
 * Game-style collapsible Side Quest HUD card (bottom-left) + Quest Complete modal.
 */
export function QuestHUD() {
  const {
    foundStars,
    resetQuest,
    questCompleteOpen,
    closeQuestComplete,
  } = useQuest();
  const [expanded, setExpanded] = useState(false);

  const count = foundStars.size;
  const complete = count === TOTAL_STARS;
  const progressPct = Math.round((count / TOTAL_STARS) * 100);

  return (
    <>
      {/* Compact bottom-left Side Quest tracker */}
      <div className="fixed bottom-4 left-4 z-40">
        <AnimatePresence mode="wait">
          {expanded ? (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className="sticker w-60 rounded-3xl bg-[#231942] p-4 text-[#FFFBF2]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-[#FFD93D] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Side Quest
                </span>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  aria-label="Minimize side quest card"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="mt-1.5 font-display text-base font-bold text-white">
                {complete ? 'All stars collected!' : 'Find the 5 hidden stars'}
              </p>
              <p className="mt-0.5 text-xs font-semibold text-white/75">
                {complete
                  ? 'Thanks for exploring every corner!'
                  : 'Shimmering yellow stars are tucked in each section.'}
              </p>

              {/* Progress bar */}
              <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/15">
                <motion.div
                  className="h-full rounded-full bg-[#FFD93D]"
                  initial={false}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ type: 'spring', stiffness: 200, damping: 22 }}
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between text-xs font-bold">
                <span className="inline-flex items-center gap-1 text-[#FFD93D]">
                  <Star className="h-3.5 w-3.5 fill-[#FFD93D]" />
                  {count} / {TOTAL_STARS}
                </span>
                {count > 0 && (
                  <button
                    type="button"
                    onClick={resetQuest}
                    className="inline-flex items-center gap-1 text-white/80 hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.button
              key="collapsed"
              type="button"
              onClick={() => setExpanded(true)}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              whileHover={{ y: -2 }}
              aria-label={`Open Star Hunt side quest (${count} of ${TOTAL_STARS} found)`}
              className="sticker-sm inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#231942] px-3.5 text-xs font-extrabold text-[#FFD93D]"
            >
              {complete ? (
                <CheckCircle2 className="h-4 w-4 text-[#2EC4B6]" />
              ) : (
                <Star className="h-4 w-4 fill-[#FFD93D]" />
              )}
              <span>
                {count}/{TOTAL_STARS}
              </span>
              <span className="hidden text-white/90 sm:inline">Quest</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Quest Complete celebration modal */}
      <AnimatePresence>
        {questCompleteOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quest-complete-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuestComplete}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#231942]/50 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.78, rotate: -3, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="sticker-lg relative w-full max-w-sm rounded-[2rem] bg-[#FFFBF2] p-6 text-center"
            >
              <button
                type="button"
                onClick={closeQuestComplete}
                aria-label="Close quest complete dialog"
                className="sticker-sm absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#231942]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto mb-3 flex items-center justify-center gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className="h-7 w-7 fill-[#FFD93D] stroke-[#231942] stroke-[2.2]"
                  />
                ))}
              </div>

              <p className="text-xs font-extrabold tracking-wider text-[#845EC2] uppercase">
                Side Quest Complete!
              </p>
              <h3
                id="quest-complete-title"
                className="mt-1 font-display text-3xl font-bold text-[#231942]"
              >
                You found all 5 stars!
              </h3>
              <p className="mt-2 text-sm font-bold text-[#433a63]">
                Thanks for exploring every corner of my portfolio — let&apos;s connect!
              </p>

              <div className="mt-5 flex items-center justify-center gap-2">
                <a
                  href="#contact"
                  onClick={closeQuestComplete}
                  className="sticker-btn accent-primary inline-flex min-h-[44px] items-center rounded-full px-5 text-sm font-extrabold"
                >
                  Say Hi!
                </a>
                <button
                  type="button"
                  onClick={resetQuest}
                  className="sticker-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-4 text-sm font-extrabold text-[#231942]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Play again
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

