import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircleHeart, Sparkles } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';
import { Caricature } from './Caricature';
import { CodeTagDoodle, HeartStickerDoodle } from './Doodles';

const QUESTIONS = [
  {
    id: 'edu',
    prompt: 'What are you studying?',
    accent: 'sun',
    answer: `${PORTFOLIO.profile.education.degree} at ${PORTFOLIO.profile.education.school} (${PORTFOLIO.profile.education.period}). Coursework: ${PORTFOLIO.profile.education.coursework.join(', ')}.`,
  },
  {
    id: 'research',
    prompt: 'What research have you done?',
    accent: 'teal',
    answer:
      '1) Summer Research Intern at IIIT Hyderabad (May–Jul 2026): implemented SeBAC-IoD (IEEE TVT 2026) in Python with a Raspberry Pi prototype (~11 ms → 5.7 ms per-drone auth with batching, 105 unit tests). 2) Research Intern at Carnegie Mellon University with a PhD researcher (Nov 2026 – present): Self-supervised denoising and multi-image fusion for MRI.',
  },
  {
    id: 'stack',
    prompt: 'What is your tech stack?',
    accent: 'coral',
    answer: PORTFOLIO.skills
      .map((group) => `${group.category}: ${group.items.join(', ')}`)
      .join(' • '),
  },
  {
    id: 'wins',
    prompt: 'Any standout achievements?',
    accent: 'violet',
    answer:
      "300+ DSA problems solved; top 15,000 globally in Google's The Big Code Challenge; National Semi-Finalist, Flipkart GRiD 8.0 (2026); NTSE Scholar, State Rank 5.",
  },
  {
    id: 'contact',
    prompt: 'How can I reach you?',
    accent: 'sun',
    answer: `Email me at ${PORTFOLIO.contact.email}, or find me on LinkedIn, GitHub, and LeetCode in the Contact section right below!`,
  },
];

export function QuickQA() {
  const [activeId, setActiveId] = useState(QUESTIONS[0].id);
  const current = QUESTIONS.find((q) => q.id === activeId) || QUESTIONS[0];

  return (
    <section
      id="ask"
      aria-labelledby="quick-qa-heading"
      className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <CodeTagDoodle
        className="doodle-bob pointer-events-none absolute top-8 right-6 hidden h-10 w-14 rotate-6 md:block"
        color="#2EC4B6"
      />
      <HeartStickerDoodle
        className="doodle-bob pointer-events-none absolute bottom-10 left-4 hidden h-7 w-7 -rotate-12 md:block"
        color="#FF6B6B"
      />

      <div className="sticker-lg rounded-[2rem] bg-white p-6 sm:p-8 lg:p-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="sticker-sm accent-coral-soft mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wider uppercase">
              <MessageCircleHeart className="h-3.5 w-3.5" />
              Ask My Portfolio
            </span>
            <h2
              id="quick-qa-heading"
              className="text-3xl font-bold text-[#231942] sm:text-4xl"
            >
              Quick Answers for Recruiters
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-dashed border-[#231942]/35 bg-[#FFFBF2] px-3 py-1 text-xs font-bold text-[#433a63]">
            <Sparkles className="h-3.5 w-3.5 text-[#FF6B6B]" />
            Click a question pill
          </span>
        </div>

        {/* Question Pills */}
        <div
          role="tablist"
          aria-label="Quick portfolio questions"
          className="flex flex-wrap gap-2.5"
        >
          {QUESTIONS.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(item.id)}
                className={`sticker-sm min-h-[42px] rounded-full px-4 py-2 text-xs font-extrabold transition-transform sm:text-sm ${
                  active
                    ? `accent-${item.accent} -translate-y-0.5`
                    : 'bg-[#FFFBF2] text-[#231942] hover:bg-[var(--primary-soft)]'
                }`}
              >
                {item.prompt}
              </button>
            );
          })}
        </div>

        {/* Answer speech bubble */}
        <div className="mt-6 flex items-start gap-3 sm:items-center sm:gap-4">
          <Caricature
            variant="mini"
            className="hidden h-14 w-14 shrink-0 sm:inline-flex"
            imageSrc={PORTFOLIO.profile.caricatureImage}
          />

          <div className="relative flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                role="tabpanel"
                aria-live="polite"
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                className={`sticker rounded-3xl p-4 sm:p-5 accent-${current.accent}-soft`}
              >
                <p className="text-[11px] font-extrabold tracking-wider text-[#231942]/75 uppercase">
                  {current.prompt}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed font-bold text-[#231942] sm:text-base">
                  {current.answer}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

