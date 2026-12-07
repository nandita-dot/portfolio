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
  priority: number;
  project?: PortfolioItem;
}

interface HoveredNodeInfo {
  project: PortfolioItem;
  x: number;
  y: number;
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

const CLUSTERS: SkillCluster[] = [
  'AI/ML',
  'Backend',
  'Data',
  'Systems and tools',
  'Hardware and IoT',
];

// Normalized anchors scoped strictly inside the right-side graph panel (0..1)
const CLUSTER_CENTERS: Record<SkillCluster, [number, number]> = {
  'AI/ML': [0.36, 0.26],
  Backend: [0.68, 0.44],
  Data: [0.36, 0.62],
  'Systems and tools': [0.70, 0.22],
  'Hardware and IoT': [0.68, 0.78],
};

const PROJECT_ANCHORS: Record<string, [number, number]> = {
  'issue-escalation-research': [0.24, 0.16],
  'customer-feedback-intelligence': [0.54, 0.22],
  roadsafe: [0.80, 0.17],
  vaayana: [0.20, 0.46],
  ledgerflow: [0.50, 0.49],
  movieverse: [0.80, 0.47],
  revia: [0.24, 0.76],
  'butterfly-claw-clip': [0.52, 0.80],
  'sensor-drift-chapter': [0.79, 0.74],
};

const PROJECT_PRIORITY: Record<string, number> = {
  vaayana: 1,
  ledgerflow: 2,
  roadsafe: 3,
  movieverse: 4,
  'customer-feedback-intelligence': 5,
  revia: 6,
  'butterfly-claw-clip': 7,
  'issue-escalation-research': 8,
  'sensor-drift-chapter': 9,
};

function seeded(index: number) {
  const x = Math.sin(index * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val));
}

function rectsOverlap(a: Rect, b: Rect, padX = 4, padY = 3): boolean {
  return !(
    a.x + a.w + padX <= b.x ||
    b.x + b.w + padX <= a.x ||
    a.y + a.h + padY <= b.y ||
    b.y + b.h + padY <= a.y
  );
}

function rectIntersectsCircle(rect: Rect, cx: number, cy: number, r: number): boolean {
  const closestX = clamp(cx, rect.x, rect.x + rect.w);
  const closestY = clamp(cy, rect.y, rect.y + rect.h);
  const dx = cx - closestX;
  const dy = cy - closestY;
  return dx * dx + dy * dy < r * r;
}

interface CanvasPalette {
  accentHex: string;
  accentRgb: string;
  secondaryRgb: string;
  headingHex: string;
  headingRgb: string;
  inkRgb: string;
  mutedRgb: string;
  charcoalHex: string;
  charcoalRgb: string;
  surfaceRgb: string;
}

function hexToRgbTriplet(hex: string, fallback: string): string {
  const clean = hex.trim().replace(/^#/, '');
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return Number.isNaN(r) ? fallback : `${r}, ${g}, ${b}`;
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return Number.isNaN(r) ? fallback : `${r}, ${g}, ${b}`;
  }
  return fallback;
}

