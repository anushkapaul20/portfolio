import { useState } from 'react';
import { Download, Mail, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMood } from '../context/MoodContext';
import { PORTFOLIO } from '../data/portfolioData';
import { Caricature } from './Caricature';
import { SparkleDoodle } from './Doodles';

const NAV_LINKS = [
  { href: '#roadtrip', label: 'Journey' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#achievements', label: 'Wins' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ onSparkleClick, sparkleCount, onOpenResume }) {
  const { mood, setMood, moods } = useMood();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 pb-2">
      <nav
        aria-label="Primary navigation"
        className="sticker mx-auto flex max-w-6xl items-center justify-between rounded-full bg-white/95 px-3 py-2 backdrop-blur-sm sm:px-4"
      >
        {/* Brand */}
        <div className="flex items-center gap-2">
          <a
            href="#top"
            className="group flex items-center gap-2 rounded-full pr-2 font-bold"
          >
            <Caricature
              variant="mini"
              className="h-9 w-9 shrink-0 transition-transform group-hover:rotate-6"
              imageSrc={PORTFOLIO.profile.caricatureImage}
            />
            <span className="font-display text-lg font-bold tracking-tight text-[#231942]">
              {PORTFOLIO.profile.shortName}
            </span>
          </a>

          {/* Subtle easter egg trigger (5 clicks) */}
          <button
            type="button"
            onClick={onSparkleClick}
            aria-label={`Playful sparkle button (${sparkleCount}/5)`}
            title="Click me 5 times for a surprise!"
            className="hidden h-8 w-8 items-center justify-center rounded-full transition-transform hover:scale-125 active:scale-95 sm:inline-flex"
          >
            <SparkleDoodle className="h-5 w-5" color="var(--primary)" />
          </button>
        </div>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-sm font-extrabold text-[#231942] transition-colors hover:bg-[var(--primary-soft)]"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={PORTFOLIO.profile.resumeUrl}
              download="Anushka_Paul_Resume.pdf"
              className="inline-flex items-center gap-1 rounded-full border-2 border-[#231942] bg-[#C9F2EE] px-3 py-1 text-xs font-extrabold text-[#231942] transition-transform hover:-translate-y-0.5 lg:text-sm"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
          </li>
          <li>
            <a
              href={`mailto:${PORTFOLIO.contact.email}`}
              className="inline-flex items-center gap-1 rounded-full border-2 border-[#231942] bg-[var(--primary)] px-3 py-1 text-xs font-extrabold text-[var(--primary-ink)] transition-transform hover:-translate-y-0.5 lg:text-sm"
            >
              <Mail className="h-3.5 w-3.5" />
              Email me
            </a>
          </li>
        </ul>

        {/* Mood switcher + mobile toggle */}
        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Colour mood switcher"
            className="flex items-center gap-1 rounded-full border-2 border-[#231942] bg-[#FFFBF2] px-1.5 py-1"
          >
            {moods.map((item) => {
              const active = mood === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMood(item.id)}
                  aria-label={`Switch to ${item.label} mood`}
                  aria-pressed={active}
                  title={`${item.label} mood`}
                  style={{ backgroundColor: item.swatch }}
                  className={`h-5 w-5 rounded-full border-2 border-[#231942] transition-transform sm:h-6 sm:w-6 ${
                    active ? 'scale-115 ring-2 ring-[#231942] ring-offset-1' : 'opacity-80 hover:opacity-100'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#231942] bg-[var(--primary)] text-[var(--primary-ink)] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="sticker mx-auto mt-2 max-w-6xl rounded-3xl bg-white p-3 md:hidden"
          >
            <ul className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-2xl border-2 border-[#231942] bg-[var(--primary-soft)] px-4 py-3 text-center text-sm font-extrabold text-[#231942]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={PORTFOLIO.profile.resumeUrl}
                  download="Anushka_Paul_Resume.pdf"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl border-2 border-[#231942] bg-[#C9F2EE] px-4 py-3 text-center text-sm font-extrabold text-[#231942]"
                >
                  <Download className="h-4 w-4" />
                  Download resume
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PORTFOLIO.contact.email}`}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-2xl border-2 border-[#231942] bg-[var(--primary)] px-4 py-3 text-center text-sm font-extrabold text-[var(--primary-ink)]"
                >
                  <Mail className="h-4 w-4" />
                  Email me
                </a>
              </li>
              <li className="col-span-2">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenResume();
                  }}
                  className="block w-full rounded-2xl border-2 border-[#231942] bg-white px-4 py-2.5 text-center text-xs font-extrabold text-[#231942]"
                >
                  Preview Resume PDF
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

