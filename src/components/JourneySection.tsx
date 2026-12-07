import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { usePointer } from '../context/PointerContext';
import { journeyItems } from '../data/journey';
import type { JourneyIconKey, JourneyItem } from '../data/types';
import { useScreenMode } from '../hooks/useScreenMode';
import { SectionShell } from './SectionShell';

function PixelStationSprite({ icon }: { icon: JourneyIconKey }) {
  switch (icon) {
    case 'education':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-5 w-5" aria-hidden="true">
          <rect x="4" y="8" width="16" height="3" fill="var(--green-terminal)" />
          <rect x="8" y="5" width="8" height="3" fill="var(--green-terminal)" />
          <rect x="6" y="11" width="12" height="7" fill="var(--green-secondary)" />
          <rect x="18" y="11" width="2" height="7" fill="var(--cream-contrast)" />
        </svg>
      );
    case 'hackathon':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-5 w-5" aria-hidden="true">
          <rect x="6" y="4" width="12" height="9" fill="#F1C453" />
          <rect x="3" y="5" width="3" height="5" fill="#D9A441" />
          <rect x="18" y="5" width="3" height="5" fill="#D9A441" />
          <rect x="10" y="13" width="4" height="4" fill="#D9A441" />
          <rect x="7" y="17" width="10" height="3" fill="var(--green-terminal)" />
        </svg>
      );
    case 'shortlist':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-5 w-5" aria-hidden="true">
          <rect x="5" y="12" width="3" height="3" fill="var(--green-terminal)" />
          <rect x="8" y="15" width="3" height="3" fill="var(--green-terminal)" />
          <rect x="11" y="12" width="3" height="3" fill="var(--green-terminal)" />
          <rect x="14" y="9" width="3" height="3" fill="var(--cream-contrast)" />
          <rect x="17" y="6" width="3" height="3" fill="var(--cream-contrast)" />
        </svg>
      );
    case 'classroom':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-5 w-5" aria-hidden="true">
          <rect x="3" y="4" width="18" height="12" fill="var(--green-terminal)" />
          <rect x="5" y="6" width="14" height="8" fill="var(--bg-charcoal)" />
          <rect x="7" y="8" width="6" height="2" fill="var(--cream-contrast)" />
          <rect x="10" y="16" width="4" height="2" fill="var(--green-secondary)" />
          <rect x="7" y="18" width="10" height="2" fill="var(--green-terminal)" />
        </svg>
      );
    case 'analytics':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-5 w-5" aria-hidden="true">
          <rect x="4" y="4" width="2" height="16" fill="var(--text-muted)" />
          <rect x="4" y="18" width="16" height="2" fill="var(--text-muted)" />
          <rect x="8" y="13" width="3" height="5" fill="var(--green-secondary)" />
          <rect x="12" y="9" width="3" height="9" fill="var(--green-terminal)" />
          <rect x="16" y="6" width="3" height="12" fill="var(--cream-contrast)" />
        </svg>
      );
    case 'research':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-5 w-5" aria-hidden="true">
          <rect x="5" y="3" width="14" height="18" fill="var(--bg-surface)" stroke="var(--cream-contrast)" strokeWidth="1.5" />
          <rect x="8" y="7" width="8" height="2" fill="var(--green-terminal)" />
          <rect x="8" y="11" width="8" height="2" fill="var(--text-muted)" />
          <rect x="8" y="15" width="5" height="2" fill="var(--green-terminal)" />
        </svg>
      );
    case 'ledger':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-5 w-5" aria-hidden="true">
          <rect x="4" y="5" width="7" height="6" fill="var(--green-terminal)" />
          <rect x="13" y="13" width="7" height="6" fill="var(--cream-contrast)" />
          <rect x="11" y="7" width="4" height="2" fill="var(--green-secondary)" />
          <rect x="15" y="7" width="2" height="6" fill="var(--green-secondary)" />
        </svg>
      );
    case 'benchmark':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-5 w-5" aria-hidden="true">
          <rect x="4" y="10" width="3" height="4" fill="var(--green-terminal)" />
          <rect x="7" y="7" width="3" height="3" fill="var(--green-terminal)" />
          <rect x="7" y="14" width="3" height="3" fill="var(--green-terminal)" />
          <rect x="17" y="10" width="3" height="4" fill="var(--cream-contrast)" />
          <rect x="14" y="7" width="3" height="3" fill="var(--cream-contrast)" />
          <rect x="14" y="14" width="3" height="3" fill="var(--cream-contrast)" />
        </svg>
      );
    case 'leadership':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-5 w-5" aria-hidden="true">
          <rect x="10" y="4" width="4" height="4" fill="var(--green-terminal)" />
          <rect x="8" y="9" width="8" height="4" fill="var(--green-secondary)" />
          <rect x="4" y="15" width="4" height="4" fill="var(--cream-contrast)" />
          <rect x="16" y="15" width="4" height="4" fill="var(--cream-contrast)" />
        </svg>
      );
    case 'cloud':
    default:
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-5 w-5" aria-hidden="true">
          <rect x="7" y="8" width="8" height="4" fill="var(--cream-contrast)" />
          <rect x="4" y="11" width="16" height="6" fill="var(--green-terminal)" />
        </svg>
      );
  }
}

const STATIONS_PER_PAGE = 6;

