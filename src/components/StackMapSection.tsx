import { Clock } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { projects } from '../data/projects';
import { coreFoundations, stackMapSkills } from '../data/skills';

interface ConnectionLine {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  inProgress: boolean;
}

const CONSTELLATION_SECTORS: Array<{
  title: string;
  subtitle: string;
  groups: string[];
  accent: string;
}> = [
  {
    title: 'AI and machine learning',
    subtitle: 'NLP, topic drift, explainability',
    groups: ['AI/ML'],
    accent: '#8B7CFF',
  },
  {
    title: 'Backend and distributed',
    subtitle: 'APIs, transactions, planned services',
    groups: ['Backend'],
    accent: '#FFB86B',
  },
  {
    title: 'Data and databases',
    subtitle: 'Relational & local-first storage',
    groups: ['Databases', 'Data'],
    accent: '#8B7CFF',
  },
  {
    title: 'Languages, frontend, and tools',
    subtitle: 'Desktop shells, web UI, CI/CD',
    groups: ['Programming', 'Frontend', 'Tools'],
    accent: '#E8EAF6',
  },
  {
    title: 'Hardware and IoT',
    subtitle: 'Actuation, edge review, prototyping',
    groups: ['Hardware'],
    accent: '#FFB86B',
  },
];

export function StackMapSection() {
  const publicProjects = useMemo(
    () => projects.filter((p) => p.visibility === 'public'),
    [],
  );

  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>('vaayana');
  const [hoveredSkillName, setHoveredSkillName] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const projectRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const skillRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [lines, setLines] = useState<ConnectionLine[]>([]);

  const activeProject = useMemo(
    () => publicProjects.find((p) => p.id === hoveredProjectId) ?? null,
    [hoveredProjectId, publicProjects],
  );

  const highlightedProjectIds = useMemo(() => {
    if (hoveredProjectId) return new Set([hoveredProjectId]);
    if (hoveredSkillName) {
      return new Set(
        publicProjects
          .filter((p) => p.stack.includes(hoveredSkillName))
          .map((p) => p.id),
      );
    }
    return new Set<string>();
  }, [hoveredProjectId, hoveredSkillName, publicProjects]);

  const highlightedSkillNames = useMemo(() => {
    if (hoveredSkillName) return new Set([hoveredSkillName]);
    if (activeProject) return new Set(activeProject.stack);
    return new Set<string>();
  }, [hoveredSkillName, activeProject]);

  const recomputeLines = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.innerWidth < 768) {
      setLines([]);
      return;
    }

    const cRect = container.getBoundingClientRect();
    const nextLines: ConnectionLine[] = [];

    if (hoveredProjectId) {
      const pEl = projectRefs.current[hoveredProjectId];
      const proj = publicProjects.find((p) => p.id === hoveredProjectId);
      if (pEl && proj) {
        const pRect = pEl.getBoundingClientRect();
        const x1 = pRect.right - cRect.left;
        const y1 = pRect.top + pRect.height / 2 - cRect.top;

        proj.stack.forEach((skillName) => {
          const sEl = skillRefs.current[skillName];
          if (!sEl) return;
          const sRect = sEl.getBoundingClientRect();
          const x2 = sRect.left - cRect.left;
          const y2 = sRect.top + sRect.height / 2 - cRect.top;
          const skillObj = stackMapSkills.find((s) => s.name === skillName);
          nextLines.push({
            id: `${proj.id}-${skillName}`,
            x1,
            y1,
            x2,
            y2,
            inProgress: Boolean(skillObj?.inProgressOnly),
          });
        });
      }
    } else if (hoveredSkillName) {
      const sEl = skillRefs.current[hoveredSkillName];
      const skillObj = stackMapSkills.find((s) => s.name === hoveredSkillName);
      if (sEl) {
        const sRect = sEl.getBoundingClientRect();
        const x2 = sRect.left - cRect.left;
        const y2 = sRect.top + sRect.height / 2 - cRect.top;

        publicProjects
          .filter((p) => p.stack.includes(hoveredSkillName))
          .forEach((proj) => {
            const pEl = projectRefs.current[proj.id];
            if (!pEl) return;
            const pRect = pEl.getBoundingClientRect();
            const x1 = pRect.right - cRect.left;
            const y1 = pRect.top + pRect.height / 2 - cRect.top;
            nextLines.push({
              id: `${proj.id}-${hoveredSkillName}`,
              x1,
              y1,
              x2,
              y2,
              inProgress: Boolean(skillObj?.inProgressOnly),
            });
          });
      }
    }

    setLines(nextLines);
  }, [hoveredProjectId, hoveredSkillName, publicProjects]);

  useEffect(() => {
    recomputeLines();
    window.addEventListener('resize', recomputeLines, { passive: true });
    return () => window.removeEventListener('resize', recomputeLines);
  }, [recomputeLines]);

  const selectProject = (id: string) => {
    setHoveredSkillName(null);
    setHoveredProjectId(id);
  };

  const selectSkill = (name: string) => {
    setHoveredProjectId(null);
    setHoveredSkillName(name);
  };

  return (
    <section
      id="stack-map"
      aria-labelledby="stack-map-heading"
      className="relative z-10 overflow-hidden border-t border-[#2A3052]/70 py-24 sm:py-32"
    >
      {/* Oversized architectural watermark typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-10 hidden select-none text-[clamp(5.5rem,13vw,12rem)] font-bold leading-none tracking-tighter text-transparent lg:block"
        style={{
          fontFamily: 'var(--font-display)',
          WebkitTextStroke: '1px rgba(139, 124, 255, 0.14)',
        }}
      >
        Constellation
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-[#8B7CFF]">Technical constellation</p>
            <h2
              id="stack-map-heading"
              className="mt-2 text-[clamp(2.25rem,4.6vw,4rem)] font-bold leading-[1.06] tracking-tight text-[#E8EAF6]"
            >
              Project-to-skill map
            </h2>
            <p className="mt-3 max-w-[62ch] text-base text-[#9AA1C4]">
              Select or focus any project node to illuminate its engineering constellation, or pick a technology star to trace every build that relies on it.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-dashed border-[#FFB86B]/55 bg-[#0B0E1B] px-4 py-2 text-xs text-[#E8EAF6]">
            <Clock className="h-3.5 w-3.5 text-[#FFB86B]" aria-hidden="true" />
            <span>Dashed rings: planned in LedgerFlow (in progress)</span>
          </div>
        </div>

        {/* Open Spatial Constellation Field (NO outer dark box wrapping smaller boxes) */}
        <div ref={containerRef} className="relative mt-14 py-4">
          {/* Polar Coordinate Rings & Sector Blueprint Background */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1120 700"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
          >
            <circle cx="710" cy="340" r="140" fill="none" stroke="#2A3052" strokeOpacity="0.65" strokeDasharray="4 6" />
            <circle cx="710" cy="340" r="265" fill="none" stroke="#2A3052" strokeOpacity="0.5" />
            <circle cx="710" cy="340" r="390" fill="none" stroke="#2A3052" strokeOpacity="0.35" strokeDasharray="6 8" />
            <line x1="310" y1="340" x2="1100" y2="340" stroke="#2A3052" strokeOpacity="0.4" strokeDasharray="3 5" />
            <line x1="710" y1="20" x2="710" y2="680" stroke="#2A3052" strokeOpacity="0.4" strokeDasharray="3 5" />
          </svg>

          {/* Active SVG Constellation Connections on md+ */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
          >
            {lines.map((line) => {
              const midX = (line.x1 + line.x2) / 2;
              const d = `M ${line.x1} ${line.y1} C ${midX} ${line.y1}, ${midX} ${line.y2}, ${line.x2} ${line.y2}`;
              return (
                <g key={line.id}>
                  <path
                    d={d}
                    fill="none"
                    stroke={line.inProgress ? '#FFB86B' : '#8B7CFF'}
                    strokeOpacity={0.72}
                    strokeWidth={1.8}
                    strokeDasharray={line.inProgress ? '5 4' : undefined}
                  />
                  <circle
                    cx={line.x2}
                    cy={line.y2}
                    r="3.5"
                    fill={line.inProgress ? '#FFB86B' : '#8B7CFF'}
                  />
                </g>
              );
            })}
          </svg>

          <div className="relative z-10 grid gap-10 md:grid-cols-[260px_1fr] md:gap-16">
            {/* Left Arc: Project Nodes */}
            <div>
              <h3 className="mb-4 text-xs font-semibold text-[#9AA1C4]">
                Project nodes
              </h3>
              <div className="flex flex-wrap gap-2.5 md:flex-col md:gap-3">
                {publicProjects.map((proj, idx) => {
                  const isActive = highlightedProjectIds.has(proj.id);
                  const isPrimarySelected = hoveredProjectId === proj.id;
                  const isInProgress =
                    proj.status === 'In progress' ||
                    proj.status === 'Submitted, awaiting decision';
                  // Subtle arc stagger on desktop
                  const arcOffset =
                    idx === 0 || idx === publicProjects.length - 1
                      ? 'md:ml-0'
                      : idx === 4
                        ? 'md:ml-6'
                        : 'md:ml-3';

                  return (
                    <button
                      key={proj.id}
                      ref={(el) => {
                        projectRefs.current[proj.id] = el;
                      }}
                      type="button"
                      onMouseEnter={() => selectProject(proj.id)}
                      onFocus={() => selectProject(proj.id)}
                      onClick={() => selectProject(proj.id)}
                      aria-pressed={isPrimarySelected}
                      className={`flex min-h-[44px] items-center justify-between gap-3 rounded-full border px-4 py-2 text-left text-sm font-medium transition-all ${arcOffset} ${
                        isInProgress ? 'border-dashed' : ''
                      } ${
                        isActive
                          ? 'border-[#FFB86B] bg-[#FFB86B]/15 text-[#FFB86B] opacity-100'
                          : 'border-[#2A3052] bg-[#0B0E1B] text-[#E8EAF6] opacity-70 hover:border-[#8B7CFF] hover:opacity-100'
                      }`}
                    >
                      <span>
                        <span>{proj.shortTitle}</span>
                        {proj.status === 'In progress' && (
                          <span className="ml-2 text-[11px] font-normal text-[#9AA1C4]">
                            (in progress)
                          </span>
                        )}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                          isInProgress
                            ? 'border border-dashed border-current'
                            : isActive
                              ? 'bg-[#FFB86B]'
                              : 'bg-[#8B7CFF]/70'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Spatial Star-Clusters */}
            <div className="grid gap-6 sm:grid-cols-2">
              {CONSTELLATION_SECTORS.map((sector, sIdx) => {
                const items = stackMapSkills.filter((s) =>
                  sector.groups.includes(s.categoryGroup),
                );
                if (items.length === 0) return null;

                return (
                  <div
                    key={sector.title}
                    className={`relative rounded-[24px] border border-[#2A3052]/65 bg-[#0B0E1B]/75 p-5 ${
                      sIdx === 3 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-[#E8EAF6]">
                          {sector.title}
                        </h3>
                        <p className="text-xs text-[#9AA1C4]">{sector.subtitle}</p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: sector.accent }}
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {items.map((skill) => {
                        const isActive = highlightedSkillNames.has(skill.name);
                        const isSelected = hoveredSkillName === skill.name;
                        const isPlanned = Boolean(skill.inProgressOnly);

                        return (
                          <button
                            key={skill.id}
                            ref={(el) => {
                              skillRefs.current[skill.name] = el;
                            }}
                            type="button"
                            onMouseEnter={() => selectSkill(skill.name)}
                            onFocus={() => selectSkill(skill.name)}
                            onClick={() => selectSkill(skill.name)}
                            aria-pressed={isSelected}
                            className={`inline-flex min-h-[38px] items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                              isPlanned ? 'border border-dashed' : 'border'
                            } ${
                              isActive
                                ? isPlanned
                                  ? 'border-[#FFB86B] bg-[#FFB86B]/18 text-[#FFB86B] opacity-100'
                                  : 'border-[#8B7CFF] bg-[#8B7CFF]/22 text-[#E8EAF6] opacity-100'
                                : isPlanned
                                  ? 'border-[#FFB86B]/40 bg-[#0F1222] text-[#9AA1C4] opacity-55 hover:border-[#FFB86B] hover:opacity-100'
                                  : 'border-[#2A3052] bg-[#0F1222] text-[#9AA1C4] opacity-55 hover:border-[#8B7CFF]/60 hover:text-[#E8EAF6] hover:opacity-100'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`h-2 w-2 rounded-full ${
                                isActive
                                  ? isPlanned
                                    ? 'bg-[#FFB86B]'
                                    : 'bg-[#8B7CFF]'
                                  : 'bg-[#9AA1C4]/45'
                              }`}
                            />
                            <span>{skill.name}</span>
                            {isPlanned && (
                              <span className="text-[10px] font-normal text-[#FFB86B]">
                                in progress
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              <p aria-live="polite" className="text-xs text-[#9AA1C4] sm:col-span-2">
                {hoveredProjectId && activeProject
                  ? `Showing ${activeProject.stack.length} technologies connected to ${activeProject.shortTitle}.`
                  : hoveredSkillName
                    ? `Showing ${highlightedProjectIds.size} project(s) using ${hoveredSkillName}.`
                    : 'Select any project or skill node to inspect connections.'}
              </p>
            </div>
          </div>
        </div>

        {/* Core CS Foundations — clean horizontal rule list */}
        <div className="mt-10 border-t border-[#2A3052]/80 pt-6">
          <p className="text-xs font-semibold text-[#9AA1C4]">
            Core computer science foundations
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {coreFoundations.map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-[#2A3052] bg-[#0B0E1B] px-3.5 py-1.5 text-xs text-[#E8EAF6]/90"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
