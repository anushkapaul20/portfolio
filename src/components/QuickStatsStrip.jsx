import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, Code2, FlaskConical, Zap } from 'lucide-react';
import { useRole } from '../context/RoleContext';
import { DaisyDoodle, LightningDoodle } from './Doodles';
import { TiltCard } from './TiltCard';

const STATS = {
  dsa: {
    id: 'dsa',
    value: '300+',
    label: 'DSA Problems Solved',
    sub: 'Consistent problem solving',
    href: '#achievements',
    accent: 'sun',
    icon: Code2,
  },
  papers: {
    id: 'papers',
    value: '1,500+',
    label: 'ArXiv Papers Indexed',
    sub: 'Semantic search • 10 domains',
    href: '#projects',
    accent: 'teal',
    icon: BookOpen,
  },
  research: {
    id: 'research',
    value: '2',
    label: 'Research Internships',
    sub: 'IIIT Hyderabad & CMU',
    href: '#roadtrip',
    accent: 'violet',
    icon: FlaskConical,
  },
  tests: {
    id: 'tests',
    value: '105',
    label: 'Unit Tests Written',
    sub: 'SeBAC-IoD • IIIT Hyderabad',
    href: '#roadtrip',
    accent: 'coral',
    icon: CheckCircle2,
  },
  speed: {
    id: 'speed',
    value: '5.7 ms',
    label: 'Per-Drone Auth Time',
    sub: 'Down from ~11 ms w/ batching',
    href: '#roadtrip',
    accent: 'violet',
    icon: Zap,
  },
};

const ORDER_BY_ROLE = {
  all: ['dsa', 'papers', 'tests', 'speed'],
  sde: ['dsa', 'tests', 'speed', 'papers'],
  aiml: ['papers', 'research', 'dsa', 'tests'],
};

const FEATURED_BY_ROLE = {
  all: new Set(),
  sde: new Set(['dsa', 'tests', 'speed']),
  aiml: new Set(['papers', 'research']),
};

export function QuickStatsStrip() {
  const { role } = useRole();
  const ordered = (ORDER_BY_ROLE[role] || ORDER_BY_ROLE.all).map((id) => STATS[id]);
  const featured = FEATURED_BY_ROLE[role] || FEATURED_BY_ROLE.all;

  return (
    <section
      aria-label="At a glance highlights"
      className="relative mx-auto max-w-6xl px-4 pt-10 pb-4 sm:px-6 sm:pt-12"
    >
      <DaisyDoodle
        className="doodle-bob pointer-events-none absolute top-4 left-2 hidden h-8 w-8 lg:block"
        color="#FF8FAB"
      />
      <LightningDoodle
        className="doodle-bob pointer-events-none absolute top-4 right-2 hidden h-9 w-7 lg:block"
        color="#FFD93D"
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="sticker-sm accent-sun-soft inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wider uppercase">
          {role === 'sde'
            ? 'SDE Highlights'
            : role === 'aiml'
              ? 'AI/ML Highlights'
              : 'At a Glance'}
        </span>
        <span className="text-xs font-bold text-[#433a63]">
          Tap any stat to jump there ↓
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
        {ordered.map((stat, idx) => {
          const Icon = stat.icon;
          const isFeatured = featured.has(stat.id);
          const tilt = idx % 2 === 0 ? 'sm:-rotate-[1deg]' : 'sm:rotate-[1deg]';
          return (
            <TiltCard key={stat.id} className="h-full">
              <motion.a
                layout
                href={stat.href}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={`sticker sticker-hover group flex h-full flex-col justify-between rounded-3xl p-4 sm:p-5 accent-${stat.accent}-soft ${tilt} hover:rotate-0 ${
                  isFeatured ? 'ring-3 ring-[#231942] ring-offset-2 ring-offset-[#FFFBF2]' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#231942] accent-${stat.accent}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  {isFeatured ? (
                    <span className="rounded-full border-2 border-[#231942] bg-white px-2 py-0.5 text-[10px] font-extrabold text-[#231942]">
                      ★ {role === 'sde' ? 'SDE' : 'AI/ML'}
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="text-sm font-extrabold text-[#231942]/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  )}
                </div>
                <div className="mt-3">
                  <p className="font-display text-2xl leading-none font-bold text-[#231942] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-[#231942] sm:text-sm">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#433a63]">
                    {stat.sub}
                  </p>
                </div>
              </motion.a>
            </TiltCard>
          );
        })}
      </div>
    </section>
  );
}