function readCanvasPalette(): CanvasPalette {
  if (typeof document === 'undefined') {
    return {
      accentHex: '#64D98B',
      accentRgb: '100, 217, 139',
      secondaryRgb: '54, 156, 104',
      headingHex: '#F1E8CF',
      headingRgb: '241, 232, 207',
      inkRgb: '231, 233, 232',
      mutedRgb: '146, 155, 154',
      charcoalHex: '#0D1015',
      charcoalRgb: '13, 16, 21',
      surfaceRgb: '23, 28, 36',
    };
  }
  const styles = getComputedStyle(document.documentElement);
  const accentHex = styles.getPropertyValue('--green-terminal').trim() || '#64D98B';
  const secondaryHex = styles.getPropertyValue('--green-secondary').trim() || '#369C68';
  const headingHex = styles.getPropertyValue('--cream-contrast').trim() || '#F1E8CF';
  const inkHex = styles.getPropertyValue('--text-main').trim() || '#E7E9E8';
  const mutedHex = styles.getPropertyValue('--text-muted').trim() || '#929B9A';
  const charcoalHex = styles.getPropertyValue('--bg-charcoal').trim() || '#0D1015';
  const surfaceHex = styles.getPropertyValue('--bg-surface').trim() || '#171C24';

  return {
    accentHex,
    accentRgb: hexToRgbTriplet(accentHex, '100, 217, 139'),
    secondaryRgb: hexToRgbTriplet(secondaryHex, '54, 156, 104'),
    headingHex,
    headingRgb: hexToRgbTriplet(headingHex, '241, 232, 207'),
    inkRgb: hexToRgbTriplet(inkHex, '231, 233, 232'),
    mutedRgb: hexToRgbTriplet(mutedHex, '146, 155, 154'),
    charcoalHex,
    charcoalRgb: hexToRgbTriplet(charcoalHex, '13, 16, 21'),
    surfaceRgb: hexToRgbTriplet(surfaceHex, '23, 28, 36'),
  };
}

