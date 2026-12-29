import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

export function ResumeModal({ open, onClose }) {
  const resumeUrl = PORTFOLIO.profile.resumeUrl;

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231942]/55 p-3 backdrop-blur-xs sm:p-6"
        >
          <motion.div
            initial={{ scale: 0.92, y: 16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.94, y: 12, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="sticker-lg flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] bg-[#FFFBF2]"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-[#231942] bg-white px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#231942] bg-[#FFD93D]">
                  <FileText className="h-4 w-4 text-[#231942]" />
                </span>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-display text-lg font-bold text-[#231942] sm:text-xl"
                  >
                    {PORTFOLIO.profile.name} — Resume
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="sticker-sm inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-white px-3.5 text-xs font-extrabold text-[#231942] hover:bg-[var(--primary-soft)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>
                <a
                  href={resumeUrl}
                  download="Anushka_Paul_Resume.pdf"
                  className="sticker-sm accent-teal inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 text-xs font-extrabold"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="sticker-sm inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FF6B6B] text-[#231942]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Preview */}
            <div className="relative flex-1 bg-[#F1ECE1] p-2 sm:p-4">
              <iframe
                src={resumeUrl}
                title="Anushka Paul Resume PDF"
                className="h-[68vh] w-full rounded-2xl border-2 border-[#231942] bg-white sm:h-[74vh]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

