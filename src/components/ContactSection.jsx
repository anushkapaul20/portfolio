import { useState } from 'react';
import { Check, Code2, Copy, Download, FileText, Github, Linkedin, Mail, PartyPopper } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';
import { fireConfetti } from '../utils/confetti';
import { DaisyDoodle, HeartStickerDoodle, SmileBadgeDoodle, SparkleDoodle } from './Doodles';

export function ContactSection({ onSparkleClick, onOpenResume }) {
  const { contact, profile } = PORTFOLIO;
  const [copied, setCopied] = useState(false);
  const [highFiveCount, setHighFiveCount] = useState(0);

  const triggerConfettiAtButton = (event) => {
    if (!event?.currentTarget) {
      fireConfetti();
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    fireConfetti({
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
    });
  };

  const handleCopyEmail = async (event) => {
    triggerConfettiAtButton(event);
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleHighFive = (event) => {
    setHighFiveCount((c) => c + 1);
    triggerConfettiAtButton(event);
  };

  const socialLinks = [
    {
      label: 'LinkedIn',
      href: contact.linkedin,
      icon: Linkedin,
      accent: 'teal-soft',
    },
    {
      label: 'GitHub',
      href: contact.github,
      icon: Github,
      accent: 'sun-soft',
    },
    {
      label: 'LeetCode',
      href: contact.leetcode,
      icon: Code2,
      accent: 'coral-soft',
    },
  ];

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24"
    >
      <div className="sticker-lg relative overflow-hidden rounded-[2rem] bg-white p-6 sm:p-10 lg:p-12">
        <SparkleDoodle
          className="doodle-bob pointer-events-none absolute top-6 right-6 hidden h-10 w-10 rotate-12 sm:block"
          color="#FFD93D"
        />
        <DaisyDoodle
          className="doodle-bob pointer-events-none absolute right-10 bottom-5 hidden h-8 w-8 sm:block"
          color="#FF8FAB"
        />
        <HeartStickerDoodle
          className="doodle-bob pointer-events-none absolute bottom-6 left-6 hidden h-6 w-6 -rotate-12 sm:block"
          color="#2EC4B6"
        />

        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <span className="sticker-sm accent-teal-soft mb-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wider uppercase">
              <Mail className="h-3.5 w-3.5" />
              Say Hello
            </span>
            <h2 className="text-4xl font-bold text-[#231942] sm:text-5xl">
              Let&apos;s build something cheerful!
            </h2>
            <p className="mt-3 max-w-lg text-base font-semibold text-[#433a63]">
              Reach out by email or connect on LinkedIn, GitHub, or LeetCode.
            </p>

            {/* Email actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${contact.email}`}
                onClick={triggerConfettiAtButton}
                className="sticker-btn accent-primary inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold sm:text-base"
              >
                <Mail className="h-4 w-4" />
                {contact.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="sticker-btn inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-[#231942]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#2EC4B6]" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy Email
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="sticker-btn accent-violet-soft inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold"
              >
                <FileText className="h-4 w-4" />
                View Resume
              </button>

              <a
                href={profile.resumeUrl}
                download="Anushka_Paul_Resume.pdf"
                className="sticker-btn accent-sun-soft inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </a>
            </div>

            <div aria-live="polite" className="mt-2 min-h-[20px] text-xs font-bold text-[#231942]">
              {copied && 'Email copied to clipboard — confetti launched!'}
            </div>
          </div>

          {/* Social links + confetti high five */}
          <div className="flex flex-col gap-3">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`sticker-btn flex min-h-[52px] items-center justify-between rounded-2xl px-5 py-3 text-sm font-extrabold accent-${item.accent}`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className="h-5 w-5" />
                    {item.label}
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              );
            })}

            <button
              type="button"
              onClick={handleHighFive}
              className="sticker-btn inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#231942] px-5 py-3 text-sm font-extrabold text-[#FFD93D]"
            >
              <PartyPopper className="h-5 w-5" />
              {highFiveCount === 0
                ? 'Send a confetti high-five!'
                : `High-fived ×${highFiveCount}!`}
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-10 flex flex-col items-center justify-between gap-3 text-center text-xs font-bold text-[#433a63] sm:flex-row sm:text-left">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onSparkleClick}
            title="Click 5 times for an easter egg!"
            aria-label="Trigger footer smile easter egg counter"
            className="rounded-full transition-transform hover:rotate-12 hover:scale-110"
          >
            <SmileBadgeDoodle className="h-7 w-7" />
          </button>
          <span>
            {profile.name} • {profile.education.school} ({profile.education.period})
          </span>
        </div>
        <span>
          &ldquo;{profile.tagline}&rdquo;
        </span>
      </footer>
    </section>
  );
}

