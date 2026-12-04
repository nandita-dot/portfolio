import { useEffect, useMemo, useRef, useState } from 'react';
import { usePointer } from '../context/PointerContext';
import { projects } from '../data/projects';
import { skills } from '../data/skills';
import type { PortfolioItem, SkillCluster } from '../data/types';
import { StatusBadge } from './StatusBadge';

interface HeroFieldCanvasProps {
  onSelectProject: (item: PortfolioItem) => void;
}

interface FieldNode {
  id: string;
  kind: 'skill' | 'project';
  label: string;
  cluster: SkillCluster;
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  driftSpeed: number;
  driftAmp: number;
  isHollowOrDashed: boolean;
  project?: PortfolioItem;
}

interface HoveredNodeInfo {
  project: PortfolioItem;
  x: number;
  y: number;
}

const CLUSTERS: SkillCluster[] = [
  'AI/ML',
  'Backend',
  'Data',
  'Systems and tools',
  'Hardware and IoT',
];

// Normalized (0..1) cluster centers for desktop vs narrow viewports
const DESKTOP_CLUSTER_CENTERS: Record<SkillCluster, [number, number]> = {
  'AI/ML': [0.71, 0.17],
  Backend: [0.89, 0.44],
  Data: [0.64, 0.61],
  'Systems and tools': [0.56, 0.28],
  'Hardware and IoT': [0.84, 0.86],
};

const COMPACT_CLUSTER_CENTERS: Record<SkillCluster, [number, number]> = {
  'AI/ML': [0.16, 0.81],
  Backend: [0.84, 0.81],
  Data: [0.50, 0.95],
  'Systems and tools': [0.16, 0.10],
  'Hardware and IoT': [0.84, 0.10],
};

// Fixed normalized anchors for the public named project/research nodes
const DESKTOP_PROJECT_ANCHORS: Record<string, [number, number]> = {
  vaayana: [0.59, 0.46],
  'customer-feedback-intelligence': [0.74, 0.25],
  roadsafe: [0.89, 0.27],
  movieverse: [0.87, 0.56],
  revia: [0.64, 0.72],
  ledgerflow: [0.75, 0.48],
  'issue-escalation-research': [0.60, 0.21],
  'sensor-drift-chapter': [0.83, 0.75],
  'butterfly-claw-clip': [0.69, 0.86],
};

const COMPACT_PROJECT_ANCHORS: Record<string, [number, number]> = {
  vaayana: [0.22, 0.75],
  'customer-feedback-intelligence': [0.52, 0.72],
  roadsafe: [0.80, 0.75],
  movieverse: [0.30, 0.86],
  revia: [0.70, 0.86],
  ledgerflow: [0.50, 0.89],
  'issue-escalation-research': [0.22, 0.16],
  'sensor-drift-chapter': [0.78, 0.16],
  'butterfly-claw-clip': [0.50, 0.13],
};

