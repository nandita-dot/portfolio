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
      className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="dotted-green-divider mb-14" aria-hidden="true" />

      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <span className="font-pixel text-sm text-[#64D98B] sm:text-base">&gt; QUESTS</span>
            <span className="font-mono-code text-xs text-[#929B9A]">// engineering_builds</span>
          </div>
          <h2 id="work-heading" className="text-section-title font-bold text-[#F1E8CF]">
            Projects &amp; prototypes
          </h2>
          <p className="mt-2 max-w-[60ch] text-sm text-[#929B9A] sm:text-base">
            Each quest pairs actual implementation details, status, and stack with a bespoke conceptual visual.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter quests by category"
          className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-[10px] border border-[#2A333E] bg-[#171C24] p-1.5"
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
                className={`font-mono-code min-h-[44px] rounded-[6px] px-4 py-2 text-xs font-semibold transition-colors ${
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
      </div>

      {/* Quests Showcase Grid */}
      <div
        role="tabpanel"
        id={`panel-${activeCategory.toLowerCase()}`}
        aria-labelledby={`tab-${activeCategory.toLowerCase()}`}
        className="mt-12 space-y-10"
      >
        {activeCategory === 'Software' ? (
          <>
            {/* Flagship Quest 01: VAAYANA */}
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
                          <span className="font-pixel text-[10px] text-[#64D98B]">
                            QUEST 01 // FLAGSHIP
                          </span>
                          <StatusBadge status={item.status} />
                          {item.timeframe && (
                            <span className="font-mono-code text-xs text-[#929B9A]">
                              {item.timeframe}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-4 text-2xl font-bold leading-tight text-[#F1E8CF] transition-colors group-hover:text-[#64D98B] sm:text-3xl">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#E7E9E8]/85 sm:text-base">
                          {item.summary}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono-code rounded-[6px] border border-[#2A333E] bg-[#0D1015] px-2.5 py-1 text-xs text-[#E7E9E8]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <p className="font-mono-code mt-5 text-xs font-semibold text-[#64D98B]">
                          &gt; Inspect classroom deployment &amp; repository
                        </p>
                      </div>

                      <ProjectVisual projectId={item.id} />
                    </div>
                  </TiltCard>
                </div>
              ))}

            {/* Quest 02: Customer Feedback Intelligence */}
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
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-pixel text-[10px] text-[#64D98B]">QUEST 02</span>
                          <StatusBadge status={item.status} />
                        </div>
                        <h3 className="mt-3 text-2xl font-bold leading-snug text-[#F1E8CF] transition-colors group-hover:text-[#64D98B]">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#929B9A] sm:text-base">
                          {item.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {item.stack.slice(0, 7).map((tech) => (
                            <span
                              key={tech}
                              className="font-mono-code rounded-[6px] border border-[#2A333E] bg-[#171C24] px-2.5 py-1 text-xs text-[#E7E9E8]"
                            >
                              {tech}
                            </span>
                          ))}
                          {item.stack.length > 7 && (
                            <span className="font-mono-code rounded-[6px] border border-[#2A333E] bg-[#0D1015] px-2.5 py-1 text-xs text-[#929B9A]">
                              +{item.stack.length - 7} more
                            </span>
                          )}
                        </div>
                        <p className="font-mono-code mt-4 text-xs font-semibold text-[#64D98B]">
                          &gt; Inspect NLP &amp; drift pipeline
                        </p>
                      </div>
                    </div>
                  </TiltCard>
                </div>
              ))}

            {/* Quests 03 & 04: RoadSafe India & MovieVerse */}
            <div className="grid gap-8 lg:grid-cols-2">
              {visibleItems
                .filter((p) => p.id === 'roadsafe' || p.id === 'movieverse')
                .map((item, idx) => (
                  <div key={item.id} id={`project-card-${item.id}`}>
                    <TiltCard
                      layoutId={`card-${item.id}`}
                      variant="panel"
                      onClick={() => onSelectProject(item)}
                      highlighted={highlightedProjectId === item.id}
                      ariaLabel={`Open details for ${item.title}`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="font-pixel text-[10px] text-[#64D98B]">
                              QUEST 0{idx + 3}
                            </span>
                            <StatusBadge status={item.status} />
                          </div>
                          {item.timeframe && (
                            <span className="font-mono-code text-xs text-[#929B9A]">
                              {item.timeframe}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-4 text-xl font-bold text-[#F1E8CF] transition-colors group-hover:text-[#64D98B]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#929B9A]">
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
                              className="font-mono-code rounded-[6px] border border-[#2A333E] bg-[#0D1015] px-2.5 py-1 text-xs text-[#E7E9E8]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <span className="font-mono-code text-xs font-semibold text-[#64D98B]">
                          &gt; View quest
                        </span>
                      </div>
                    </TiltCard>
                  </div>
                ))}
            </div>

            {/* Quest 05: Revia */}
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
                        <div className="flex items-center gap-3">
                          <span className="font-pixel text-[10px] text-[#64D98B]">QUEST 05</span>
                          <StatusBadge status={item.status} />
                        </div>
                        <h3 className="mt-3 text-2xl font-bold text-[#F1E8CF] transition-colors group-hover:text-[#64D98B]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#929B9A] sm:text-base">
                          {item.summary}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono-code rounded-[6px] border border-[#2A333E] bg-[#171C24] px-2.5 py-1 text-xs text-[#E7E9E8]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <p className="font-mono-code mt-4 text-xs font-semibold text-[#64D98B]">
                          &gt; Inspect multimodal pipeline
                        </p>
                      </div>
                      <ProjectVisual projectId={item.id} />
                    </div>
                  </TiltCard>
                </div>
              ))}

            {/* Quest 06: LedgerFlow (In Progress) */}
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
                          <span className="font-pixel text-[10px] text-[#F1E8CF]">
                            QUEST 06 // ACTIVE BUILD
                          </span>
                          <StatusBadge status={item.status} />
                          {item.targetRelease && (
                            <span className="font-mono-code text-xs font-semibold text-[#F1E8CF]">
                              {item.targetRelease}
                            </span>
                          )}
                        </div>
                        <span className="font-mono-code text-xs font-semibold text-[#64D98B]">
                          &gt; Inspect planned architecture
                        </span>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-[#F1E8CF] transition-colors group-hover:text-[#64D98B]">
                          {item.title}
                        </h3>
                        <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-[#929B9A] sm:text-base">
                          {item.summary}
                        </p>
                      </div>

                      <ProjectVisual projectId={item.id} />

                      <div className="flex flex-wrap gap-1.5">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-code rounded-[6px] border border-dashed border-[#2A333E] bg-[#0D1015] px-2.5 py-1 text-xs text-[#E7E9E8]/90"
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
                          <span className="font-mono-code text-xs text-[#929B9A]">
                            {item.timeframe}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-4 text-2xl font-bold text-[#F1E8CF] transition-colors group-hover:text-[#64D98B]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#929B9A] sm:text-base">
                        {item.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono-code rounded-[6px] border border-[#2A333E] bg-[#0D1015] px-2.5 py-1 text-xs text-[#E7E9E8]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <p className="font-mono-code mt-5 text-xs font-semibold text-[#64D98B]">
                        &gt; Inspect full details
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
    </section>
  );
}
