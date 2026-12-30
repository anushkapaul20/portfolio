import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, FileText, Home, Rocket, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { useQuest } from '../context/QuestContext';
import { playTapSound } from '../utils/sound';

const DOCK_ITEMS = [
  { id: 'top', label: 'Intro', href: '#top', icon: Home },
  { id: 'roadtrip', label: 'Journey', href: '#roadtrip', icon: Compass },
  { id: 'projects', label: 'Work', href: '#projects', icon: Rocket },
  { id: 'skills', label: 'Skills', href: '#skills', icon: Sparkles },
];

/**
 * Floating dark-pill navigation dock inspired by Andy's Portfolio on Awwwards.
 */
export function FloatingDock({ onOpenResume }) {
  const { soundOn, setSoundOn } = useQuest();
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const ids = DOCK_ITEMS.map((i) => i.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    if (next) playTapSound();
  };

  return (
    <nav
      aria-label="Quick section dock"
      className="fixed bottom-4 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1.5 rounded-2xl border-[2.5px] border-[#231942] bg-[#231942]/95 p-1.5 text-white shadow-[0_10px_28px_rgba(35,25,66,0.32)] backdrop-blur-md md:flex"
    >
      {/* Sound micro-SFX toggle */}
      <button
        type="button"
        onClick={handleToggleSound}
        aria-pressed={soundOn}
        title={soundOn ? 'Mute playful sound effects' : 'Enable playful sound effects'}
        aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
          soundOn
            ? 'bg-[#2EC4B6] text-[#231942]'
            : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
        }`}
      >
        {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
      </button>

      <span aria-hidden="true" className="mx-0.5 h-6 w-px bg-white/15" />

      {/* Section tabs */}
      {DOCK_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = activeId === item.id;
        return (
          <a
            key={item.id}
            href={item.href}
            onClick={() => {
              if (soundOn) playTapSound();
            }}
            className={`relative inline-flex h-10 items-center gap-1.5 rounded-xl px-3.5 text-xs font-extrabold transition-colors ${
              active ? 'text-[#FFD93D]' : 'text-white/80 hover:text-white'
            }`}
          >
            {active && (
              <motion.span
                layoutId="dock-active-tab"
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                className="absolute inset-0 rounded-xl border border-[#FFD93D]/70 bg-white/12"
              />
            )}
            <Icon className="relative z-10 h-3.5 w-3.5" />
            <span className="relative z-10">{item.label}</span>
          </a>
        );
      })}

      {/* Bold sunny-yellow primary CTA (matches Awwwards floating bar vibe!) */}
      <button
        type="button"
        onClick={() => {
          if (soundOn) playTapSound();
          onOpenResume();
        }}
        className="ml-0.5 inline-flex h-10 items-center gap-1.5 rounded-xl border-2 border-[#231942] bg-[#FFD93D] px-4 text-xs font-extrabold text-[#231942] transition-transform hover:-translate-y-0.5 hover:bg-[#FFE46B]"
      >
        <FileText className="h-3.5 w-3.5" />
        Resume
      </button>
    </nav>
  );
}