export function JourneySection() {
  const { prefersReducedMotion } = usePointer();
  const isScreenMode = useScreenMode();

  const visibleJourney = useMemo(
    () => journeyItems.filter((item) => item.visibility === 'public'),
    [],
  );

  const totalPages = Math.max(1, Math.ceil(visibleJourney.length / STATIONS_PER_PAGE));
  const [page, setPage] = useState(0);
  const [selectedId, setSelectedId] = useState<string>(visibleJourney[0]?.id ?? '');

  const pageItems = useMemo(() => {
    const start = page * STATIONS_PER_PAGE;
    return visibleJourney.slice(start, start + STATIONS_PER_PAGE);
  }, [page, visibleJourney]);

  const rows = useMemo(
    () => [
      { items: pageItems.slice(0, 3), direction: 'ltr' as const },
      { items: pageItems.slice(3, 6).reverse(), direction: 'rtl' as const },
    ],
    [pageItems],
  );

  const activeMilestone: JourneyItem | undefined =
    pageItems.find((i) => i.id === selectedId) ?? pageItems[0];

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(0, Math.min(totalPages - 1, nextPage));
    setPage(clamped);
    const first = visibleJourney[clamped * STATIONS_PER_PAGE];
    if (first) setSelectedId(first.id);
  };

  const visualColumn = (
    <div className="space-y-4">
      {rows.map(
        (row, rowIdx) =>
          row.items.length > 0 && (
            <div key={`${page}-${rowIdx}`} className="relative px-4 sm:px-6">
              {/* Pixel stepped route bar */}
              <div className="relative h-7">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 32"
                  preserveAspectRatio="none"
                  className="pointer-events-none h-full w-full"
                >
                  <path
                    d="M 0 16 H 130 L 155 8 H 300 L 325 24 H 470 L 495 16 H 600"
                    fill="none"
                    stroke="var(--border-line)"
                    strokeWidth="2.5"
                    strokeDasharray="5 5"
                  />
                  <motion.path
                    d={
                      row.direction === 'ltr'
                        ? 'M 0 16 H 130 L 155 8 H 300 L 325 24 H 470 L 495 16 H 600'
                        : 'M 600 16 H 495 L 470 8 H 325 L 300 24 H 155 L 130 16 H 0'
                    }
                    fill="none"
                    stroke="var(--green-terminal)"
                    strokeWidth="2.5"
                    pathLength={100}
                    strokeDasharray="100"
                    initial={{ strokeDashoffset: prefersReducedMotion ? 0 : 100 }}
                    animate={{ strokeDashoffset: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
              </div>

              {rowIdx === 0 && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 32 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute right-0 top-[14px] bottom-[-24px] w-5 sm:w-6"
                >
                  <path
                    d="M 0 0 H 24 V 100 H 0"
                    fill="none"
                    stroke="var(--green-terminal)"
                    strokeOpacity="0.75"
                    strokeWidth="2.4"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              )}

              <div className="relative z-10 mt-1 grid gap-3 sm:grid-cols-3">
                {row.items.map((item) => {
                  const isSelected = activeMilestone?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      aria-pressed={isSelected}
                      className={`rounded-[10px] border p-3 text-left transition-colors ${
                        isScreenMode ? 'min-h-[92px]' : 'min-h-[44px]'
                      } ${item.isDashed ? 'border-dashed' : ''} ${
                        isSelected
                          ? 'border-accent bg-surface'
                          : 'border-line bg-blueprint hover:border-accent-dim'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-line bg-charcoal">
                          <PixelStationSprite icon={item.icon} />
                        </span>
                        <span className="font-pixel text-[10px] text-accent">
                          LV.{item.number}
                        </span>
                      </div>
                      <span className="mt-2 block line-clamp-2 text-sm font-bold leading-snug text-heading">
                        {item.title}
                      </span>
                      {item.period && (
                        <span className="font-mono-code mt-1 block text-[11px] text-muted">
                          {item.period}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ),
      )}
    </div>
  );

  const textColumn = (
    <div className="space-y-4">
      <div>
        <div className="mb-1.5 flex items-center gap-3">
          <span className="font-pixel text-sm text-accent sm:text-base">
            &gt; PROGRESSION_MAP
          </span>
          <span className="font-mono-code text-xs text-muted">// milestones_route</span>
        </div>
        <h2 id="journey-heading" className="text-section-title font-bold text-heading">
          Developer progression
        </h2>
        <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-muted xl:text-base">
          {page === 0
            ? 'Stages 01–06 cover university foundations, national hackathons, classroom deployment, and analytics.'
            : 'Stages 07–12 cover submitted research, LedgerFlow build progress, coding benchmarks, leadership, and cloud prep.'}
        </p>
      </div>

      {/* Selected Station Detail Box */}
      {activeMilestone && (
        <div className="rounded-[12px] border border-line bg-surface p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-pixel text-[10px] text-accent">
              LV.{activeMilestone.number} · {activeMilestone.stage.toUpperCase()}
            </span>
            {activeMilestone.period && (
              <span className="font-mono-code text-xs text-heading">
                {activeMilestone.period}
              </span>
            )}
          </div>
          <h3 className="mt-2 text-lg font-bold text-heading">
            {activeMilestone.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink/90 xl:text-base">
            {activeMilestone.detail}
          </p>
        </div>
      )}

      {/* Two actions max: Prev / Next page (shows 6 stations per view) */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 0}
          aria-label="Previous milestones page"
          className="font-mono-code inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="font-mono-code px-2 text-xs text-muted tabular-nums">
          {page + 1}/{totalPages} (LV.{page * 6 + 1}–{Math.min(visibleJourney.length, (page + 1) * 6)})
        </span>
        <button
          type="button"
          onClick={() => handlePageChange(page + 1)}
          disabled={page >= totalPages - 1}
          aria-label="Next milestones page"
          className="font-mono-code inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent disabled:opacity-35"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );

  return (
    <SectionShell
      id="journey"
      headingId="journey-heading"
      visualFirstOnDesktop={true}
      columnsClassName="lg:grid-cols-[1.15fr_0.85fr]"
      textColumn={textColumn}
      visualColumn={visualColumn}
    />
  );
}
