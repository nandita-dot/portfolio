import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { projects } from '../data/projects';
import { coreFoundations, stackMapSkills } from '../data/skills';
import { useScreenMode } from '../hooks/useScreenMode';
import { SectionShell } from './SectionShell';

interface ConnectionLine {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  inProgress: boolean;
}

const CLUSTER_VIEWS = [
  {
    id: 'backend-data',
    label: 'Backend & Data',
    groups: ['Programming', 'Databases', 'Backend'],
  },
  {
    id: 'aiml',
    label: 'AI/ML & Pipelines',
    groups: ['AI/ML', 'Data'],
  },
  {
    id: 'infra-hw-cs',
    label: 'UI, Infra & Hardware',
    groups: ['Frontend', 'Tools', 'Hardware'],
  },
] as const;

export function StackMapSection() {
  const isScreenMode = useScreenMode();
  const publicProjects = useMemo(
    () => projects.filter((p) => p.visibility === 'public'),
    [],
  );

  const [clusterIdx, setClusterIdx] = useState(0);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>('vaayana');
  const [hoveredSkillName, setHoveredSkillName] = useState<string | null>(null);
  const [showCoreCs, setShowCoreCs] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const projectRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const skillRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [lines, setLines] = useState<ConnectionLine[]>([]);

  const currentView = CLUSTER_VIEWS[clusterIdx] ?? CLUSTER_VIEWS[0];

  const activeSkillsInView = useMemo(
    () => stackMapSkills.filter((s) => (currentView.groups as readonly string[]).includes(s.categoryGroup)),
    [currentView],
  );

  const activeProject = useMemo(
    () => publicProjects.find((p) => p.id === hoveredProjectId) ?? null,
    [hoveredProjectId, publicProjects],
  );

  const highlightedSkillNames = useMemo(() => {
    if (hoveredProjectId && activeProject) {
      return new Set(activeProject.stack);
    }
    if (hoveredSkillName) {
      return new Set([hoveredSkillName]);
    }
    return new Set<string>();
  }, [hoveredProjectId, activeProject, hoveredSkillName]);

  const highlightedProjectIds = useMemo(() => {
    if (hoveredProjectId) return new Set([hoveredProjectId]);
    if (hoveredSkillName) {
      return new Set(
        publicProjects.filter((p) => p.stack.includes(hoveredSkillName)).map((p) => p.id),
      );
    }
    return new Set<string>();
  }, [hoveredProjectId, hoveredSkillName, publicProjects]);

  const recomputeLines = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    if (window.innerWidth < 768) {
      setLines([]);
      return;
    }

    const cRect = container.getBoundingClientRect();
    const nextLines: ConnectionLine[] = [];

    if (hoveredProjectId && activeProject) {
      const pEl = projectRefs.current[hoveredProjectId];
      if (!pEl) return;
      const pRect = pEl.getBoundingClientRect();
      const x1 = pRect.right - cRect.left;
      const y1 = pRect.top - cRect.top + pRect.height / 2;

      for (const skillName of activeProject.stack) {
        const sEl = skillRefs.current[skillName];
        if (!sEl) continue;
        const sRect = sEl.getBoundingClientRect();
        nextLines.push({
          id: `${hoveredProjectId}-${skillName}`,
          x1,
          y1,
          x2: sRect.left - cRect.left,
          y2: sRect.top - cRect.top + sRect.height / 2,
          inProgress:
            activeProject.status === 'In progress' ||
            activeProject.status === 'Submitted, awaiting decision',
        });
      }
    } else if (hoveredSkillName) {
      const sEl = skillRefs.current[hoveredSkillName];
      if (!sEl) return;
      const sRect = sEl.getBoundingClientRect();
      const x2 = sRect.left - cRect.left;
      const y2 = sRect.top - cRect.top + sRect.height / 2;

      for (const proj of publicProjects) {
        if (!proj.stack.includes(hoveredSkillName)) continue;
        const pEl = projectRefs.current[proj.id];
        if (!pEl) continue;
        const pRect = pEl.getBoundingClientRect();
        nextLines.push({
          id: `${proj.id}-${hoveredSkillName}`,
          x1: pRect.right - cRect.left,
          y1: pRect.top - cRect.top + pRect.height / 2,
          x2,
          y2,
          inProgress:
            proj.status === 'In progress' || proj.status === 'Submitted, awaiting decision',
        });
      }
    }

    setLines(nextLines);
  }, [hoveredProjectId, activeProject, hoveredSkillName, publicProjects]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(recomputeLines);
    return () => window.cancelAnimationFrame(frame);
  }, [recomputeLines, clusterIdx, showCoreCs]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const ro = new ResizeObserver(recomputeLines);
    ro.observe(container);
    window.addEventListener('resize', recomputeLines);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', recomputeLines);
    };
  }, [recomputeLines]);

  const selectProject = (id: string) => {
    setHoveredSkillName(null);
    setHoveredProjectId(id);
  };

  const selectSkill = (name: string) => {
    setHoveredProjectId(null);
    setHoveredSkillName(name);
  };

  const textColumn = (
    <div className="space-y-4">
      <div>
        <div className="mb-1.5 flex items-center gap-3">
          <span className="font-pixel text-sm text-[#64D98B] sm:text-base">
            &gt; SKILL_TREE
          </span>
          <span className="font-mono-code text-xs text-[#929B9A]">// toolkit_constellation</span>
        </div>
        <h2 id="stack-map-heading" className="text-section-title font-bold text-[#F1E8CF]">
          Developer toolkit
        </h2>
        <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-[#929B9A] xl:text-base">
          Select a quest or technology node to trace implemented tools and planned LedgerFlow services across clusters.
        </p>
      </div>

      {/* Compact legend (2 bullets) */}
      <ul className="space-y-2 text-sm text-[#929B9A] xl:text-base">
        <li className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[#64D98B]" aria-hidden="true" />
          <span>Solid lines mark deployed or implemented stacks</span>
        </li>
        <li className="flex items-center gap-2.5">
          <Clock className="h-3.5 w-3.5 shrink-0 text-[#F1E8CF]" aria-hidden="true" />
          <span>Dashed badges are planned in LedgerFlow (in progress)</span>
        </li>
      </ul>

      {/* Live status trace */}
      <p aria-live="polite" className="font-mono-code text-xs font-medium text-[#64D98B]">
        {hoveredProjectId && activeProject
          ? `> ${activeProject.shortTitle}: ${activeProject.stack.length} linked technologies`
          : hoveredSkillName
            ? `> ${hoveredSkillName}: used in ${highlightedProjectIds.size} project(s)`
            : '> Select a node to trace connections'}
      </p>

      {/* Two actions max: Cluster switcher + Core CS toggle */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#2A333E] bg-[#171C24] p-1">
          <button
            type="button"
            onClick={() => {
              setShowCoreCs(false);
              setClusterIdx((i) => (i - 1 + CLUSTER_VIEWS.length) % CLUSTER_VIEWS.length);
            }}
            aria-label="Previous toolkit cluster"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] text-[#E7E9E8] hover:bg-[#202832] hover:text-[#64D98B] lg:min-h-[36px] lg:min-w-[36px]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="font-mono-code px-2 text-xs text-[#F1E8CF] tabular-nums">
            {showCoreCs ? 'Core CS' : `${clusterIdx + 1}/${CLUSTER_VIEWS.length} ${currentView.label}`}
          </span>
          <button
            type="button"
            onClick={() => {
              setShowCoreCs(false);
              setClusterIdx((i) => (i + 1) % CLUSTER_VIEWS.length);
            }}
            aria-label="Next toolkit cluster"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] text-[#E7E9E8] hover:bg-[#202832] hover:text-[#64D98B] lg:min-h-[36px] lg:min-w-[36px]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowCoreCs((prev) => !prev)}
          aria-pressed={showCoreCs}
          className={`font-mono-code min-h-[44px] rounded-[8px] border px-3.5 py-2 text-xs font-medium transition-colors lg:min-h-[36px] ${
            showCoreCs
              ? 'border-[#64D98B] bg-[#64D98B] text-[#0D1015]'
              : 'border-[#2A333E] bg-[#171C24] text-[#E7E9E8] hover:border-[#64D98B]'
          }`}
        >
          {showCoreCs ? 'Show Stack Map' : 'Core CS'}
        </button>
      </div>
    </div>
  );

  const visualColumn = showCoreCs ? (
    <div className="rounded-[14px] border border-[#2A333E] bg-[#10151C] p-6">
      <p className="font-mono-code text-xs font-semibold text-[#64D98B]">
        // CORE CS FOUNDATIONS
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {coreFoundations.map((topic) => (
          <li
            key={topic}
            className="font-mono-code flex items-center gap-2.5 rounded-[8px] border border-[#2A333E] bg-[#171C24] px-3.5 py-3 text-xs text-[#E7E9E8]"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#64D98B]" aria-hidden="true" />
            <span>{topic}</span>
          </li>
        ))}
      </ul>
    </div>
  ) : (
    <div
      ref={containerRef}
      className="relative rounded-[14px] border border-[#2A333E] bg-[#10151C] p-4 sm:p-5"
    >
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
                strokeWidth={1.7}
                strokeDasharray={line.inProgress ? '5 4' : undefined}
              />
              <rect
                x={line.x2 - 2.5}
                y={line.y2 - 2.5}
                width="5"
                height="5"
                fill={line.inProgress ? '#F1E8CF' : '#64D98B'}
              />
            </g>
          );
        })}
      </svg>

      <div className="relative z-10 grid gap-6 md:grid-cols-[185px_1fr] md:gap-8">
        {/* Quest nodes */}
        <div className="flex flex-col gap-1.5">
          {publicProjects.map((proj) => {
            const isActive = highlightedProjectIds.has(proj.id);
            const isPrimarySelected = hoveredProjectId === proj.id;
            const isInProgress =
              proj.status === 'In progress' || proj.status === 'Submitted, awaiting decision';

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
                className={`font-mono-code flex items-center justify-between gap-2 rounded-[7px] border px-2.5 text-left text-xs font-medium transition-all ${
                  isScreenMode ? 'min-h-[30px] py-1' : 'min-h-[44px] py-2'
                } ${isInProgress ? 'border-dashed' : ''} ${
                  isActive
                    ? 'border-[#64D98B] bg-[#64D98B]/14 text-[#64D98B] opacity-100'
                    : 'border-[#2A333E] bg-[#171C24] text-[#E7E9E8] opacity-75 hover:border-[#369C68] hover:opacity-100'
                }`}
              >
                <span className="truncate">{proj.shortTitle}</span>
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rounded-[2px] ${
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

        {/* Focused cluster skill chips */}
        <div className="flex flex-col justify-center">
          <p className="font-mono-code mb-3 text-xs font-bold text-[#F1E8CF]">
            {currentView.label}
          </p>
          <div className="flex flex-wrap gap-2">
            {activeSkillsInView.map((skill) => {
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
                  className={`font-mono-code inline-flex items-center gap-1.5 rounded-[6px] px-2.5 text-xs font-medium transition-all ${
                    isScreenMode ? 'min-h-[32px] py-1' : 'min-h-[44px] py-1.5'
                  } ${isPlanned ? 'border border-dashed' : 'border'} ${
                    isActive
                      ? isPlanned
                        ? 'border-[#F1E8CF] bg-[#F1E8CF]/14 text-[#F1E8CF] opacity-100'
                        : 'border-[#64D98B] bg-[#64D98B]/18 text-[#64D98B] opacity-100'
                      : isPlanned
                        ? 'border-[#F1E8CF]/45 bg-[#171C24] text-[#929B9A] opacity-65 hover:border-[#F1E8CF] hover:opacity-100'
                        : 'border-[#2A333E] bg-[#171C24] text-[#929B9A] opacity-65 hover:border-[#369C68] hover:text-[#E7E9E8] hover:opacity-100'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-[1px] ${
                      isActive ? (isPlanned ? 'bg-[#F1E8CF]' : 'bg-[#64D98B]') : 'bg-[#2A333E]'
                    }`}
                  />
                  <span>{skill.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <SectionShell
      id="stack-map"
      headingId="stack-map-heading"
      visualFirstOnDesktop={false}
      columnsClassName="lg:grid-cols-[0.82fr_1.18fr]"
      textColumn={textColumn}
      visualColumn={visualColumn}
    />
  );
}
