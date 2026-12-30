import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { List, RotateCcw, Sparkles, Wand2 } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';
import { useRole } from '../context/RoleContext';
import { useQuest } from '../context/QuestContext';
import { playPopSound } from '../utils/sound';
import { DaisyDoodle, HeartStickerDoodle, SparkleDoodle } from './Doodles';
import { CollectibleStar } from './QuestHUD';

const SDE_PRIORITY_SKILLS = new Set([
  'C++',
  'Python',
  'JavaScript',
  'SQL',
  'DSA',
  'Operating Systems',
  'Distributed Systems Design',
  'Node.js',
  'Express.js',
  'React',
  'PostgreSQL',
  'Redis',
  'Docker',
  'unit testing',
  'fast-check',
]);

const AIML_PRIORITY_SKILLS = new Set([
  'Python',
  'PyTorch',
  'NLP',
  'Sentence Transformers',
  'FAISS',
  'Scikit-learn',
  'NumPy',
  'Pandas',
]);

const CATEGORY_ORDER_BY_ROLE = {
  sde: [
    'Languages',
    'Core CS',
    'Backend and Web',
    'Databases',
    'Tools and Testing',
    'Systems and Security',
    'ML and Data',
  ],
  aiml: [
    'ML and Data',
    'Languages',
    'Backend and Web',
    'Databases',
    'Core CS',
    'Tools and Testing',
    'Systems and Security',
  ],
};

