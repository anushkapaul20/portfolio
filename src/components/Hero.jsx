import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, Briefcase, Download, FileText, Github, GraduationCap, Linkedin, Mail, Sparkles } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';
import { useRole } from '../context/RoleContext';
import { Caricature } from './Caricature';
import { RoleSwitcher } from './RoleSwitcher';
import {
  BinaryBadgeDoodle,
  CodeTagDoodle,
  CurvedArrowDoodle,
  DaisyDoodle,
  HeartStickerDoodle,
  SparkleDoodle,
  SquiggleDoodle,
} from './Doodles';

export function Hero({ onOpenResume }) {
  const { profile, contact, caricatureFacts } = PORTFOLIO;
  const { role } = useRole();
  const [factIndex, setFactIndex] = useState(-1);
  const [waveTick, setWaveTick] = useState(0);

  const handleCaricatureClick = () => {
    setFactIndex((prev) => (prev + 1) % caricatureFacts.length);
    setWaveTick((prev) => prev + 1);
  };

  const currentFact = factIndex >= 0 ? caricatureFacts[factIndex] : null;

  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pt-8 pb-14 sm:px-6 sm:pt-14 sm:pb-20"
    >
      {/* Soft playful colour blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -left-16 -z-10 h-60 w-60 rounded-full bg-[#FFD93D]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-0 -z-10 h-64 w-64 rounded-full bg-[#2EC4B6]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 -z-10 h-48 w-48 rounded-full bg-[#FF6B6B]/20 blur-3xl"
      />

      {/* Floating playful doodles */}
      <SparkleDoodle
        className="doodle-bob pointer-events-none absolute top-4 left-4 hidden h-8 w-8 rotate-12 sm:block"
        color="#FF6B6B"
      />
      <CodeTagDoodle
        className="doodle-bob pointer-events-none absolute top-6 left-[46%] hidden h-9 w-12 -rotate-6 lg:block"
        color="#2EC4B6"
      />
      <BinaryBadgeDoodle
        className="doodle-bob pointer-events-none absolute right-4 bottom-8 hidden h-10 w-14 rotate-6 md:block"
        color="#E6DCFA"
      />
      <DaisyDoodle
        className="doodle-bob pointer-events-none absolute bottom-10 left-[44%] hidden h-8 w-8 lg:block"
        color="#FF8FAB"
      />
      <HeartStickerDoodle
        className="doodle-bob pointer-events-none absolute top-24 right-2 hidden h-6 w-6 rotate-12 xl:block"
        color="#FF6B6B"
      />

      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        {/* Left: Scannable recruiter info */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="text-left"
        >
          {/* Education + Open-to-internships sticker pills */}
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <div className="sticker-sm accent-sun-soft inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-extrabold text-[#231942] sm:text-sm">
              <Briefcase className="h-4 w-4 text-[#231942]" />
              <span>{profile.openToBadge}</span>
            </div>
            <div className="sticker-sm inline-flex flex-wrap items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold text-[#231942] sm:text-sm">
              <GraduationCap className="h-4 w-4 text-[#845EC2]" />
              <span>{profile.education.school}</span>
              <span className="text-[#433a63]">•</span>
              <span>{profile.education.period}</span>
            </div>
          </div>

          <h1 className="text-5xl leading-[1.03] font-bold tracking-tight text-[#231942] sm:text-6xl lg:text-7xl">
            Hi, I&apos;m{' '}
            <span className="relative inline-block">
              <span className="relative z-10">{profile.name}</span>
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-1 left-0 -z-0 h-4 -rotate-1 rounded-sm"
                style={{ backgroundColor: 'var(--primary)' }}
              />
            </span>
          </h1>

          <p className="mt-4 inline-block rounded-2xl border-2 border-[#231942] bg-[var(--tertiary-soft)] px-4 py-2 text-sm font-extrabold text-[#231942] sm:text-base">
            {profile.role}
          </p>

          <p className="mt-5 max-w-xl font-display text-2xl font-semibold text-[#231942] sm:text-3xl">
            &ldquo;{profile.tagline}&rdquo;
          </p>

          <p className="mt-3 max-w-xl text-base leading-relaxed font-semibold text-[#433a63] sm:text-lg">
            {profile.bio}
          </p>

          {/* Playful 3-mode Role Switcher */}
          <RoleSwitcher />

          {/* Primary CTAs */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="sticker-btn accent-primary inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 py-3 text-base font-extrabold"
            >
              <Mail className="h-4 w-4" />
              Email me
            </a>
            <a
              href={profile.resumeUrl}
              download="Anushka_Paul_Resume.pdf"
              aria-label="Download Anushka Paul resume PDF"
              className="sticker-btn accent-teal-soft inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold sm:text-base"
            >
              <Download className="h-4 w-4" />
              Download resume
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="sticker-btn inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-[#231942] sm:text-base"
            >
              <FileText className="h-4 w-4" />
              Preview
            </button>
            <a
              href="#projects"
              className="sticker-btn inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FFF2B2] px-5 py-3 text-sm font-extrabold text-[#231942] sm:text-base"
            >
              Projects
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </div>

          {/* Fast recruiter social links */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-sm font-bold">
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="sticker-sm inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[#231942] transition-transform hover:-translate-y-0.5"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="sticker-sm inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[#231942] transition-transform hover:-translate-y-0.5"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={contact.leetcode}
              target="_blank"
              rel="noreferrer"
              className="sticker-sm inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[#231942] transition-transform hover:-translate-y-0.5"
            >
              <Sparkles className="h-4 w-4" />
              LeetCode
            </a>
          </div>

          {/* Coursework strip */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold tracking-wider text-[#433a63] uppercase">
              Coursework:
            </span>
            {profile.education.coursework.map((course) => (
              <span
                key={course}
                className="rounded-full border-2 border-[#231942]/25 bg-white/80 px-3 py-1 text-xs font-bold text-[#231942]"
              >
                {course}
              </span>
            ))}
          </div>

          <SquiggleDoodle className="mt-6 h-5 w-28" color="var(--secondary)" />
        </motion.div>

        {/* Right: Interactive waving caricature */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center"
        >
          {/* Speech bubble above caricature */}
          <div className="relative mb-3 flex min-h-[76px] w-full max-w-sm items-end justify-center">
            <AnimatePresence mode="wait">
              {currentFact ? (
                <motion.div
                  key={factIndex}
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 10, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  className={`sticker relative rounded-3xl px-5 py-3 text-center accent-${currentFact.accent}-soft`}
                >
                  <p className="text-[11px] font-extrabold tracking-wider text-[#231942]/80 uppercase">
                    {currentFact.label} ({factIndex + 1}/{caricatureFacts.length})
                  </p>
                  <p className="font-display text-base font-bold text-[#231942] sm:text-lg">
                    {currentFact.text}
                  </p>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-r-[2.5px] border-b-[2.5px] border-[#231942] bg-inherit"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="prompt"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="sticker-sm relative flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#231942] sm:text-sm"
                >
                  <Sparkles className="h-4 w-4 text-[#FF6B6B]" />
                  Heyo! Tap me to say hi!
                  <CurvedArrowDoodle className="absolute -right-12 -bottom-6 hidden h-10 w-12 sm:block" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Clickable Caricature */}
          <button
            type="button"
            onClick={handleCaricatureClick}
            aria-label="Click Anushka's caricature to cycle through achievement fun facts"
            className="group relative rounded-full p-2 transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <Caricature
              variant="hero"
              key={waveTick > 0 ? 'waving' : 'idle'}
              isWavingBoost={waveTick > 0}
              imageSrc={profile.caricatureImage}
              role={role}
            />
          </button>

          <p className="mt-2 text-center text-xs font-bold text-[#433a63]">
            {role === 'sde'
              ? "SDE mode: headphones & laptop • Tap to say hi!"
              : role === 'aiml'
                ? "AI/ML mode: lab coat & robot buddy • Tap to say hi!"
                : "Follows your cursor • Tap to say hi!"}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