// Deterministic pseudo-random generator so SSR/resize doesn't jump wildly
function seeded(index: number) {
  const x = Math.sin(index * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function HeroFieldCanvas({ onSelectProject }: HeroFieldCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<FieldNode[]>([]);
  const sizeRef = useRef({ width: 1200, height: 760, dpr: 1 });
  const isVisibleRef = useRef(true);
  const touchPointerRef = useRef({ x: 0, y: 0, active: false });
  const hoveredIdRef = useRef<string | null>(null);

  const [hoveredInfo, setHoveredInfo] = useState<HoveredNodeInfo | null>(null);
  const [containerSize, setContainerSize] = useState({ width: 1200, height: 760 });

  const { isFinePointer, prefersReducedMotion, setCursorMode, subscribeFrame } = usePointer();

  const publicProjects = useMemo(
    () => projects.filter((p) => p.visibility === 'public'),
    [],
  );

  // Build / re-layout nodes when viewport dimensions change
  const buildNodes = (width: number, height: number) => {
    const isDesktop = width >= 920;
    const centers = isDesktop ? DESKTOP_CLUSTER_CENTERS : COMPACT_CLUSTER_CENTERS;
    const projectAnchors = isDesktop ? DESKTOP_PROJECT_ANCHORS : COMPACT_PROJECT_ANCHORS;

    // Area-scaled skill node count (capped between 20 and 48)
    const targetSkillCount = Math.min(
      48,
      Math.max(20, Math.floor((width * height) / 25000)),
    );

    const activeSkills = skills.slice(0, targetSkillCount);
    const nextNodes: FieldNode[] = [];

    activeSkills.forEach((skill, idx) => {
      const [cx, cy] = centers[skill.cluster];
      const angle = seeded(idx + 1) * Math.PI * 2;
      const spreadX = (isDesktop ? 0.14 : 0.18) * (0.35 + seeded(idx + 31) * 0.85);
      const spreadY = (isDesktop ? 0.14 : 0.08) * (0.35 + seeded(idx + 67) * 0.85);
      const hx = Math.min(0.95, Math.max(0.05, cx + Math.cos(angle) * spreadX)) * width;
      const hy = Math.min(0.94, Math.max(0.08, cy + Math.sin(angle) * spreadY)) * height;

      nextNodes.push({
        id: `skill-${skill.id}`,
        kind: 'skill',
        label: skill.name,
        cluster: skill.cluster,
        homeX: hx,
        homeY: hy,
        x: hx,
        y: hy,
        vx: 0,
        vy: 0,
        radius: 2.3 + seeded(idx + 97) * 1.4,
        phase: seeded(idx + 131) * Math.PI * 2,
        driftSpeed: 0.00045 + seeded(idx + 157) * 0.00035,
        driftAmp: 5 + seeded(idx + 181) * 7,
        isHollowOrDashed: Boolean(skill.inProgressOnly),
      });
    });

    publicProjects.forEach((proj, idx) => {
      const anchor = projectAnchors[proj.id] ?? [0.72, 0.5];
      const hx = anchor[0] * width;
      const hy = anchor[1] * height;
      const isHollowOrDashed =
        proj.status === 'In progress' || proj.status === 'Submitted, awaiting decision';

      nextNodes.push({
        id: `project-${proj.id}`,
        kind: 'project',
        label: proj.shortTitle,
        cluster: proj.cluster,
        homeX: hx,
        homeY: hy,
        x: hx,
        y: hy,
        vx: 0,
        vy: 0,
        radius: isDesktop ? 7.5 : 6.2,
        phase: seeded(idx + 211) * Math.PI * 2,
        driftSpeed: 0.0004 + seeded(idx + 229) * 0.0002,
        driftAmp: 4,
        isHollowOrDashed,
        project: proj,
      });
    });

    nodesRef.current = nextNodes;
  };

  // Draw one frame onto canvas
  const drawFrame = (
    now: number,
    pointerLocalX: number,
    pointerLocalY: number,
    pointerInside: boolean,
    isStatic: boolean,
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height, dpr } = sizeRef.current;
    const nodes = nodesRef.current;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    const attractRadius = Math.min(200, Math.max(130, width * 0.16));
    const linkRadius = Math.min(138, Math.max(96, width * 0.11));
    const pointerLinkRadius = Math.min(165, Math.max(120, width * 0.14));

    let nextHoveredId: string | null = null;
    let bestHoverDist = 28;

    // 1. Update physics (skipped in reduced-motion static mode)
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!isStatic) {
        const idleX = n.homeX + Math.cos(now * n.driftSpeed + n.phase) * n.driftAmp;
        const idleY = n.homeY + Math.sin(now * n.driftSpeed * 0.85 + n.phase) * n.driftAmp;

        let targetX = idleX;
        let targetY = idleY;

        if (pointerInside) {
          const dx = pointerLocalX - n.x;
          const dy = pointerLocalY - n.y;
          const dist = Math.hypot(dx, dy);

          if (dist < attractRadius && dist > 1) {
            const strength = Math.pow(1 - dist / attractRadius, 1.35) * (n.kind === 'project' ? 0.22 : 0.38);
            targetX = idleX + dx * strength;
            targetY = idleY + dy * strength;
          }
        }

        n.vx = (n.vx + (targetX - n.x) * 0.065) * 0.82;
        n.vy = (n.vy + (targetY - n.y) * 0.065) * 0.82;
        n.x += n.vx;
        n.y += n.vy;
      }

      if (pointerInside && n.kind === 'project') {
        const d = Math.hypot(pointerLocalX - n.x, pointerLocalY - n.y);
        if (d < bestHoverDist) {
          bestHoverDist = d;
          nextHoveredId = n.id;
        }
      }
    }

    if (nextHoveredId !== hoveredIdRef.current) {
      hoveredIdRef.current = nextHoveredId;
      const found = nodes.find((node) => node.id === nextHoveredId);
      if (found?.project) {
        setHoveredInfo({ project: found.project, x: found.x, y: found.y });
        setCursorMode('view');
      } else {
        setHoveredInfo(null);
        setCursorMode('default');
      }
    } else if (nextHoveredId) {
      const found = nodes.find((node) => node.id === nextHoveredId);
      if (found?.project) {
        // Keep tooltip tracking gently without excess state churn (threshold > 1.5px)
        setHoveredInfo((prev) => {
          if (!prev) return { project: found.project!, x: found.x, y: found.y };
          if (Math.abs(prev.x - found.x) > 1.5 || Math.abs(prev.y - found.y) > 1.5) {
            return { project: found.project!, x: found.x, y: found.y };
          }
          return prev;
        });
      }
    }

    // 2. Subtle cluster labels in the background (skip if too close to any project node)
    const isDesktop = width >= 920;
    const centers = isDesktop ? DESKTOP_CLUSTER_CENTERS : COMPACT_CLUSTER_CENTERS;
    ctx.font = '500 11px "Public Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    CLUSTERS.forEach((cluster) => {
      const [cx, cy] = centers[cluster];
      const lx = cx * width;
      const ly = cy * height;
      const tooClose = nodes.some(
        (n) => n.kind === 'project' && Math.hypot(n.x - lx, n.y - ly) < 46,
      );
      if (tooClose) return;
      ctx.fillStyle = 'rgba(154, 161, 196, 0.30)';
      ctx.fillText(cluster, lx, ly);
    });

    // 3. Draw links between nearby nodes
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        if (dist < linkRadius) {
          const alpha = (1 - dist / linkRadius) * 0.28;
          const involvesHover = a.id === hoveredIdRef.current || b.id === hoveredIdRef.current;
          ctx.strokeStyle = involvesHover
            ? `rgba(255, 184, 107, ${(alpha * 1.8).toFixed(3)})`
            : `rgba(42, 48, 82, ${(alpha * 2.2).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // 4. Draw links from pointer (temporary node) to nearby nodes
    if (pointerInside && !isStatic) {
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const dist = Math.hypot(pointerLocalX - n.x, pointerLocalY - n.y);
        if (dist < pointerLinkRadius) {
          const alpha = (1 - dist / pointerLinkRadius) * 0.45;
          ctx.strokeStyle =
            n.id === hoveredIdRef.current
              ? `rgba(255, 184, 107, ${alpha.toFixed(3)})`
              : `rgba(139, 124, 255, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(pointerLocalX, pointerLocalY);
          ctx.lineTo(n.x, n.y);
          ctx.stroke();
        }
      }
    }

    // 5. Draw nodes
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const isHovered = n.id === hoveredIdRef.current;

      if (n.kind === 'skill') {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        if (n.isHollowOrDashed) {
          ctx.strokeStyle = 'rgba(139, 124, 255, 0.45)';
          ctx.lineWidth = 1;
          ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(139, 124, 255, 0.42)';
          ctx.fill();
        }
        continue;
      }

      // Project / Research larger named node
      const ringRadius = isHovered ? n.radius + 5 : n.radius + 3;

      // Soft outer halo
      const grad = ctx.createRadialGradient(n.x, n.y, 1, n.x, n.y, ringRadius * 2.4);
      grad.addColorStop(
        0,
        isHovered ? 'rgba(255, 184, 107, 0.34)' : 'rgba(139, 124, 255, 0.24)',
      );
      grad.addColorStop(1, 'rgba(15, 18, 34, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(n.x, n.y, ringRadius * 2.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      if (n.isHollowOrDashed) {
        // Hollow dashed ring for In progress (LedgerFlow) & Submitted research
        ctx.beginPath();
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = isHovered ? '#FFB86B' : '#8B7CFF';
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.setLineDash([]);
        ctx.fillStyle = '#0F1222';
        ctx.arc(n.x, n.y, Math.max(2, n.radius - 2.5), 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Solid node for completed / implemented / deployed / hackathon work
        ctx.beginPath();
        ctx.fillStyle = isHovered ? '#FFB86B' : '#8B7CFF';
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = '#E8EAF6';
        ctx.arc(n.x, n.y, Math.max(2, n.radius * 0.36), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Node label (shown cleanly on desktop or compact screens without clipping)
      if (width >= 420 || isHovered) {
        ctx.font = isHovered
          ? '600 12px "Public Sans", system-ui, sans-serif'
          : '500 11.5px "Public Sans", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        const labelY = n.y + n.radius + 7;
        const textWidth = ctx.measureText(n.label).width;
        const clampedX = Math.min(width - textWidth / 2 - 12, Math.max(textWidth / 2 + 12, n.x));

        ctx.fillStyle = isHovered ? '#FFB86B' : 'rgba(232, 234, 246, 0.86)';
        ctx.fillText(n.label, clampedX, labelY);
      }
    }

    ctx.restore();
  };

  // ResizeObserver & DPR handling
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(300, Math.floor(rect.width));
      const height = Math.max(420, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      sizeRef.current = { width, height, dpr };
      setContainerSize({ width, height });

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      buildNodes(width, height);
      drawFrame(performance.now(), 0, 0, false, prefersReducedMotion);
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);

    return () => ro.disconnect();
  }, [prefersReducedMotion, publicProjects]);

  // IntersectionObserver to pause simulation when hero is off-screen
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const io = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    io.observe(container);
    return () => io.disconnect();
  }, []);

  // Subscribe to single shared rAF loop
  useEffect(() => {
    if (prefersReducedMotion) {
      drawFrame(performance.now(), 0, 0, false, true);
      return;
    }

    return subscribeFrame(({ rawX, rawY, active, now }) => {
      if (!isVisibleRef.current || document.hidden) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      let localX = 0;
      let localY = 0;
      let inside = false;

      if (touchPointerRef.current.active) {
        localX = touchPointerRef.current.x;
        localY = touchPointerRef.current.y;
        inside = true;
      } else if (active && isFinePointer) {
        localX = rawX - rect.left;
        localY = rawY - rect.top;
        inside =
          localX >= -40 &&
          localX <= rect.width + 40 &&
          localY >= -40 &&
          localY <= rect.height + 40;
      }

      drawFrame(now, localX, localY, inside, false);
    });
  }, [isFinePointer, prefersReducedMotion, subscribeFrame]);

  // Cleanup cursor mode on unmount
  useEffect(() => {
    return () => setCursorMode('default');
  }, [setCursorMode]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;

    let closest: FieldNode | null = null;
    let bestDist = 32;
    for (const n of nodesRef.current) {
      if (n.kind !== 'project') continue;
      const d = Math.hypot(lx - n.x, ly - n.y);
      if (d < bestDist) {
        bestDist = d;
        closest = n;
      }
    }

    if (closest?.project) {
      onSelectProject(closest.project);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const touch = e.touches[0];
    const canvas = canvasRef.current;
    if (!touch || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    touchPointerRef.current = {
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
      active: true,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const touch = e.touches[0];
    const canvas = canvasRef.current;
    if (!touch || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    touchPointerRef.current = {
      x: touch.clientX - rect.left,
      y: touch.clientY - rect.top,
      active: true,
    };
  };

  const handleTouchEnd = () => {
    touchPointerRef.current.active = false;
  };

  // Clamp tooltip inside container bounds
  const tooltipStyle = useMemo(() => {
    if (!hoveredInfo) return undefined;
    const boxW = Math.min(288, containerSize.width - 24);
    const left = Math.min(
      Math.max(12, hoveredInfo.x - boxW / 2),
      Math.max(12, containerSize.width - boxW - 12),
    );
    const placeAbove = hoveredInfo.y > 175;
    const top = placeAbove
      ? Math.max(16, hoveredInfo.y - 134)
      : Math.min(containerSize.height - 130, hoveredInfo.y + 22);
    return { left, top, width: boxW };
  }, [hoveredInfo, containerSize]);

  return (
    <div ref={containerRef} className="absolute inset-0 z-0 overflow-hidden">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        aria-label="Interactive network of Nandita Nair's skills, projects, and submitted research"
        className="block h-full w-full touch-pan-y"
      />

      {/* Hovered project/research node summary card */}
      {hoveredInfo && tooltipStyle && (
        <div
          role="status"
          aria-live="polite"
          style={tooltipStyle}
          className="pointer-events-none absolute z-20 rounded-[14px] border border-[#FFB86B]/50 bg-[#171B33] p-3.5 shadow-xl"
        >
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[#FFB86B]">
              {hoveredInfo.project.shortTitle}
            </span>
          </div>
          <div className="mb-2">
            <StatusBadge status={hoveredInfo.project.status} />
          </div>
          <p className="line-clamp-2 text-xs leading-relaxed text-[#E8EAF6]/90">
            {hoveredInfo.project.summary}
          </p>
        </div>
      )}
    </div>
  );
}