export function HeroFieldCanvas({ onSelectProject }: HeroFieldCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nodesRef = useRef<FieldNode[]>([]);
  const sizeRef = useRef({ width: 520, height: 390, dpr: 1 });
  const isVisibleRef = useRef(true);
  const touchPointerRef = useRef({ x: 0, y: 0, active: false });
  const hoveredIdRef = useRef<string | null>(null);
  const paletteRef = useRef<CanvasPalette>(readCanvasPalette());

  const [hoveredInfo, setHoveredInfo] = useState<HoveredNodeInfo | null>(null);
  const [containerSize, setContainerSize] = useState({ width: 520, height: 390 });

  const { isFinePointer, prefersReducedMotion, setCursorMode, subscribeFrame } = usePointer();

  const publicProjects = useMemo(
    () => projects.filter((p) => p.visibility === 'public'),
    [],
  );

  const buildNodes = (width: number, height: number) => {
    const isWidePanel = width >= 440;
    const padX = Math.max(24, width * 0.08);
    const padY = Math.max(24, height * 0.09);

    const targetSkillCount = Math.min(
      34,
      Math.max(16, Math.floor((width * height) / 7200)),
    );

    const activeSkills = skills.slice(0, targetSkillCount);
    const nextNodes: FieldNode[] = [];

    activeSkills.forEach((skill, idx) => {
      const [cx, cy] = CLUSTER_CENTERS[skill.cluster];
      const angle = seeded(idx + 1) * Math.PI * 2;
      const spreadX = 0.22 * (0.28 + seeded(idx + 31) * 0.85);
      const spreadY = 0.20 * (0.28 + seeded(idx + 67) * 0.85);
      const hx = clamp(
        (cx + Math.cos(angle) * spreadX) * width,
        14,
        width - 14,
      );
      const hy = clamp(
        (cy + Math.sin(angle) * spreadY) * height,
        14,
        height - 14,
      );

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
        radius: 2 + seeded(idx + 97) * 1.1,
        phase: seeded(idx + 131) * Math.PI * 2,
        driftSpeed: 0.00042 + seeded(idx + 157) * 0.0003,
        driftAmp: 3.5 + seeded(idx + 181) * 4.5,
        isHollowOrDashed: Boolean(skill.inProgressOnly),
        priority: 99,
      });
    });

    publicProjects.forEach((proj, idx) => {
      const anchor = PROJECT_ANCHORS[proj.id] ?? [0.5, 0.5];
      const hx = clamp(anchor[0] * width, padX, width - padX);
      const hy = clamp(anchor[1] * height, padY, height - padY);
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
        radius: isWidePanel ? 6 : 5.2,
        phase: seeded(idx + 211) * Math.PI * 2,
        driftSpeed: 0.00038 + seeded(idx + 229) * 0.0002,
        driftAmp: 3,
        isHollowOrDashed,
        priority: PROJECT_PRIORITY[proj.id] ?? 20,
        project: proj,
      });
    });

    nodesRef.current = nextNodes;
  };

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

    // Strictly clip all rendered nodes, rings, links, and labels inside the panel bounds
    ctx.beginPath();
    ctx.rect(0, 0, width, height);
    ctx.clip();

    const attractRadius = Math.min(150, Math.max(90, width * 0.28));
    const linkRadius = Math.min(115, Math.max(75, width * 0.22));
    const pointerLinkRadius = Math.min(130, Math.max(85, width * 0.24));

    let nextHoveredId: string | null = null;
    let bestHoverDist = 26;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const safeMarginX = n.kind === 'project' ? 22 : 10;
      const safeMarginY = n.kind === 'project' ? 22 : 10;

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
            const strength =
              Math.pow(1 - dist / attractRadius, 1.35) *
              (n.kind === 'project' ? 0.16 : 0.28);
            targetX = idleX + dx * strength;
            targetY = idleY + dy * strength;
          }
        }

        targetX = clamp(targetX, safeMarginX, width - safeMarginX);
        targetY = clamp(targetY, safeMarginY, height - safeMarginY);

        n.vx = (n.vx + (targetX - n.x) * 0.07) * 0.82;
        n.vy = (n.vy + (targetY - n.y) * 0.07) * 0.82;
        n.x = clamp(n.x + n.vx, safeMarginX, width - safeMarginX);
        n.y = clamp(n.y + n.vy, safeMarginY, height - safeMarginY);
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
        setHoveredInfo((prev) => {
          if (!prev) return { project: found.project!, x: found.x, y: found.y };
          if (Math.abs(prev.x - found.x) > 1.5 || Math.abs(prev.y - found.y) > 1.5) {
            return { project: found.project!, x: found.x, y: found.y };
          }
          return prev;
        });
      }
    }

    const p = paletteRef.current;

    // Links between nearby nodes
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        if (dist < linkRadius) {
          const alpha = (1 - dist / linkRadius) * 0.25;
          const involvesHover = a.id === hoveredIdRef.current || b.id === hoveredIdRef.current;
          ctx.strokeStyle = involvesHover
            ? `rgba(${p.headingRgb}, ${(alpha * 1.9).toFixed(3)})`
            : `rgba(${p.secondaryRgb}, ${(alpha * 1.65).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Pointer temporary links
    if (pointerInside && !isStatic) {
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const dist = Math.hypot(pointerLocalX - n.x, pointerLocalY - n.y);
        if (dist < pointerLinkRadius) {
          const alpha = (1 - dist / pointerLinkRadius) * 0.42;
          ctx.strokeStyle =
            n.id === hoveredIdRef.current
              ? `rgba(${p.headingRgb}, ${alpha.toFixed(3)})`
              : `rgba(${p.accentRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(pointerLocalX, pointerLocalY);
          ctx.lineTo(n.x, n.y);
          ctx.stroke();
        }
      }
    }

    // Draw skill nodes & project nodes
    const projectNodes: FieldNode[] = [];

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const isHovered = n.id === hoveredIdRef.current;

      if (n.kind === 'skill') {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        if (n.isHollowOrDashed) {
          ctx.strokeStyle = `rgba(${p.headingRgb}, 0.4)`;
          ctx.lineWidth = 1;
          ctx.stroke();
        } else {
          ctx.fillStyle = `rgba(${p.accentRgb}, 0.36)`;
          ctx.fill();
        }
        continue;
      }

      projectNodes.push(n);

      const ringRadius = isHovered ? n.radius + 5 : n.radius + 3;
      const grad = ctx.createRadialGradient(n.x, n.y, 1, n.x, n.y, ringRadius * 2.2);
      grad.addColorStop(
        0,
        isHovered ? `rgba(${p.headingRgb}, 0.32)` : `rgba(${p.accentRgb}, 0.24)`,
      );
      grad.addColorStop(1, `rgba(${p.charcoalRgb}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(n.x, n.y, ringRadius * 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      if (n.isHollowOrDashed) {
        ctx.beginPath();
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = isHovered ? p.headingHex : p.accentHex;
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.setLineDash([]);
        ctx.fillStyle = p.charcoalHex;
        ctx.arc(n.x, n.y, Math.max(2, n.radius - 2.2), 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.fillStyle = isHovered ? p.headingHex : p.accentHex;
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.fillStyle = p.charcoalHex;
        ctx.arc(n.x, n.y, Math.max(1.8, n.radius * 0.35), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Dynamic Collision-Aware Project Label Placement (hovered first, then priority order)
    const sortedForLabels = [...projectNodes].sort((a, b) => {
      if (a.id === hoveredIdRef.current) return -1;
      if (b.id === hoveredIdRef.current) return 1;
      return a.priority - b.priority;
    });

    const placedLabelRects: Rect[] = [];
    const baseFontSize = width >= 460 ? 10.5 : width >= 360 ? 9.5 : 9;
    const edgePad = 6;

    const labelsToDraw: Array<{
      node: FieldNode;
      rect: Rect;
      fontSize: number;
      isHovered: boolean;
    }> = [];

    for (const n of sortedForLabels) {
      const isHovered = n.id === hoveredIdRef.current;
      const fontSize = isHovered ? baseFontSize + 1 : baseFontSize;
      ctx.font = `${isHovered ? 600 : 500} ${fontSize}px "JetBrains Mono", monospace`;

      const textW = ctx.measureText(n.label).width;
      const boxW = Math.ceil(textW + 10);
      const boxH = Math.ceil(fontSize + 6);

      // 4 candidate positions around the node: below, above, right, left
      const candidates: Rect[] = [
        {
          x: clamp(Math.round(n.x - boxW / 2), edgePad, width - boxW - edgePad),
          y: Math.round(n.y + n.radius + 5),
          w: boxW,
          h: boxH,
        },
        {
          x: clamp(Math.round(n.x - boxW / 2), edgePad, width - boxW - edgePad),
          y: Math.round(n.y - n.radius - 5 - boxH),
          w: boxW,
          h: boxH,
        },
        {
          x: Math.round(n.x + n.radius + 7),
          y: clamp(Math.round(n.y - boxH / 2), edgePad, height - boxH - edgePad),
          w: boxW,
          h: boxH,
        },
        {
          x: Math.round(n.x - n.radius - 7 - boxW),
          y: clamp(Math.round(n.y - boxH / 2), edgePad, height - boxH - edgePad),
          w: boxW,
          h: boxH,
        },
      ];

      let chosen: Rect | null = null;
      for (const cand of candidates) {
        // Must fit cleanly inside safe canvas bounds
        if (
          cand.x < edgePad ||
          cand.y < edgePad ||
          cand.x + cand.w > width - edgePad ||
          cand.y + cand.h > height - edgePad
        ) {
          continue;
        }

        // Must not overlap any already placed label
        const hitsLabel = placedLabelRects.some((r) => rectsOverlap(cand, r, 5, 4));
        if (hitsLabel) continue;

        // Must not overlap any project node circle (including its own dot)
        const hitsNode = projectNodes.some((pn) =>
          rectIntersectsCircle(cand, pn.x, pn.y, pn.radius + 4),
        );
        if (hitsNode) continue;

        chosen = cand;
        break;
      }

      // If no clean non-overlapping slot exists on narrow viewports, hide secondary label cleanly
      if (!chosen) continue;

      placedLabelRects.push(chosen);
      labelsToDraw.push({ node: n, rect: chosen, fontSize, isHovered });
    }

    // Draw faint cluster captions only on wider panels where they avoid all nodes and placed labels
    if (width >= 430) {
      ctx.font = '500 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      CLUSTERS.forEach((cluster) => {
        const [cx, cy] = CLUSTER_CENTERS[cluster];
        const lx = cx * width;
        const ly = cy * height;
        const cWidth = ctx.measureText(cluster).width + 8;
        const cRect: Rect = { x: lx - cWidth / 2, y: ly - 7, w: cWidth, h: 14 };
        if (
          cRect.x < 8 ||
          cRect.y < 8 ||
          cRect.x + cRect.w > width - 8 ||
          cRect.y + cRect.h > height - 8
        ) {
          return;
        }
        const overlapsPlaced = placedLabelRects.some((r) => rectsOverlap(cRect, r, 6, 4));
        const overlapsNode = projectNodes.some((pn) =>
          rectIntersectsCircle(cRect, pn.x, pn.y, pn.radius + 14),
        );
        if (overlapsPlaced || overlapsNode) return;

        ctx.fillStyle = `rgba(${p.mutedRgb}, 0.28)`;
        ctx.fillText(cluster, lx, ly);
      });
    }

    // Draw collision-free project label pills on top of links
    for (const item of labelsToDraw) {
      const { node, rect, fontSize, isHovered } = item;
      ctx.fillStyle = isHovered ? `rgba(${p.surfaceRgb}, 0.92)` : `rgba(${p.charcoalRgb}, 0.84)`;
      ctx.beginPath();
      ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 4);
      ctx.fill();

      if (isHovered) {
        ctx.strokeStyle = `rgba(${p.accentRgb}, 0.72)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      ctx.font = `${isHovered ? 600 : 500} ${fontSize}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isHovered ? p.headingHex : `rgba(${p.inkRgb}, 0.92)`;
      ctx.fillText(node.label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 0.5);
    }

    ctx.restore();
  };

  useEffect(() => {
    const syncPalette = () => {
      paletteRef.current = readCanvasPalette();
      drawFrame(performance.now(), 0, 0, false, prefersReducedMotion);
    };
    syncPalette();
    const observer = new MutationObserver(syncPalette);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(260, Math.floor(rect.width));
      const height = Math.max(260, Math.floor(rect.height));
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

  useEffect(() => {
    const syncPalette = () => {
      paletteRef.current = readCanvasPalette();
      drawFrame(performance.now(), 0, 0, false, prefersReducedMotion);
    };
    syncPalette();
    const observer = new MutationObserver(syncPalette);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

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
          localX >= -20 &&
          localX <= rect.width + 20 &&
          localY >= -20 &&
          localY <= rect.height + 20;
      }

      drawFrame(now, localX, localY, inside, false);
    });
  }, [isFinePointer, prefersReducedMotion, subscribeFrame]);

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
    let bestDist = 30;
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

  const tooltipStyle = useMemo(() => {
    if (!hoveredInfo) return undefined;
    const boxW = Math.min(272, Math.max(200, containerSize.width - 20));
    const left = clamp(hoveredInfo.x - boxW / 2, 10, containerSize.width - boxW - 10);
    const placeAbove = hoveredInfo.y > 160;
    const estH = 124;
    const top = placeAbove
      ? Math.max(10, hoveredInfo.y - estH - 12)
      : Math.min(Math.max(10, containerSize.height - estH - 10), hoveredInfo.y + 18);
    return { left, top, width: boxW };
  }, [hoveredInfo, containerSize]);

  return (
    <div ref={containerRef} className="relative h-full w-full overflow-hidden">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        aria-label="Interactive network of Nandita Nair's skills, projects, and submitted research"
        className="block h-full w-full touch-pan-y"
      />

      {hoveredInfo && tooltipStyle && (
        <div
          role="status"
          aria-live="polite"
          style={tooltipStyle}
          className="pointer-events-none absolute z-20 rounded-[10px] border border-accent bg-surface/95 p-3 shadow-xl backdrop-blur-xs"
        >
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="font-mono-code text-xs font-semibold text-accent">
              {hoveredInfo.project.shortTitle}
            </span>
          </div>
          <div className="mb-1.5">
            <StatusBadge status={hoveredInfo.project.status} />
          </div>
          <p className="line-clamp-2 text-[11px] leading-relaxed text-ink/90">
            {hoveredInfo.project.summary}
          </p>
        </div>
      )}
    </div>
  );
}
