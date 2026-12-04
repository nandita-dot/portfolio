import { useMemo, useRef } from 'react';
import { projects } from '../data/projects';
import type { PortfolioItem, ProjectCategory } from '../data/types';
import { ProjectVisual } from './ProjectVisual';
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

  const visibleItems = useMemo(
    () =>
      projects.filter(
        (item) => item.visibility === 'public' && item.category === activeCategory,
      ),
    [activeCategory],
  );

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % CATEGORIES.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + CATEGORIES.length) % CATEGORIES.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = CATEGORIES.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const nextCat = CATEGORIES[nextIdx];
      onCategoryChange(nextCat);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative z-10 overflow-hidden border-t border-[#2A3052]/70 py-24 sm:py-32"
    >
      {/* Oversized architectural watermark typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-6 top-10 hidden select-none text-[clamp(6rem,14vw,13rem)] font-bold leading-none tracking-tighter text-transparent lg:block"
        style={{
          fontFamily: 'var(--font-display)',
          WebkitTextStroke: '1px rgba(139, 124, 255, 0.14)',
        }}
      >
        Projects
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#8B7CFF]">Selected work</p>
            <h2
              id="work-heading"
              className="mt-2 text-[clamp(2.25rem,4.6vw,4rem)] font-bold leading-[1.06] tracking-tight text-[#E8EAF6]"
            >
              Systems &amp; prototypes
            </h2>
          </div>

          {/* Accessible tablist */}
          <div
            role="tablist"
            aria-label="Filter work by category"
            className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-full border border-[#2A3052] bg-[#171B33] p-1.5"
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
                  className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isSelected
                      ? 'bg-[#8B7CFF] text-[#0F1222]'
                      : 'text-[#9AA1C4] hover:text-[#E8EAF6]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Varied, Editorial Project Showcases (NOT uniform box grid) */}
        <div
          role="tabpanel"
          id={`panel-${activeCategory.toLowerCase()}`}
          aria-labelledby={`tab-${activeCategory.toLowerCase()}`}
          className="mt-14 space-y-12"
        >
          {activeCategory === 'Software' ? (
            <>
              {/* 1. VAAYANA — Full-width featured showcase */}
              {visibleItems
                .filter((p) => p.id === 'vaayana')
                .map((item) => (
                  <div key={item.id} id={`project-card-${item.id}`}>
                    <TiltCard
                      layoutId={`card-${item.id}`}
                      variant="featured"
                      onClick={() => onSelectProject(item)}
                      highlighted={highlightedProjectId === item.id}
                      ariaLabel={`Open details for ${item.title}`}
                    >
                      <div className="grid gap-8 lg:grid-cols-[0.88fr_1.22fr] lg:items-center">
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <StatusBadge status={item.status} />
                            {item.timeframe && (
                              <span className="text-xs text-[#9AA1C4]">{item.timeframe}</span>
                            )}
                          </div>
                          <h3 className="mt-4 text-2xl font-bold leading-tight text-[#E8EAF6] transition-colors group-hover:text-[#FFB86B] sm:text-3xl">
                            {item.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[#9AA1C4] sm:text-base">
                            {item.summary}
                          </p>
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {item.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-[8px] border border-[#2A3052] bg-[#0F1222]/90 px-2.5 py-1 text-xs text-[#E8EAF6]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <p className="mt-5 text-xs font-semibold text-[#8B7CFF] transition-colors group-hover:text-[#FFB86B]">
                            Inspect classroom case study and repository
                          </p>
                        </div>

                        <ProjectVisual projectId={item.id} />
                      </div>
                    </TiltCard>
                  </div>
                ))}

              {/* 2. Customer Feedback Intelligence — Open asymmetrical spread */}
              {visibleItems
                .filter((p) => p.id === 'customer-feedback-intelligence')
                .map((item) => (
                  <div key={item.id} id={`project-card-${item.id}`}>
                    <TiltCard
                      layoutId={`card-${item.id}`}
                      variant="open"
                      onClick={() => onSelectProject(item)}
                      highlighted={highlightedProjectId === item.id}
                      ariaLabel={`Open details for ${item.title}`}
                    >
                      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.95fr] lg:items-center">
                        <ProjectVisual projectId={item.id} />
                        <div>
                          <StatusBadge status={item.status} />
                          <h3 className="mt-3 text-2xl font-bold leading-snug text-[#E8EAF6] transition-colors group-hover:text-[#FFB86B]">
                            {item.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[#9AA1C4] sm:text-base">
                            {item.summary}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {item.stack.slice(0, 7).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-[8px] border border-[#2A3052] bg-[#171B33] px-2.5 py-1 text-xs text-[#E8EAF6]"
                              >
                                {tech}
                              </span>
                            ))}
                            {item.stack.length > 7 && (
                              <span className="rounded-[8px] border border-[#2A3052] bg-[#0F1222] px-2.5 py-1 text-xs text-[#9AA1C4]">
                                +{item.stack.length - 7} more
                              </span>
                            )}
                          </div>
                          <p className="mt-4 text-xs font-semibold text-[#8B7CFF] transition-colors group-hover:text-[#FFB86B]">
                            Inspect full NLP &amp; drift pipeline
                          </p>
                        </div>
                      </div>
                    </TiltCard>
                  </div>
                ))}

              {/* 3. RoadSafe India & MovieVerse — Asymmetrical 2-column visual pair */}
              <div className="grid gap-8 lg:grid-cols-12">
                {visibleItems
                  .filter((p) => p.id === 'roadsafe' || p.id === 'movieverse')
                  .map((item) => (
                    <div
                      key={item.id}
                      id={`project-card-${item.id}`}
                      className={item.id === 'roadsafe' ? 'lg:col-span-6' : 'lg:col-span-6'}
                    >
                      <TiltCard
                        layoutId={`card-${item.id}`}
                        variant="panel"
                        onClick={() => onSelectProject(item)}
                        highlighted={highlightedProjectId === item.id}
                        ariaLabel={`Open details for ${item.title}`}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <StatusBadge status={item.status} />
                            {item.timeframe && (
                              <span className="text-xs text-[#9AA1C4]">{item.timeframe}</span>
                            )}
                          </div>
                          <h3 className="mt-4 text-xl font-bold text-[#E8EAF6] transition-colors group-hover:text-[#FFB86B]">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#9AA1C4]">
                            {item.summary}
                          </p>
                          <div className="mt-5">
                            <ProjectVisual projectId={item.id} />
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {item.stack.slice(0, 5).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-[8px] border border-[#2A3052] bg-[#0F1222] px-2.5 py-1 text-xs text-[#E8EAF6]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <span className="text-xs font-semibold text-[#8B7CFF] transition-colors group-hover:text-[#FFB86B]">
                            Inspect details
                          </span>
                        </div>
                      </TiltCard>
                    </div>
                  ))}
              </div>

              {/* 4. Revia — Open horizontal visual split */}
              {visibleItems
                .filter((p) => p.id === 'revia')
                .map((item) => (
                  <div key={item.id} id={`project-card-${item.id}`}>
                    <TiltCard
                      layoutId={`card-${item.id}`}
                      variant="open"
                      onClick={() => onSelectProject(item)}
                      highlighted={highlightedProjectId === item.id}
                      ariaLabel={`Open details for ${item.title}`}
                    >
                      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.15fr] lg:items-center">
                        <div>
                          <StatusBadge status={item.status} />
                          <h3 className="mt-3 text-2xl font-bold text-[#E8EAF6] transition-colors group-hover:text-[#FFB86B]">
                            {item.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#9AA1C4] sm:text-base">
                            {item.summary}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {item.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-[8px] border border-[#2A3052] bg-[#171B33] px-2.5 py-1 text-xs text-[#E8EAF6]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <p className="mt-4 text-xs font-semibold text-[#8B7CFF] transition-colors group-hover:text-[#FFB86B]">
                            Inspect multimodal workflow
                          </p>
                        </div>
                        <ProjectVisual projectId={item.id} />
                      </div>
                    </TiltCard>
                  </div>
                ))}

              {/* 5. LedgerFlow — Full-width Architectural Blueprint Showcase */}
              {visibleItems
                .filter((p) => p.id === 'ledgerflow')
                .map((item) => (
                  <div key={item.id} id={`project-card-${item.id}`}>
                    <TiltCard
                      layoutId={`card-${item.id}`}
                      variant="blueprint"
                      isDashed
                      onClick={() => onSelectProject(item)}
                      highlighted={highlightedProjectId === item.id}
                      ariaLabel={`Open details for ${item.title}`}
                    >
                      <div className="space-y-6">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex flex-wrap items-center gap-3">
                            <StatusBadge status={item.status} />
                            {item.targetRelease && (
                              <span className="text-xs font-semibold text-[#FFB86B]">
                                {item.targetRelease}
                              </span>
                            )}
                          </div>
                          <span className="text-xs font-semibold text-[#8B7CFF] transition-colors group-hover:text-[#FFB86B]">
                            Inspect planned modular architecture
                          </span>
                        </div>

                        <div>
                          <h3 className="text-2xl font-bold text-[#E8EAF6] transition-colors group-hover:text-[#FFB86B]">
                            {item.title}
                          </h3>
                          <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-[#9AA1C4] sm:text-base">
                            {item.summary}
                          </p>
                        </div>

                        <ProjectVisual projectId={item.id} />

                        <div className="flex flex-wrap gap-1.5">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-[8px] border border-dashed border-[#2A3052] bg-[#0F1222] px-2.5 py-1 text-xs text-[#E8EAF6]/90"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </TiltCard>
                  </div>
                ))}
            </>
          ) : (
            /* Research or Hardware tabs */
            <div className="grid gap-8">
              {visibleItems.map((item) => (
                <div key={item.id} id={`project-card-${item.id}`}>
                  <TiltCard
                    layoutId={`card-${item.id}`}
                    variant={item.category === 'Hardware' ? 'featured' : 'blueprint'}
                    isDashed={item.status === 'Submitted, awaiting decision'}
                    onClick={() => onSelectProject(item)}
                    highlighted={highlightedProjectId === item.id}
                    ariaLabel={`Open details for ${item.title}`}
                  >
                    <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <StatusBadge status={item.status} />
                          {item.timeframe && (
                            <span className="text-xs text-[#9AA1C4]">{item.timeframe}</span>
                          )}
                        </div>
                        <h3 className="mt-4 text-2xl font-bold text-[#E8EAF6] transition-colors group-hover:text-[#FFB86B]">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#9AA1C4] sm:text-base">
                          {item.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-[8px] border border-[#2A3052] bg-[#0F1222] px-2.5 py-1 text-xs text-[#E8EAF6]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <p className="mt-5 text-xs font-semibold text-[#8B7CFF] transition-colors group-hover:text-[#FFB86B]">
                          Inspect full details
                        </p>
                      </div>
                      <ProjectVisual projectId={item.id} />
                    </div>
                  </TiltCard>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
