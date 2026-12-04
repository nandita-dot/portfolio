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

const TOOLKIT_SECTORS: Array<{
  title: string;
  subtitle: string;
  groups: string[];
}> = [
  {
    title: 'Programming languages',
    subtitle: 'Core languages across backend, ML, and systems',
    groups: ['Programming'],
  },
  {
    title: 'Backend development',
    subtitle: 'APIs, ORM, transactions, and planned services',
    groups: ['Backend'],
  },
  {
    title: 'AI/ML and data',
    subtitle: 'NLP pipelines, topic drift, tabular & multimodal',
    groups: ['AI/ML', 'Data'],
  },
  {
    title: 'Databases',
    subtitle: 'Relational consistency and local-first stores',
    groups: ['Databases'],
  },
  {
    title: 'Tools and infrastructure',
    subtitle: 'Desktop shells, web UI, CI/CD, containers, hardware',
    groups: ['Frontend', 'Tools', 'Hardware'],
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
      className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="dotted-green-divider mb-14" aria-hidden="true" />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-3">
            <span className="font-pixel text-sm text-[#64D98B] sm:text-base">
              &gt; SKILL_TREE
            </span>
            <span className="font-mono-code text-xs text-[#929B9A]">// toolkit_constellation</span>
          </div>
          <h2 id="stack-map-heading" className="text-section-title font-bold text-[#F1E8CF]">
            Developer toolkit
          </h2>
          <p className="mt-3 max-w-[64ch] text-base text-[#929B9A]">
            Select any quest node to highlight the stack behind it, or select any technology to trace where it is applied.
          </p>
        </div>

        <div className="font-mono-code inline-flex w-fit items-center gap-2 rounded-[6px] border border-dashed border-[#F1E8CF]/55 bg-[#171C24] px-3.5 py-2 text-xs text-[#F1E8CF]">
          <Clock className="h-3.5 w-3.5 text-[#F1E8CF]" aria-hidden="true" />
          <span>Dashed badge: planned in LedgerFlow (in progress)</span>
        </div>
      </div>

      {/* Terminal Constellation Container */}
      <div ref={containerRef} className="relative mt-12 py-2">
        {/* Subtle terminal grid & orbital guide behind constellation */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1120 720"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
        >
          <circle cx="710" cy="360" r="150" fill="none" stroke="#2A333E" strokeOpacity="0.65" strokeDasharray="4 6" />
          <circle cx="710" cy="360" r="280" fill="none" stroke="#2A333E" strokeOpacity="0.45" />
          <line x1="300" y1="360" x2="1100" y2="360" stroke="#2A333E" strokeOpacity="0.4" strokeDasharray="3 5" />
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
                  stroke={line.inProgress ? '#F1E8CF' : '#64D98B'}
                  strokeOpacity={0.75}
                  strokeWidth={1.8}
                  strokeDasharray={line.inProgress ? '5 4' : undefined}
                />
                <rect
                  x={line.x2 - 3}
                  y={line.y2 - 3}
                  width="6"
                  height="6"
                  fill={line.inProgress ? '#F1E8CF' : '#64D98B'}
                />
              </g>
            );
          })}
        </svg>

        <div className="relative z-10 grid gap-10 md:grid-cols-[260px_1fr] md:gap-14">
          {/* Left: Quest / Project Nodes */}
          <div>
            <h3 className="font-mono-code mb-3 text-xs font-semibold text-[#929B9A]">
              QUESTS &amp; RESEARCH
            </h3>
            <div className="flex flex-wrap gap-2.5 md:flex-col">
              {publicProjects.map((proj) => {
                const isActive = highlightedProjectIds.has(proj.id);
                const isPrimarySelected = hoveredProjectId === proj.id;
                const isInProgress =
                  proj.status === 'In progress' ||
                  proj.status === 'Submitted, awaiting decision';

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
                    className={`font-mono-code flex min-h-[44px] items-center justify-between gap-3 rounded-[8px] border px-3.5 py-2 text-left text-xs font-medium transition-all ${
                      isInProgress ? 'border-dashed' : ''
                    } ${
                      isActive
                        ? 'border-[#64D98B] bg-[#64D98B]/14 text-[#64D98B] opacity-100'
                        : 'border-[#2A333E] bg-[#171C24] text-[#E7E9E8] opacity-70 hover:border-[#369C68] hover:opacity-100'
                    }`}
                  >
                    <span>
                      <span>{proj.shortTitle}</span>
                      {proj.status === 'In progress' && (
                        <span className="ml-2 text-[10px] text-[#F1E8CF]">(planned)</span>
                      )}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rounded-[2px] ${
                        isInProgress
                          ? 'border border-dashed border-current'
                          : isActive
                            ? 'bg-[#64D98B]'
                            : 'bg-[#369C68]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: 5 Constellation Sectors */}
          <div className="grid gap-5 sm:grid-cols-2">
            {TOOLKIT_SECTORS.map((sector, idx) => {
              const items = stackMapSkills.filter((s) =>
                sector.groups.includes(s.categoryGroup),
              );
              if (items.length === 0) return null;

              return (
                <div
                  key={sector.title}
                  className={`rounded-[12px] border border-[#2A333E] bg-[#10151C] p-4 ${
                    idx === 2 || idx === 4 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-mono-code text-xs font-bold text-[#F1E8CF]">
                        {sector.title}
                      </h3>
                      <p className="text-xs text-[#929B9A]">{sector.subtitle}</p>
                    </div>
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
                          className={`font-mono-code inline-flex min-h-[38px] items-center gap-2 rounded-[6px] px-3 py-1.5 text-xs font-medium transition-all ${
                            isPlanned ? 'border border-dashed' : 'border'
                          } ${
                            isActive
                              ? isPlanned
                                ? 'border-[#F1E8CF] bg-[#F1E8CF]/14 text-[#F1E8CF] opacity-100'
                                : 'border-[#64D98B] bg-[#64D98B]/18 text-[#64D98B] opacity-100'
                              : isPlanned
                                ? 'border-[#F1E8CF]/45 bg-[#171C24] text-[#929B9A] opacity-55 hover:border-[#F1E8CF] hover:opacity-100'
                                : 'border-[#2A333E] bg-[#171C24] text-[#929B9A] opacity-55 hover:border-[#369C68] hover:text-[#E7E9E8] hover:opacity-100'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-[1px] ${
                              isActive
                                ? isPlanned
                                  ? 'bg-[#F1E8CF]'
                                  : 'bg-[#64D98B]'
                                : 'bg-[#2A333E]'
                            }`}
                          />
                          <span>{skill.name}</span>
                          {isPlanned && (
                            <span className="text-[10px] text-[#F1E8CF]">in progress</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            <p aria-live="polite" className="font-mono-code text-xs text-[#929B9A] sm:col-span-2">
              {hoveredProjectId && activeProject
                ? `> ${activeProject.shortTitle}: ${activeProject.stack.length} linked technologies`
                : hoveredSkillName
                  ? `> ${hoveredSkillName}: used in ${highlightedProjectIds.size} project(s)`
                  : '> Select a quest or technology node to trace connections'}
            </p>
          </div>
        </div>
      </div>

      {/* Core CS Foundations */}
      <div className="mt-10 border-t border-[#2A333E] pt-6">
        <p className="font-mono-code text-xs font-semibold text-[#64D98B]">
          // CORE COMPUTER SCIENCE FOUNDATIONS
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {coreFoundations.map((topic) => (
            <span
              key={topic}
              className="font-mono-code rounded-[6px] border border-[#2A333E] bg-[#171C24] px-3 py-1.5 text-xs text-[#E7E9E8]"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