export function SkillsBubbles() {
  const { role } = useRole();
  const { soundOn } = useQuest();
  const playgroundRef = useRef(null);
  const wasDraggedRef = useRef(false);
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('bubbles');
  const [poppedIds, setPoppedIds] = useState(() => new Set());
  const [burst, setBurst] = useState(null);

  const prioritySet =
    role === 'sde'
      ? SDE_PRIORITY_SKILLS
      : role === 'aiml'
        ? AIML_PRIORITY_SKILLS
        : null;

  const orderedGroups = useMemo(() => {
    const order = CATEGORY_ORDER_BY_ROLE[role];
    if (!order) return PORTFOLIO.skills;
    return [...PORTFOLIO.skills].sort(
      (a, b) => order.indexOf(a.category) - order.indexOf(b.category)
    );
  }, [role]);

  const allSkills = useMemo(() => {
    const list = [];
    orderedGroups.forEach((group) => {
      group.items.forEach((skill) => {
        list.push({
          id: `${group.category}-${skill}`,
          name: skill,
          category: group.category,
          color: group.color,
          isPriority: prioritySet ? prioritySet.has(skill) : false,
        });
      });
    });
    if (prioritySet) {
      return [
        ...list.filter((s) => s.isPriority),
        ...list.filter((s) => !s.isPriority),
      ];
    }
    return list;
  }, [orderedGroups, prioritySet]);

  const visibleSkills = useMemo(
    () =>
      selectedCategory === 'All'
        ? allSkills
        : allSkills.filter((item) => item.category === selectedCategory),
    [allSkills, selectedCategory]
  );

  const activeBubbles = visibleSkills.filter((item) => !poppedIds.has(item.id));
  const poppedCount = poppedIds.size;

  const handlePop = (skill) => {
    if (wasDraggedRef.current) {
      wasDraggedRef.current = false;
      return;
    }
    if (soundOn) playPopSound();
    setPoppedIds((prev) => {
      const next = new Set(prev);
      next.add(skill.id);
      return next;
    });
    setBurst({ id: `${skill.id}-${Date.now()}`, name: skill.name });
  };

  const handleReset = () => {
    setPoppedIds(new Set());
    setBurst(null);
  };

  return (
    <section
      id="skills"
      className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22"
    >
      <DaisyDoodle
        className="doodle-bob pointer-events-none absolute top-12 right-8 hidden h-9 w-9 md:block"
        color="#FFD93D"
      />
      <HeartStickerDoodle
        className="doodle-bob pointer-events-none absolute bottom-10 left-5 hidden h-7 w-7 -rotate-12 md:block"
        color="#FF8FAB"
      />
      <SparkleDoodle
        className="doodle-bob pointer-events-none absolute bottom-12 right-6 hidden h-7 w-7 rotate-12 md:block"
        color="#2EC4B6"
      />
      <CollectibleStar
        id="star-skills"
        label="Skills star"
        className="absolute top-12 right-4 sm:right-22"
      />

      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="sticker-sm accent-violet-soft mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wider uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            {role === 'sde'
              ? 'Skills • SDE First'
              : role === 'aiml'
                ? 'Skills • AI/ML First'
                : 'Skills'}
          </span>
          <h2 className="text-4xl font-bold text-[#231942] sm:text-5xl">
            My Toolbox
          </h2>
          <p className="mt-2 max-w-xl text-sm font-bold text-[#433a63]">
            {role === 'all'
              ? viewMode === 'bubbles'
                ? 'Drag the bubbles around or click/tap to pop them! Prefer scanning fast? Switch to Clean List.'
                : 'Every skill organized by category for quick scanning.'
              : `Starred (★) bubbles are highlighted for ${role === 'sde' ? 'SDE/SWE' : 'AI/ML'} roles — every skill stays visible!`}
          </p>
        </div>

        {/* View switcher + reset */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Skills view mode"
            className="sticker-sm inline-flex rounded-full bg-white p-1"
          >
            <button
              type="button"
              onClick={() => setViewMode('bubbles')}
              aria-pressed={viewMode === 'bubbles'}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-xs font-extrabold transition-colors ${
                viewMode === 'bubbles'
                  ? 'accent-primary'
                  : 'text-[#433a63] hover:text-[#231942]'
              }`}
            >
              <Wand2 className="h-3.5 w-3.5" />
              Bubbles
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-xs font-extrabold transition-colors ${
                viewMode === 'list'
                  ? 'accent-primary'
                  : 'text-[#433a63] hover:text-[#231942]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              Clean List
            </button>
          </div>

          {viewMode === 'bubbles' && poppedCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="sticker-sm inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-4 text-xs font-extrabold text-[#231942] hover:bg-[var(--sun-soft)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset ({poppedCount})
            </button>
          )}
        </div>
      </div>

      {/* Category filter pills */}
      <div
        role="group"
        aria-label="Filter skills by category"
        className="mb-6 flex flex-wrap gap-2"
      >
        {['All', ...orderedGroups.map((g) => g.category)].map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={active}
              className={`sticker-sm min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-transform ${
                active
                  ? 'accent-primary -translate-y-0.5'
                  : 'bg-white text-[#231942] hover:bg-[var(--primary-soft)]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Interactive Bubbles View */}
      {viewMode === 'bubbles' ? (
        <div
          ref={playgroundRef}
          className="sticker relative min-h-[250px] overflow-hidden rounded-3xl bg-white p-5 sm:p-8"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#433a63]">
            <span>
              {activeBubbles.length} bubble{activeBubbles.length === 1 ? '' : 's'}{' '}
              floating • Drag to toss, click/Enter to pop
            </span>
            <span aria-live="polite" className="font-mono font-bold text-[#231942]">
              {burst ? `Pop! (${burst.name})` : `Popped: ${poppedCount}`}
            </span>
          </div>

          {activeBubbles.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
              <p className="font-display text-2xl font-bold text-[#231942]">
                Whoa! You popped every bubble!
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="sticker-btn accent-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-sm font-extrabold"
              >
                <RotateCcw className="h-4 w-4" />
                Bring them back
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
              <AnimatePresence>
                {activeBubbles.map((skill, idx) => (
                  <motion.button
                    key={skill.id}
                    type="button"
                    layout={!prefersReduced}
                    drag={!prefersReduced}
                    dragConstraints={playgroundRef}
                    dragElastic={0.25}
                    onDragStart={() => {
                      wasDraggedRef.current = true;
                    }}
                    onDragEnd={() => {
                      window.setTimeout(() => {
                        wasDraggedRef.current = false;
                      }, 80);
                    }}
                    whileHover={
                      prefersReduced
                        ? undefined
                        : { scale: 1.09, rotate: idx % 2 === 0 ? -3 : 3 }
                    }
                    whileTap={{ scale: 0.9 }}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{
                      scale: 1,
                      opacity: prioritySet && !skill.isPriority ? 0.62 : 1,
                    }}
                    exit={{
                      scale: 1.45,
                      opacity: 0,
                      transition: { duration: 0.18 },
                    }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                    onClick={() => handlePop(skill)}
                    aria-label={`${skill.name} (${skill.category}). Click or press Enter to pop bubble.`}
                    className={`sticker-sm inline-flex min-h-[44px] cursor-grab items-center gap-1 rounded-full px-4 py-2 text-sm font-extrabold active:cursor-grabbing ${
                      skill.isPriority
                        ? role === 'sde'
                          ? 'accent-teal ring-2 ring-[#231942] ring-offset-1'
                          : 'accent-violet ring-2 ring-[#231942] ring-offset-1'
                        : `accent-${skill.color}-soft`
                    }`}
                  >
                    {skill.isPriority && <span aria-hidden="true">★</span>}
                    {skill.name}
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      ) : (
        /* Scannable Clean List View */
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {orderedGroups
            .filter(
              (group) =>
                selectedCategory === 'All' || group.category === selectedCategory
            )
            .map((group) => (
              <div
                key={group.category}
                className="sticker rounded-3xl bg-white p-5"
              >
                <h3
                  className={`mb-3 inline-block rounded-full border-2 border-[#231942] px-3 py-1 text-sm font-bold accent-${group.color}`}
                >
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const isPriority = prioritySet ? prioritySet.has(item) : false;
                    return (
                      <li
                        key={item}
                        className={`rounded-xl border-2 px-2.5 py-1 text-xs font-extrabold ${
                          isPriority
                            ? role === 'sde'
                              ? 'border-[#231942] bg-[#C9F2EE] text-[#231942]'
                              : 'border-[#231942] bg-[#E6DCFA] text-[#231942]'
                            : 'border-[#231942]/20 bg-[#FFFBF2] text-[#231942]'
                        }`}
                      >
                        {isPriority && <span aria-hidden="true">★ </span>}
                        {item}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
        </div>
      )}
    </section>
  );
}
