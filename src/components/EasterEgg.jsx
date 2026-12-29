import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PartyPopper, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';
import { fireStickerParty } from '../utils/confetti';
import { Caricature } from './Caricature';

const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export function EasterEgg({ open, onTrigger, onClose }) {
  // Listen for Konami code globally
  useEffect(() => {
    let cursor = 0;
    const handleKeyDown = (event) => {
      const expected = KONAMI_SEQUENCE[cursor];
      const pressed = event.key.length === 1 ? event.key.toLowerCase() : event.key;

      if (pressed === expected) {
        cursor += 1;
        if (cursor === KONAMI_SEQUENCE.length) {
          cursor = 0;
          fireStickerParty();
          onTrigger();
        }
      } else {
        cursor = pressed === KONAMI_SEQUENCE[0] ? 1 : 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onTrigger]);

  // Close on Escape
  useEffect(() => {
    if (!open) return undefined;
    const onEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="easter-egg-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231942]/45 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ scale: 0.78, rotate: -4, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="sticker-lg relative w-full max-w-sm rounded-[2rem] bg-[#FFFBF2] p-6 text-center"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close surprise celebration"
              className="sticker-sm absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#231942]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#231942] bg-[#FFD93D]">
              <PartyPopper className="h-6 w-6 text-[#231942]" />
            </div>

            <div className="mx-auto my-2 flex justify-center">
              <Caricature
                variant="mini"
                className="h-20 w-20 bg-[#2EC4B6]"
                imageSrc={PORTFOLIO.profile.caricatureImage}
              />
            </div>

            <h3
              id="easter-egg-title"
              className="mt-2 font-display text-3xl font-bold text-[#231942]"
            >
              You found it!
            </h3>
            <p className="mt-2 text-sm font-extrabold text-[#433a63]">
              Secret Sticker Party unlocked — thanks for exploring!
            </p>
            <p className="mt-3 rounded-2xl border-2 border-[#231942] bg-[#FFF2B2] px-4 py-2 font-display text-base font-semibold text-[#231942]">
              &ldquo;{PORTFOLIO.profile.tagline}&rdquo;
            </p>

            <button
              type="button"
              onClick={() => {
                fireStickerParty();
              }}
              className="sticker-btn accent-primary mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 text-sm font-extrabold"
            >
              <PartyPopper className="h-4 w-4" />
              More confetti!
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

