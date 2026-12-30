import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Compass } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';
import { Caricature } from './Caricature';
import { DroneAuthAnimation } from './DroneAuthAnimation';
import { BinaryBadgeDoodle, DaisyDoodle, TapeStrip, TerminalDoodle } from './Doodles';
import { CollectibleStar } from './QuestHUD';

const KIND_STYLES = {
  Education: 'accent-sun-soft',
  Research: 'accent-teal-soft',
  Project: 'accent-coral-soft',
};

export function RoadTripTimeline() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 70%', 'end 65%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    mass: 0.4,
  });

  const roadScaleY = useTransform(smoothProgress, [0, 1], [0.02, 1]);
  const avatarTop = useTransform(smoothProgress, [0, 1], ['2%', '96%']);

  return (
    <section
      id="roadtrip"
      ref={sectionRef}
      className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-22"
    >
      {/* Floating section doodles */}
      <TerminalDoodle className="doodle-bob pointer-events-none absolute top-14 right-6 hidden h-10 w-14 rotate-6 md:block" />
      <DaisyDoodle className="doodle-bob pointer-events-none absolute bottom-12 left-6 hidden h-9 w-9 md:block" color="#FF8FAB" />
      <BinaryBadgeDoodle className="doodle-bob pointer-events-none absolute top-1/2 right-4 hidden h-9 w-14 -rotate-6 lg:block" color="#FFD93D" />
      <CollectibleStar
        id="star-timeline"
        label="Timeline star"
        className="absolute top-8 right-4 sm:top-16 sm:right-24"
      />
      {/* Section Header */}
      <div className="mb-12 flex flex-col items-start gap-3 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="sticker-sm accent-primary-soft mb-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wider uppercase">
            <Compass className="h-3.5 w-3.5" />
            Road Trip Timeline
          </span>
          <h2 className="text-4xl font-bold text-[#231942] sm:text-5xl">
            Education &amp; Research Stops
          </h2>
        </div>
        <p className="max-w-sm text-sm font-bold text-[#433a63]">
          Scroll down to ride along from IIIT Naya Raipur through research labs,
          shipped builds, and what&apos;s next.
        </p>
      </div>

      {/* Road wrapper */}
      <div className="relative">
        {/* Track line (left-aligned on mobile, centered on desktop) */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-6 w-3 -translate-x-1/2 rounded-full border-2 border-[#231942] bg-[#E9E2D0] md:left-1/2"
        />
        {/* Filled progress road */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: prefersReduced ? 1 : roadScaleY, transformOrigin: 'top center' }}
          className="absolute top-0 bottom-0 left-6 w-3 -translate-x-1/2 rounded-full border-2 border-[#231942] bg-[var(--primary)] md:left-1/2"
        />
        {/* Dashed highway center line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2 bottom-2 left-6 w-0 -translate-x-1/2 border-l-2 border-dashed border-[#231942]/45 md:left-1/2"
        />

        {/* Mini caricature cruising along the road! */}
        <motion.div
          style={{ top: prefersReduced ? '4%' : avatarTop }}
          aria-hidden="true"
          className="pointer-events-none absolute left-6 z-20 -translate-x-1/2 -translate-y-1/2 md:left-1/2"
        >
          <Caricature
            variant="mini"
            className="h-12 w-12 bg-white sm:h-14 sm:w-14"
            imageSrc={PORTFOLIO.profile.caricatureImage}
          />
        </motion.div>

        {/* Stops */}
        <ol className="relative space-y-8 sm:space-y-10">
          {PORTFOLIO.timelineStops.map((stop, index) => {
            const isLeft = index % 2 === 0;
            const tilt = index % 2 === 0 ? 'md:-rotate-1' : 'md:rotate-1';

            return (
              <motion.li
                key={stop.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12"
              >
                {/* Connector node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-6 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-[2.5px] border-[#231942] md:left-1/2 accent-${stop.accent}`}
                />

                {/* Card positioned alternating left/right on md+ */}
                <div
                  className={`pl-14 md:pl-0 ${
                    isLeft
                      ? 'md:col-start-1 md:pr-8'
                      : 'md:col-start-2 md:pl-8'
                  }`}
                >
                  <article
                    className={`sticker sticker-hover relative rounded-3xl bg-white p-5 sm:p-6 ${tilt} hover:rotate-0`}
                  >
                    <TapeStrip className="absolute -top-2.5 left-6 -rotate-3" />

                    {/* Header row */}
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full border-2 border-[#231942] px-2.5 py-0.5 text-[11px] font-extrabold uppercase ${
                          KIND_STYLES[stop.kind] || 'accent-sun-soft'
                        }`}
                      >
                        {stop.kind}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#433a63]">
                        {stop.date}
                      </span>
                    </div>

                    <h3 className="flex items-center gap-2 text-xl font-bold text-[#231942] sm:text-2xl">
                      <span aria-hidden="true">{stop.emoji}</span>
                      <span>{stop.title}</span>
                    </h3>
                    <p className="mt-0.5 text-sm font-extrabold text-[#433a63]">
                      {stop.subtitle}
                    </p>

                    {/* Body (CMU stop strictly shows ONLY the single required line) */}
                    <p className="mt-2.5 text-sm leading-relaxed font-semibold text-[#231942] sm:text-[15px]">
                      {stop.description}
                    </p>

                    {/* IIIT-H Drone Auth Animation */}
                    {stop.hasDronePreview && <DroneAuthAnimation />}
                  </article>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

