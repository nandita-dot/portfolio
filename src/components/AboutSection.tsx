import { ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { SectionShell } from './SectionShell';

const ABOUT_PILLARS = [
  'Local-first classroom software & transactional Spring Boot APIs',
  'NLP sentiment scoring, cosine topic drift & TreeSHAP analytics',
  'Chronological walk-forward validation & IoT edge research reviews',
  '3D-printed mechanisms & Arduino Uno servo actuation',
] as const;

const ABOUT_KPIS = [
  { value: profile.cgpa, label: 'CGPA (BE CSE)' },
  { value: '350+', label: 'LeetCode Solved' },
  { value: '615', label: 'CoCubes · Rank #6' },
  { value: '2023–27', label: 'Study Period' },
] as const;

export function AboutSection() {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [expanded]);

  const githubUrl =
    profile.links.find((l) => l.label === 'GitHub')?.url ?? 'https://github.com/nandita-dot';
  const linkedinUrl =
    profile.links.find((l) => l.label === 'LinkedIn')?.url ??
    'https://www.linkedin.com/in/nandita-nair-n';
  const leetcodeUrl =
    profile.links.find((l) => l.label === 'LeetCode')?.url ??
    'https://leetcode.com/u/nandita1805';

  const visualColumn = (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-[14px] border border-line bg-surface p-4 sm:p-5">
        <div>
          <span className="font-mono-code block text-xs text-accent">
            ACADEMIC PROFILE
          </span>
          <p className="mt-1 text-base font-bold text-heading xl:text-lg">
            {profile.degree}
          </p>
          <p className="text-sm text-muted xl:text-base">{profile.institution}</p>
        </div>

        <svg
          viewBox="0 0 96 96"
          shapeRendering="crispEdges"
          className="h-16 w-16 shrink-0 rounded-[10px] border border-accent-dim/60 bg-charcoal p-1.5 sm:h-20 sm:w-20"
          aria-hidden="true"
        >
          <rect x="8" y="8" width="80" height="80" fill="var(--bg-charcoal)" />
          <rect x="20" y="22" width="16" height="16" fill="var(--green-terminal)" />
          <rect x="60" y="22" width="16" height="16" fill="var(--green-terminal)" />
          <rect x="36" y="38" width="24" height="16" fill="var(--green-terminal)" />
          <rect x="26" y="48" width="10" height="24" fill="var(--green-terminal)" />
          <rect x="60" y="48" width="10" height="24" fill="var(--green-terminal)" />
          <rect x="36" y="54" width="24" height="10" fill="var(--green-terminal)" />
        </svg>
      </div>

      {/* Strictly <= 4 KPI cards with large numerals */}
      <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
        {ABOUT_KPIS.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-[12px] border border-line bg-surface p-4"
          >
            <p className="font-mono-code text-2xl font-bold tracking-tight text-accent xl:text-3xl">
              {kpi.value}
            </p>
            <p className="font-mono-code mt-1 text-xs text-muted">
              {kpi.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  const textColumn = (
    <div>
      <div className="mb-2 flex items-center gap-3">
        <span className="font-pixel text-sm text-accent sm:text-base">
          &gt; ABOUT
        </span>
        <span className="font-mono-code text-xs text-muted">
          // developer_profile
        </span>
      </div>

      <h2 id="about-heading" className="text-section-title font-bold text-heading">
        Engineering at the edges
      </h2>

      <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-ink/90 xl:text-base">
        CS undergraduate focused on backend consistency, explainable ML, and physical prototyping under real-world constraints.
      </p>

      <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted xl:text-base">
        {ABOUT_PILLARS.map((line) => (
          <li key={line} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-accent"
            />
            <span>{line}</span>
          </li>
        ))}
      </ul>

      {/* Two actions max */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-expanded={expanded}
          className="font-mono-code inline-flex min-h-[44px] items-center rounded-[8px] border border-accent/60 bg-surface px-4 py-2 text-sm font-semibold text-accent transition-colors hover:bg-accent-fill hover:text-accent-fg"
        >
          &gt; Read more
        </button>

        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono-code inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <span>GitHub Profile</span>
          <ExternalLink className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
        </a>
      </div>

      {/* Expandable full profile background & benchmarks sheet */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full developer background"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={() => setExpanded(false)}
            className="fixed inset-0 bg-charcoal/80 backdrop-blur-sm"
            aria-hidden="true"
          />
          <div className="relative z-10 max-h-[85svh] w-full max-w-2xl overflow-y-auto rounded-[16px] border border-line bg-surface p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-pixel text-xs text-accent">
                  &gt; ABOUT // FULL_PROFILE
                </span>
                <h3 className="mt-1 text-2xl font-bold text-heading">{profile.name}</h3>
                <p className="font-mono-code text-sm text-accent">{profile.roleLine}</p>
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Close full profile"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-line bg-charcoal text-ink hover:border-accent hover:text-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 grid gap-3 border-t border-line pt-4 text-sm sm:grid-cols-3">
              <div>
                <span className="font-mono-code block text-xs text-muted">EDUCATION</span>
                <span className="mt-0.5 block font-medium text-ink">{profile.degree}</span>
                <span className="text-xs text-muted">{profile.institution}</span>
              </div>
              <div>
                <span className="font-mono-code block text-xs text-muted">PERIOD</span>
                <span className="mt-0.5 block font-medium text-ink">{profile.studyPeriod}</span>
                <span className="text-xs text-muted">{profile.location}</span>
              </div>
              <div>
                <span className="font-mono-code block text-xs text-muted">CGPA</span>
                <span className="font-mono-code mt-0.5 block text-lg font-bold text-accent">
                  {profile.cgpa}
                </span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5 border-t border-line pt-4">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-code inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-line bg-charcoal px-3 py-2 text-xs text-ink hover:border-accent"
              >
                <span className="text-accent">LINKEDIN</span> CONNECT
                <ExternalLink className="h-3 w-3 text-muted" aria-hidden="true" />
              </a>
              <a
                href={leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-code inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-line bg-charcoal px-3 py-2 text-xs text-heading hover:border-accent"
              >
                <span className="text-accent">LEETCODE</span> 350+ SOLVED
                <ExternalLink className="h-3 w-3 text-muted" aria-hidden="true" />
              </a>
              <span className="font-mono-code inline-flex min-h-[44px] items-center rounded-[6px] border border-line bg-charcoal px-3 py-2 text-xs text-muted">
                COCUBES 615 (6TH RANK IN COLLEGE)
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <SectionShell
      id="about"
      headingId="about-heading"
      visualFirstOnDesktop={true}
      textColumn={textColumn}
      visualColumn={visualColumn}
    />
  );
}
