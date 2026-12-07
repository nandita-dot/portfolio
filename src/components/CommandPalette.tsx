import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import type { PortfolioItem } from '../data/types';
import type { PortfolioSectionId } from '../hooks/useActiveSection';

interface CommandEntry {
  id: string;
  command: string;
  label: string;
  hint: string;
  keywords: string;
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onJumpSection: (id: PortfolioSectionId) => void;
  onSelectProject: (item: PortfolioItem) => void;
  onReplayIntro?: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onJumpSection,
  onSelectProject,
  onReplayIntro,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [inlineOutput, setInlineOutput] = useState<{
    title: string;
    lines: string[];
  } | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const publicProjects = useMemo(
    () => projects.filter((p) => p.visibility === 'public'),
    [],
  );

  const backendProjects = useMemo(
    () => publicProjects.filter((p) => p.cluster === 'Backend'),
    [publicProjects],
  );

  const aiProjects = useMemo(
    () => publicProjects.filter((p) => p.cluster === 'AI/ML'),
    [publicProjects],
  );

  const commands = useMemo<CommandEntry[]>(() => {
    const baseCommands: CommandEntry[] = [
      {
        id: 'cmd-projects',
        command: 'projects',
        label: 'projects — Jump to engineering quests',
        hint: '#work',
        keywords: 'projects quests work portfolio vaayana movieverse ledgerflow',
        action: () => {
          onClose();
          onJumpSection('work');
        },
      },
      {
        id: 'cmd-backend',
        command: 'backend',
        label: 'backend — Inspect backend builds (Vaayana, MovieVerse, LedgerFlow)',
        hint: `${backendProjects.length} items`,
        keywords: 'backend java spring boot sqlite mysql ledgerflow movieverse vaayana',
        action: () => {
          setInlineOutput({
            title: '> BACKEND SYSTEMS (select below or type project name)',
            lines: backendProjects.map((p) => `${p.shortTitle} — ${p.status}`),
          });
        },
      },
      {
        id: 'cmd-ai',
        command: 'ai',
        label: 'ai — Inspect AI/ML projects & research',
        hint: `${aiProjects.length} items`,
        keywords: 'ai ml nlp bertopic treeshap gemini customer feedback roadsafe',
        action: () => {
          setInlineOutput({
            title: '> AI / ML PROJECTS & MANUSCRIPTS',
            lines: aiProjects.map((p) => `${p.shortTitle} — ${p.status}`),
          });
        },
      },
      {
        id: 'cmd-research',
        command: 'research',
        label: 'research — Jump to submitted manuscripts',
        hint: '#research',
        keywords: 'research escalation iot sensor drift paper',
        action: () => {
          onClose();
          onJumpSection('research');
        },
      },
      {
        id: 'cmd-resume',
        command: 'resume',
        label: `resume — Open ${profile.resumeFileName}`,
        hint: 'PDF',
        keywords: 'resume cv pdf download',
        action: () => {
          const url = `${import.meta.env.BASE_URL}${profile.resumeFileName}`;
          window.open(url, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'cmd-whoami',
        command: 'whoami',
        label: 'whoami — Developer profile summary',
        hint: 'inline',
        keywords: 'whoami about profile cgpa leetcode hackathon',
        action: () => {
          setInlineOutput({
            title: `> WHOAMI // ${profile.handle}`,
            lines: [
              `${profile.name} — ${profile.degree} (${profile.cgpa} CGPA)`,
              `${profile.institution} (${profile.studyPeriod}) · ${profile.location}`,
              'Highlights: Top 10 IBM National Hackathon 2026 · 350+ LeetCode · CoCubes 615 (Rank #6)',
            ],
          });
        },
      },
      {
        id: 'cmd-shortcuts',
        command: 'shortcuts',
        label: 'shortcuts — Keyboard navigation help',
        hint: 'inline',
        keywords: 'shortcuts help keys keyboard',
        action: () => {
          setInlineOutput({
            title: '> KEYBOARD SHORTCUTS',
            lines: [
              'Ctrl/Cmd + K or ? — Toggle this terminal palette',
              'PageDown / ArrowDown / Space — Next screen section (desktop)',
              'PageUp / ArrowUp — Previous screen section (desktop)',
              'Esc — Close modal or command palette',
            ],
          });
        },
      },
      {
        id: 'cmd-contact',
        command: 'contact',
        label: 'contact — Jump to contact & email copy',
        hint: '#contact',
        keywords: 'contact email linkedin github leetcode',
        action: () => {
          onClose();
          onJumpSection('contact');
        },
      },
      ...(onReplayIntro
        ? [
            {
              id: 'cmd-replay-intro',
              command: 'replay intro',
              label: 'replay intro — Replay Hero workstation arrival',
              hint: '#hero',
              keywords: 'replay intro hero workstation arrival animation boot',
              action: () => {
                onClose();
                onReplayIntro();
              },
            },
          ]
        : []),
    ];

    const projectShortcuts: CommandEntry[] = publicProjects.map((proj) => ({
      id: `proj-${proj.id}`,
      command: proj.shortTitle.toLowerCase(),
      label: `open ${proj.shortTitle}`,
      hint: proj.status,
      keywords: `${proj.shortTitle} ${proj.title} ${proj.stack.join(' ')} ${proj.cluster}`,
      action: () => {
        onClose();
        onSelectProject(proj);
      },
    }));

    return [...baseCommands, ...projectShortcuts];
  }, [
    aiProjects,
    backendProjects,
    onClose,
    onJumpSection,
    onReplayIntro,
    onSelectProject,
    publicProjects,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands.slice(0, 8);
    return commands.filter(
      (c) =>
        c.command.includes(q) ||
        c.label.toLowerCase().includes(q) ||
        c.keywords.toLowerCase().includes(q),
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    setQuery('');
    setInlineOutput(null);

    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'input:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
  }, [open, onClose]);

  if (!open) return null;

  const safeIdx = Math.min(activeIndex, Math.max(0, filtered.length - 1));
  const activeOption = filtered[safeIdx];

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === 'Enter' && activeOption) {
      e.preventDefault();
      activeOption.action();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Terminal command palette"
      className="fixed inset-0 z-[80] flex items-start justify-center px-3 pt-16 sm:pt-24"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-charcoal/80 backdrop-blur-sm"
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-[14px] border border-accent/65 bg-surface shadow-2xl"
      >
        {/* Terminal prompt header */}
        <div className="flex items-center justify-between border-b border-line bg-deep px-4 py-2.5">
          <span className="font-pixel text-[11px] text-accent">
            &gt; TERMINAL // COMMAND_PALETTE
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-line bg-charcoal text-ink hover:border-accent hover:text-accent"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Combobox search input */}
        <div className="flex items-center gap-2.5 border-b border-line bg-charcoal px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-palette-listbox"
            aria-activedescendant={activeOption ? activeOption.id : undefined}
            aria-autocomplete="list"
            aria-label="Type a command (projects, backend, ai, research, resume, whoami, shortcuts, contact)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Type projects, backend, ai, research, resume, whoami, shortcuts, contact..."
            className="font-mono-code w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
          />
        </div>

        {/* Inline terminal output panel when inspecting whoami / shortcuts / backend / ai */}
        {inlineOutput && (
          <div className="border-b border-line bg-canvas px-4 py-3">
            <p className="font-mono-code text-xs font-semibold text-accent">
              {inlineOutput.title}
            </p>
            <ul className="mt-1.5 space-y-1">
              {inlineOutput.lines.map((line) => (
                <li key={line} className="font-mono-code text-xs text-ink">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Options listbox */}
        <ul
          id="command-palette-listbox"
          role="listbox"
          aria-label="Available commands"
          className="max-h-72 overflow-y-auto p-2"
        >
          {filtered.length === 0 ? (
            <li className="font-mono-code px-3 py-4 text-center text-xs text-muted">
              No matching commands. Try: projects, backend, ai, research, resume, whoami, shortcuts, contact
            </li>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === safeIdx;
              return (
                <li
                  key={item.id}
                  id={item.id}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.action}
                  className={`font-mono-code flex w-full cursor-pointer items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-left text-xs transition-colors ${
                    isSelected
                      ? 'bg-canvas text-accent ring-1 ring-accent/60'
                      : 'text-ink hover:bg-deep'
                  }`}
                >
                  <span className="truncate font-medium">{item.label}</span>
                  <span className="shrink-0 text-[11px] text-muted">{item.hint}</span>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
