import { motion } from 'framer-motion';
import { ArrowDownRight, Cpu, FlaskConical, Rocket } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';
import { useRole } from '../context/RoleContext';
import { ProjectFlipCard } from './ProjectFlipCard';
import { CodeTagDoodle, LightningDoodle } from './Doodles';
import { CollectibleStar } from './QuestHUD';

function SpotlightResearchCard({ item, badgeText, accent }) {
  const isCmu = item.id === 'cmu';
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={`sticker flex h-full min-h-[390px] flex-col justify-between rounded-3xl p-5 sm:p-6 accent-${accent}-soft ring-3 ring-[#231942] ring-offset-2 ring-offset-[#FFF7DC]`}
    >
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full border-2 border-[#231942] px-3 py-0.5 text-xs font-extrabold accent-${accent}`}
          >
            {isCmu ? (
              <FlaskConical className="h-3.5 w-3.5" />
            ) : (
              <Cpu className="h-3.5 w-3.5" />
            )}
            {badgeText}
          </span>
          <span className="font-mono text-xs font-semibold text-[#231942]/80">
            {item.period}
          </span>
        </div>

        <h3 className="text-2xl leading-tight font-bold text-[#231942]">
          {item.org}
        </h3>
        <p className="mt-1 text-sm font-extrabold text-[#433a63]">
          {item.role}
        </p>

        {/* Strict confidentiality: CMU displays ONLY the single approved line. */}
        <p className="mt-4 text-sm leading-relaxed font-bold text-[#231942] sm:text-base">
          {item.summary}
        </p>

        {!isCmu && item.metrics && (
          <div className="mt-5 grid grid-cols-3 gap-2">
            {item.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border-2 border-[#231942] bg-white p-2.5 text-center"
              >
                <p className="font-mono text-sm font-bold text-[#231942]">
                  {metric.value}
                </p>
                <p className="text-[10px] font-bold text-[#433a63]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between border-t-2 border-dashed border-[#231942]/25 pt-4">
        <a
          href="#roadtrip"
          className="sticker-sm inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold text-[#231942] hover:bg-[var(--primary-soft)]"
        >
          {isCmu ? 'See on timeline' : 'See drone animation'}
          <ArrowDownRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const { role } = useRole();

  const shortly = PORTFOLIO.projects.find((p) => p.id === 'shortly');
  const paperRec = PORTFOLIO.projects.find((p) => p.id === 'paper-rec');
  const wearCheck = PORTFOLIO.projects.find((p) => p.id === 'wearcheck');
  const iiith = PORTFOLIO.research.find((r) => r.id === 'iiith');
  const cmu = PORTFOLIO.research.find((r) => r.id === 'cmu');

  const items =
    role === 'sde'
      ? [
          { type: 'project', data: shortly, featured: true, badge: '★ SDE Lead' },
          { type: 'research', data: iiith, badge: '★ SDE Protocol', accent: 'teal' },
          { type: 'project', data: paperRec, featured: false },
          { type: 'project', data: wearCheck, featured: false },
        ]
      : role === 'aiml'
        ? [
            { type: 'research', data: cmu, badge: '★ AI/ML Research', accent: 'violet' },
            { type: 'project', data: paperRec, featured: true, badge: '★ AI/ML Lead' },
            { type: 'project', data: wearCheck, featured: true, badge: 'In progress' },
            { type: 'project', data: shortly, featured: false },
          ]
        : [
            { type: 'project', data: shortly, featured: false },
            { type: 'project', data: paperRec, featured: false },
            { type: 'project', data: wearCheck, featured: false },
          ];

  return (
    <section
      id="projects"
      className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22"
    >
      <CodeTagDoodle
        className="doodle-bob pointer-events-none absolute top-10 right-6 hidden h-10 w-14 rotate-6 md:block"
        color="#FF6B6B"
      />
      <LightningDoodle
        className="doodle-bob pointer-events-none absolute bottom-8 left-4 hidden h-9 w-7 -rotate-12 md:block"
        color="#2EC4B6"
      />
      <CollectibleStar
        id="star-projects"
        label="Projects star"
        className="absolute top-12 right-4 sm:right-24"
      />

      <div className="mb-10 flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="sticker-sm accent-coral-soft mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wider uppercase">
            <Rocket className="h-3.5 w-3.5" />
            {role === 'sde'
              ? 'Featured for SDE'
              : role === 'aiml'
                ? 'Featured for AI/ML'
                : 'Projects'}
          </span>
          <h2 className="text-4xl font-bold text-[#231942] sm:text-5xl">
            {role === 'sde'
              ? 'Systems & Backend Builds'
              : role === 'aiml'
                ? 'Research & ML Builds'
                : "Things I've Built"}
          </h2>
        </div>
        <p className="max-w-sm text-sm font-bold text-[#433a63]">
          {role === 'all'
            ? 'Tap or press Flip on any sticker card to peek under the hood.'
            : 'Reordered for this role — nothing hidden! Switch modes anytime.'}
        </p>
      </div>

      <div
        className={`grid gap-6 md:grid-cols-2 ${
          items.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
        }`}
      >
        {items.map((entry, idx) =>
          entry.type === 'research' ? (
            <SpotlightResearchCard
              key={entry.data.id}
              item={entry.data}
              badgeText={entry.badge}
              accent={entry.accent}
            />
          ) : (
            <div
              key={entry.data.id}
              className={
                entry.featured
                  ? 'rounded-3xl ring-3 ring-[#231942] ring-offset-4 ring-offset-[#FFF7DC]'
                  : ''
              }
            >
              <ProjectFlipCard project={entry.data} index={idx} />
            </div>
          )
        )}
      </div>
    </section>
  );
}
