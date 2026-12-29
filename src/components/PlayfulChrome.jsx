import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, Sparkles } from 'lucide-react';

const BURST_COLORS = ['#FFD93D', '#FF6B6B', '#2EC4B6', '#845EC2'];

export function PlayfulChrome() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    mass: 0.25,
  });

  const [sparklesOn, setSparklesOn] = useState(true);
  const [bursts, setBursts] = useState([]);
  const [showTop, setShowTop] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -300, y: -300 });

  // Scroll-to-top visibility
  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Soft interactive cursor spotlight glow (desktop, reduced-motion safe)
  useEffect(() => {
    if (prefersReduced) return undefined;
    let rafId = null;
    const onMove = (event) => {
      if (event.pointerType === 'touch') return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setCursorPos({ x: event.clientX, y: event.clientY });
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  // Click-anywhere mini sparkle bursts
  useEffect(() => {
    if (!sparklesOn || prefersReduced) return undefined;

    const handleClick = (event) => {
      const id = Date.now() + Math.random();
      const x = event.clientX;
      const y = event.clientY;
      setBursts((prev) => [...prev.slice(-6), { id, x, y }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 650);
    };

    window.addEventListener('pointerdown', handleClick, { passive: true });
    return () => window.removeEventListener('pointerdown', handleClick);
  }, [sparklesOn, prefersReduced]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="print:hidden">
      {/* Rainbow Scroll Progress Bar at very top */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-1.5 bg-transparent"
      >
        <motion.div
          style={{
            scaleX: prefersReduced ? scrollYProgress : smoothScaleX,
            transformOrigin: '0% 50%',
            background:
              'linear-gradient(90deg, #FFD93D 0%, #FF6B6B 34%, #2EC4B6 68%, #845EC2 100%)',
          }}
          className="h-full w-full"
        />
      </div>

      {/* Subtle Cursor Spotlight Glow (desktop only) */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-0 hidden h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl transition-transform duration-150 ease-out md:block"
          style={{
            transform: `translate(${cursorPos.x - 128}px, ${cursorPos.y - 128}px)`,
            background:
              'radial-gradient(circle, var(--primary) 0%, var(--tertiary-soft) 55%, transparent 78%)',
          }}
        />
      )}

      {/* Click-anywhere mini sparkle burst layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      >
        {bursts.map((burst) => (
          <div
            key={burst.id}
            style={{ left: burst.x, top: burst.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            {[0, 1, 2, 3, 4, 5].map((idx) => {
              const angle = (idx * Math.PI * 2) / 6;
              const dx = Math.cos(angle) * 32;
              const dy = Math.sin(angle) * 32;
              return (
                <motion.span
                  key={idx}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{ x: dx, y: dy, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  style={{ backgroundColor: BURST_COLORS[idx % BURST_COLORS.length] }}
                  className="absolute h-2.5 w-2.5 rounded-full border border-[#231942]"
                />
              );
            })}
          </div>
        ))}
      </div>

      {/* Bottom-right floating action pills */}
      <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              onClick={scrollToTop}
              initial={{ opacity: 0, scale: 0.7, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.7, y: 10 }}
              transition={{ type: 'spring', stiffness: 380, damping: 22 }}
              aria-label="Scroll back to top"
              title="Back to top"
              className="sticker-sm accent-teal inline-flex h-11 w-11 items-center justify-center rounded-full text-[#231942] hover:-translate-y-0.5"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {!prefersReduced && (
          <button
            type="button"
            onClick={() => setSparklesOn((prev) => !prev)}
            aria-pressed={sparklesOn}
            title={sparklesOn ? 'Turn off click sparkles' : 'Turn on click sparkles'}
            className={`sticker-sm inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-3.5 text-xs font-extrabold transition-colors ${
              sparklesOn ? 'bg-[#FFD93D] text-[#231942]' : 'bg-white text-[#433a63]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {sparklesOn ? 'Pop FX: ON' : 'Pop FX: OFF'}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
