import confetti from 'canvas-confetti';

const PALETTE = ['#FFD93D', '#FF6B6B', '#2EC4B6', '#845EC2', '#FFFFFF'];

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function fireConfetti(origin = { x: 0.5, y: 0.6 }, amount = 65) {
  if (prefersReducedMotion()) return;
  confetti({
    particleCount: amount,
    spread: 75,
    startVelocity: 38,
    origin,
    colors: PALETTE,
    ticks: 190,
    zIndex: 9999,
  });
}

export function fireStickerParty() {
  if (prefersReducedMotion()) return;
  const end = Date.now() + 1800;
  const frame = () => {
    confetti({
      particleCount: 6,
      angle: 60,
      spread: 60,
      origin: { x: 0, y: 0.65 },
      colors: PALETTE,
      zIndex: 9999,
    });
    confetti({
      particleCount: 6,
      angle: 120,
      spread: 60,
      origin: { x: 1, y: 0.65 },
      colors: PALETTE,
      zIndex: 9999,
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };
  frame();
}

