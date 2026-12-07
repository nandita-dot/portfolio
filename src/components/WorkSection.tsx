import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { projects } from '../data/projects';
import type { PortfolioItem, ProjectCategory } from '../data/types';
import { useScreenMode, useShortScreenHeight } from '../hooks/useScreenMode';
import { ProjectVisual } from './ProjectVisual';
import { SectionShell } from './SectionShell';
import { StatusBadge } from './StatusBadge';
import { TiltCard } from './TiltCard';

const CATEGORIES: ProjectCategory[] = ['Software', 'Research', 'Hardware'];

interface WorkSectionProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (cat: ProjectCategory) => void;
  highlightedProjectId: string | null;
  onSelectProject: (item: PortfolioItem) => void;
}

export function WorkSection({
  activeCategory,
  onCategoryChange,
  highlightedProjectId,
  onSelectProject,
}: WorkSectionProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const isScreenMode = useScreenMode();
  const isShortHeight = useShortScreenHeight();
  const [activeIdx, setActiveIdx] = useState(0);

  const visibleItems = useMemo(
    () =>
      projects.filter(
        (item) => item.visibility === 'public' && item.category === activeCategory,
      ),
    [activeCategory],
  );

  useEffect(() => {
    setActiveIdx(0);
  }, [activeCategory]);

  useEffect(() => {
    if (!highlightedProjectId) return;
    const idx = visibleItems.findIndex((p) => p.id === highlightedProjectId);
    if (idx >= 0) {
      setActiveIdx(idx);
    }
  }, [highlightedProjectId, visibleItems]);

  const safeIdx = Math.min(activeIdx, Math.max(0, visibleItems.length - 1));
  const currentItem = visibleItems[safeIdx];

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % CATEGORIES.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + CATEGORIES.length) % CATEGORIES.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = CATEGORIES.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      onCategoryChange(CATEGORIES[nextIdx]);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const textColumn = (
    <div className={isScreenMode ? 'space-y-[clamp(0.55rem,1.4dvh,1.25rem)]' : 'space-y-4 sm:space-y-5'}>
      <div>
        <div className="mb-1.5 flex items-center gap-3">
          <span className="font-pixel text-sm text-[#64D98B] sm:text-base">&gt; QUESTS</span>
          <span className="font-mono-code text-xs text-[#929B9A]">// engineering_builds</span>
        </div>
        <h2 id="work-heading" className="text-section-title font-bold text-[#F1E8CF]">
          Projects &amp; prototypes
        </h2>
        <p className={`max-w-[44ch] text-sm leading-relaxed text-[#929B9A] xl:text-base ${isShortHeight ? 'mt-1.5' : 'mt-3'}`}>
          Inspect one quest at a time. Full notes open inside each detail sheet.
        </p>
      </div>

      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Filter quests by category"
        className="inline-flex w-fit flex-wrap items-center gap-1 rounded-[10px] border border-[#2A333E] bg-[#171C24] p-1"
      >
        {CATEGORIES.map((category, idx) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${category.toLowerCase()}`}
              aria-selected={isSelected}
              aria-controls={`panel-${category.toLowerCase()}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onCategoryChange(category)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`font-mono-code min-h-[44px] rounded-[6px] px-3.5 py-2 text-xs font-semibold transition-colors lg:min-h-[36px] ${
                isSelected
                  ? 'bg-[#64D98B] text-[#0D1015]'
                  : 'text-[#929B9A] hover:text-[#E7E9E8]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Compact Index of Project Titles & Statuses */}
      <div className={isShortHeight ? 'space-y-1' : 'space-y-1.5'}>
        {visibleItems.map((item, idx) => {
          const isSelected = idx === safeIdx;
          const isPlanned =
            item.status === 'In progress' || item.status === 'Submitted, awaiting decision';
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-current={isSelected ? 'true' : undefined}
              className={`font-mono-code flex w-full items-center justify-between gap-3 rounded-[8px] border px-3.5 text-left text-xs transition-colors ${
                isShortHeight
                  ? 'min-h-[28px] py-1'
                  : isScreenMode
                    ? 'min-h-[34px] py-1.5'
                    : 'min-h-[44px] py-2'
              } ${
                isSelected
                  ? 'border-[#64D98B] bg-[#171C24] text-[#F1E8CF]'
                  : 'border-[#2A333E]/70 bg-[#10151C] text-[#929B9A] hover:border-[#369C68] hover:text-[#E7E9E8]'
              }`}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rounded-[2px] ${
                    isPlanned
                      ? 'border border-dashed border-[#F1E8CF]'
                      : isSelected
                        ? 'bg-[#64D98B]'
                        : 'bg-[#369C68]'
                  }`}
                />
                <span className="truncate font-semibold">{item.shortTitle}</span>
              </span>
              <span className="shrink-0 text-[11px] text-[#929B9A]">{item.status}</span>
            </button>
          );
        })}
      </div>

      {/* Previous / Next Pagination (<= 2 nav controls) */}
      {visibleItems.length > 1 && (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveIdx((p) => Math.max(0, p - 1))}
            disabled={safeIdx === 0}
            aria-label="Previous projects page"
            className="font-mono-code inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] border border-[#2A333E] bg-[#171C24] px-3 text-xs font-medium text-[#E7E9E8] transition-colors hover:border-[#64D98B] hover:text-[#64D98B] disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span
            aria-live="polite"
            className="font-mono-code px-2 text-xs font-medium text-[#929B9A] tabular-nums"
          >
            {safeIdx + 1}/{visibleItems.length}
          </span>
          <button
            type="button"
            onClick={() => setActiveIdx((p) => Math.min(visibleItems.length - 1, p + 1))}
            disabled={safeIdx >= visibleItems.length - 1}
            aria-label="Next projects page"
            className="font-mono-code inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[8px] border border-[#2A333E] bg-[#171C24] px-3 text-xs font-medium text-[#E7E9E8] transition-colors hover:border-[#64D98B] hover:text-[#64D98B] disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );

  const visualColumn = currentItem ? (
    <div
      role="tabpanel"
      id={`panel-${activeCategory.toLowerCase()}`}
      aria-labelledby={`tab-${activeCategory.toLowerCase()}`}
    >
      <div id={`project-card-${currentItem.id}`}>
        <TiltCard
          layoutId={`card-${currentItem.id}`}
          compact={isShortHeight}
          variant={currentItem.isInProgressDesign ? 'blueprint' : 'panel'}
          isDashed={
            currentItem.status === 'In progress' ||
            currentItem.status === 'Submitted, awaiting decision'
          }
          onClick={() => onSelectProject(currentItem)}
          highlighted={highlightedProjectId === currentItem.id}
          ariaLabel={`Open details for ${currentItem.title}`}
        >
          <div className="flex flex-col justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <StatusBadge status={currentItem.status} />
                {(currentItem.targetRelease || currentItem.timeframe) && (
                  <span className="font-mono-code text-xs text-[#F1E8CF]">
                    {currentItem.targetRelease ?? currentItem.timeframe}
                  </span>
                )}
              </div>

              <h3 className="mt-3 text-xl font-bold leading-snug text-[#F1E8CF] transition-colors group-hover:text-[#64D98B] xl:text-2xl">
                {currentItem.title}
              </h3>

              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#E7E9E8]/85 xl:text-base">
                {currentItem.summary}
              </p>
            </div>

            <div
              className={
                isScreenMode
                  ? '[&_svg]:max-h-[clamp(115px,22dvh,190px)] [&_svg]:w-full'
                  : undefined
              }
            >
              <ProjectVisual projectId={currentItem.id} compact={isScreenMode} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-1.5">
                {currentItem.stack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-code rounded-[6px] border border-[#2A333E] bg-[#0D1015] px-2.5 py-1 text-xs text-[#E7E9E8]"
                  >
                    {tech}
                  </span>
                ))}
                {currentItem.stack.length > 3 && (
                  <span className="font-mono-code rounded-[6px] border border-[#2A333E] bg-[#0D1015] px-2.5 py-1 text-xs text-[#929B9A]">
                    +{currentItem.stack.length - 3}
                  </span>
                )}
              </div>
              <span className="font-mono-code text-xs font-semibold text-[#64D98B]">
                &gt; Open details
              </span>
            </div>
          </div>
        </TiltCard>
      </div>
    </div>
  ) : null;

  return (
    <SectionShell
      id="work"
      headingId="work-heading"
      visualFirstOnDesktop={false}
      columnsClassName="lg:grid-cols-[0.82fr_1.18fr]"
      textColumn={textColumn}
      visualColumn={visualColumn}
    />
  );
}
