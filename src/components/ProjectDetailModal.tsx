import { ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { usePointer } from '../context/PointerContext';
import type { PortfolioItem } from '../data/types';
import { ArchitectureStrip } from './ArchitectureStrip';
import { ProjectInteractiveWalkthrough } from './ProjectInteractiveWalkthrough';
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

  useEffect(() => {
    if (!project) return;

    setCursorMode('default');
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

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
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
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
          <div
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/80 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            layoutId={prefersReducedMotion ? undefined : `card-${project.id}`}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.98, transition: { duration: 0.14 } }
            }
            className="relative z-10 max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-[16px] border border-line bg-surface p-5 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusBadge status={project.status} />
                {project.timeframe && (
                  <span className="font-mono-code text-xs text-muted">
                    {project.timeframe}
                  </span>
                )}
                {project.targetRelease && (
                  <span className="font-mono-code text-xs font-medium text-heading">
                    {project.targetRelease}
                  </span>
                )}
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project detail"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-line bg-charcoal text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <h3
              id="detail-modal-title"
              className="mt-4 text-2xl font-bold leading-tight text-heading sm:text-3xl"
            >
              {project.title}
            </h3>

            <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-ink/90">
              {project.summary}
            </p>

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-mono-code text-xs font-semibold text-accent">
                  // PROBLEM
                </h4>
                <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-ink/90 sm:text-base">
                  {project.problem}
                </p>
              </div>

              <div>
                <h4 className="font-mono-code text-xs font-semibold text-accent">
                  {project.status === 'In progress'
                    ? '// DESIGNED_TO_DO'
                    : '// WHAT_I_BUILT'}
                </h4>
                <ul className="mt-2 space-y-2">
                  {project.built.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex max-w-[65ch] items-start gap-2.5 text-sm leading-relaxed text-ink/90 sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-accent"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.architecture && <ArchitectureStrip diagram={project.architecture} />}

              <ProjectInteractiveWalkthrough projectId={project.id} />

              <div>
                <h4 className="font-mono-code text-xs font-semibold text-accent">
                  {project.status === 'In progress' ? '// PLANNED_STACK' : '// STACK'}
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-code rounded-[6px] border border-line bg-charcoal px-2.5 py-1 text-xs font-medium text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono-code text-xs font-semibold text-accent">
                  // OUTCOME
                </h4>
                <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-ink/90 sm:text-base">
                  {project.outcome}
                </p>
              </div>

              {project.links.length > 0 && (
                <div className="flex flex-wrap gap-3 border-t border-line pt-5">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-code inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-accent/60 bg-charcoal px-5 py-2.5 text-xs font-medium text-accent transition-colors hover:bg-accent-fill hover:text-accent-fg"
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
