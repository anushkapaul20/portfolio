import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ExternalLink, Github, RotateCw } from 'lucide-react';

export function ProjectFlipCard({ project, index }) {
  const [flipped, setFlipped] = useState(false);
  const prefersReduced = useReducedMotion();

  const tiltClass =
    index === 0
      ? 'lg:-rotate-1'
      : index === 1
        ? 'lg:rotate-[0.8deg]'
        : 'lg:-rotate-[0.8deg]';

  const handleToggle = () => setFlipped((prev) => !prev);

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleToggle();
    }
  };

  return (
    <div className={`flip-scene h-full ${tiltClass} transition-transform hover:rotate-0`}>
      <div
        className={`flip-card relative grid h-full min-h-[390px] w-full ${
          flipped ? 'is-flipped' : ''
        }`}
      >
        {/* FRONT FACE */}
        <article
          aria-hidden={flipped}
          className={`flip-face sticker col-start-1 row-start-1 flex h-full w-full flex-col justify-between rounded-3xl bg-white p-5 sm:p-6 ${
            flipped ? 'pointer-events-none' : ''
          } ${flipped && prefersReduced ? 'hidden' : ''}`}
        >
          <div>
            {/* Status + period */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded-full border-2 border-[#231942] px-3 py-0.5 text-xs font-extrabold accent-${project.accent}`}
              >
                {project.status}
              </span>
              <span className="font-mono text-xs font-semibold text-[#433a63]">
                {project.period}
              </span>
            </div>

            <h3 className="text-2xl leading-tight font-bold text-[#231942]">
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-extrabold text-[#433a63]">
              {project.subtitle}
            </p>

            <p className="mt-3 text-sm leading-relaxed font-semibold text-[#231942]">
              {project.shortSummary}
            </p>

            {/* Stack chips */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border-2 border-[#231942]/20 bg-[#FFFBF2] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#231942]"
                >
                  {tech}
                </span>
              ))}
              {project.stack.length > 5 && (
                <span className="rounded-lg border-2 border-[#231942]/20 bg-[#FFFBF2] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#433a63]">
                  +{project.stack.length - 5}
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t-2 border-dashed border-[#231942]/20 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="sticker-sm inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-[#231942] hover:bg-[var(--primary-soft)]"
              >
                <Github className="h-3.5 w-3.5" />
                Code
              </a>
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="sticker-sm accent-teal inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-extrabold"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Demo
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={handleToggle}
              onKeyDown={handleKeyDown}
              aria-label={`Flip card to see details for ${project.title}`}
              className="sticker-sm accent-primary inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold"
            >
              <RotateCw className="h-3.5 w-3.5" />
              Flip
            </button>
          </div>
        </article>

        {/* BACK FACE */}
        <article
          aria-hidden={!flipped}
          className={`flip-face flip-face-back sticker col-start-1 row-start-1 flex h-full w-full flex-col justify-between rounded-3xl p-5 sm:p-6 accent-${project.accent}-soft ${
            !flipped ? 'pointer-events-none' : ''
          } ${!flipped && prefersReduced ? 'hidden' : ''}`}
        >
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold tracking-wider text-[#231942]/80 uppercase">
                Under the hood
              </span>
              <span className="font-mono text-xs font-semibold text-[#231942]/80">
                {project.period}
              </span>
            </div>

            <h3 className="text-xl font-bold text-[#231942]">
              {project.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed font-bold text-[#231942]">
              {project.details}
            </p>

            <ul className="mt-3.5 space-y-1.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs font-extrabold text-[#231942] sm:text-sm"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full border border-[#231942] bg-white"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border-2 border-[#231942] bg-white px-2 py-0.5 font-mono text-[11px] font-bold text-[#231942]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-dashed border-[#231942]/30 pt-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="sticker-sm inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#231942]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub Repo
            </a>
            <button
              type="button"
              onClick={handleToggle}
              onKeyDown={handleKeyDown}
              aria-label={`Flip back to summary for ${project.title}`}
              className="sticker-sm inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#231942]"
            >
              <RotateCw className="h-3.5 w-3.5" />
              Back
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

