import { motion } from 'framer-motion';
import { Award, BookOpen, Code2, ExternalLink, FlaskConical, Globe2, Trophy } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';
import { useRole } from '../context/RoleContext';
import { DaisyDoodle, StarBurstDoodle } from './Doodles';
import { CollectibleStar } from './QuestHUD';
import { TiltCard } from './TiltCard';

const ICONS = {
  dsa: Code2,
  'big-code': Globe2,
  'flipkart-grid': Trophy,
  ntse: Award,
};

const ORDER_BY_ROLE = {
  all: ['dsa', 'big-code', 'flipkart-grid', 'ntse'],
  sde: ['dsa', 'flipkart-grid', 'big-code', 'ntse'],
  aiml: ['dsa', 'big-code', 'flipkart-grid', 'ntse'],
};

const HIGHLIGHTED_BY_ROLE = {
  all: new Set(),
  sde: new Set(['dsa', 'flipkart-grid', 'big-code']),
  aiml: new Set(),
};

export function AchievementsSection() {
  const { role } = useRole();
  const order = ORDER_BY_ROLE[role] || ORDER_BY_ROLE.all;
  const highlighted = HIGHLIGHTED_BY_ROLE[role] || HIGHLIGHTED_BY_ROLE.all;

  const sorted = [...PORTFOLIO.achievements].sort(
    (a, b) => order.indexOf(a.id) - order.indexOf(b.id)
  );

  return (
    <section
      id="achievements"
      className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22"
    >
      <StarBurstDoodle
        className="doodle-bob pointer-events-none absolute top-12 right-6 hidden h-12 w-12 rotate-12 md:block"
        color="#FFD93D"
      />
      <DaisyDoodle
        className="doodle-bob pointer-events-none absolute bottom-4 left-3 hidden h-8 w-8 md:block"
        color="#2EC4B6"
      />
      <CollectibleStar
        id="star-achievements"
        label="Achievements star"
        className="absolute top-14 right-4 sm:right-22"
      />

      <div className="mb-10">
        <span className="sticker-sm accent-sun-soft mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wider uppercase">
          <Trophy className="h-3.5 w-3.5" />
          Achievements
        </span>
        <h2 className="text-4xl font-bold text-[#231942] sm:text-5xl">
          Sticker Wall of Wins
        </h2>
      </div>

      {/* Extra AI/ML mode highlight banner (strictly factual) */}
      {role === 'aiml' && (
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="sticker accent-teal-soft flex items-start gap-3 rounded-3xl p-5 ring-2 ring-[#231942]">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border-2 border-[#231942] bg-[#2EC4B6]">
              <BookOpen className="h-5 w-5 text-[#231942]" />
            </span>
            <div>
              <p className="text-xs font-extrabold tracking-wider text-[#231942]/80 uppercase">
                ★ AI/ML Highlight
              </p>
              <p className="font-display text-xl font-bold text-[#231942]">
                Semantic search over 1,500+ papers
              </p>
              <p className="text-xs font-semibold text-[#433a63] sm:text-sm">
                10 ArXiv domains with Sentence Transformers, FAISS, and Streamlit.
              </p>
            </div>
          </div>

          <div className="sticker accent-violet-soft flex items-start gap-3 rounded-3xl p-5 ring-2 ring-[#231942]">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border-2 border-[#231942] bg-[#845EC2]">
              <FlaskConical className="h-5 w-5 text-white" />
            </span>
            <div>
              <p className="text-xs font-extrabold tracking-wider text-[#231942]/80 uppercase">
                ★ AI/ML Highlight
              </p>
              <p className="font-display text-xl font-bold text-[#231942]">
                Research internship experience
              </p>
              <p className="text-xs font-semibold text-[#433a63] sm:text-sm">
                IIIT Hyderabad (May–Jul 2026) &amp; Carnegie Mellon University (Nov 2026 – present).
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {sorted.map((item, idx) => {
          const Icon = ICONS[item.id] || Award;
          const isHighlighted = highlighted.has(item.id);
          const tilt =
            idx % 2 === 0 ? 'sm:-rotate-[1.2deg]' : 'sm:rotate-[1.2deg]';

          return (
            <TiltCard key={item.id} className="h-full">
              <motion.article
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`sticker sticker-hover flex h-full flex-col justify-between rounded-3xl p-5 accent-${item.accent}-soft ${tilt} hover:rotate-0 ${
                  isHighlighted ? 'ring-3 ring-[#231942] ring-offset-2 ring-offset-[#FFF1F2]' : ''
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-[#231942] accent-${item.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border-2 border-[#231942] bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#231942]">
                      {isHighlighted ? '★ SDE' : item.badge}
                    </span>
                  </div>

                  <p className="font-display text-2xl leading-tight font-bold text-[#231942] sm:text-3xl">
                    {item.stat}
                  </p>
                  <h3 className="mt-1 text-sm font-extrabold text-[#231942] sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-[#433a63] sm:text-sm">
                    {item.detail}
                  </p>
                </div>

                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#231942] underline decoration-2 underline-offset-4 hover:opacity-75"
                  >
                    View LeetCode
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </motion.article>
            </TiltCard>
          );
        })}
      </div>
    </section>
  );
}
