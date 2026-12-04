import { ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { usePointer } from '../context/PointerContext';
import type { PortfolioItem } from '../data/types';
import { ArchitectureStrip } from './ArchitectureStrip';
import { StatusBadge } from './StatusBadge';

interface ProjectDetailModalProps {
  project: PortfolioItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const { prefersReducedMotion, setCursorMode } = usePointer();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Capture triggering element, lock body scroll, focus close button, and trap Tab focus
  useEffect(() => {
    if (!project) return;

    setCursorMode('default');
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button on open
    requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [project, onClose, setCursorMode]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.14 } }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
        >
          {/* Backdrop */}
          <div
            onClick={onClose}
            className="fixed inset-0 bg-[#0F1222]/80 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Detail panel */}
          <motion.div
            ref={dialogRef}
            layoutId={prefersReducedMotion ? undefined : `card-${project.id}`}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98, transition: { duration: 0.14 } }
            }
            className="relative z-10 max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-[20px] border border-[#2A3052] bg-[#171B33] p-5 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusBadge status={project.status} />
                {project.timeframe && (
                  <span className="text-xs text-[#9AA1C4]">{project.timeframe}</span>
                )}
                {project.targetRelease && (
                  <span className="text-xs font-medium text-[#FFB86B]">
                    {project.targetRelease}
                  </span>
                )}
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project detail"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#2A3052] bg-[#0F1222] text-[#E8EAF6] transition-colors hover:border-[#8B7CFF] hover:text-[#FFB86B]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <h3
              id="detail-modal-title"
              className="mt-4 text-2xl font-bold leading-tight text-[#E8EAF6] sm:text-3xl"
            >
              {project.title}
            </h3>

            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-[#E8EAF6]/90">
              {project.summary}
            </p>

            <div className="mt-6 space-y-6">
              {/* Problem */}
              <div>
                <h4 className="text-sm font-semibold text-[#9AA1C4]">Problem</h4>
                <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-[#E8EAF6]/90 sm:text-base">
                  {project.problem}
                </p>
              </div>

              {/* Built / Designed to do */}
              <div>
                <h4 className="text-sm font-semibold text-[#9AA1C4]">
                  {project.status === 'In progress'
                    ? 'What it is designed to do'
                    : 'What I built'}
                </h4>
                <ul className="mt-2 space-y-2">
                  {project.built.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex max-w-[65ch] items-start gap-2.5 text-sm leading-relaxed text-[#E8EAF6]/90 sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B7CFF]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Architecture Strip (MovieVerse / LedgerFlow) */}
              {project.architecture && <ArchitectureStrip diagram={project.architecture} />}

              {/* Stack */}
              <div>
                <h4 className="text-sm font-semibold text-[#9AA1C4]">
                  {project.status === 'In progress' ? 'Planned stack' : 'Stack'}
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[8px] border border-[#2A3052] bg-[#0F1222] px-2.5 py-1 text-xs font-medium text-[#E8EAF6]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Outcome */}
              <div>
                <h4 className="text-sm font-semibold text-[#9AA1C4]">Outcome</h4>
                <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-[#E8EAF6]/90 sm:text-base">
                  {project.outcome}
                </p>
              </div>

              {/* Links */}
              {project.links.length > 0 && (
                <div className="flex flex-wrap gap-3 border-t border-[#2A3052] pt-5">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#8B7CFF]/60 bg-[#0F1222] px-5 py-2.5 text-sm font-medium text-[#E8EAF6] transition-colors hover:border-[#FFB86B] hover:text-[#FFB86B]"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
