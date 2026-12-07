import { useMemo, useState } from 'react';
import { projects } from '../data/projects';
import { researchItems } from '../data/research';
import type { PortfolioItem } from '../data/types';
import { useScreenMode, useShortScreenHeight } from '../hooks/useScreenMode';
import { SectionShell } from './SectionShell';
import { StatusBadge } from './StatusBadge';

interface ResearchSectionProps {
  onSelectProject: (item: PortfolioItem) => void;
}

function EscalationPipelineGraphic() {
  return (
    <div className="rounded-[12px] border border-line bg-canvas p-4">
      <p className="font-mono-code mb-2.5 text-xs font-semibold text-accent">
        // chronological_validation.pipeline
      </p>
      <svg viewBox="0 0 540 210" shapeRendering="crispEdges" className="h-auto w-full" aria-hidden="true">
        <rect x="8" y="10" width="144" height="190" rx="6" fill="var(--bg-surface)" stroke="var(--border-line)" />
        <text x="20" y="34" fill="var(--cream-contrast)" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
          Temporal signals
        </text>
        {[
          'Issue volume',
          'Trend dynamics',
          'Sentiment context',
          '9 categories',
          '3 platforms',
          '2011 – 2020',
        ].map((sig, i) => (
          <g key={sig}>
            <rect x="20" y={52 + i * 23} width="5" height="5" fill="var(--green-terminal)" />
            <text x="32" y={58 + i * 23} fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="9">
              {sig}
            </text>
          </g>
        ))}

        <path d="M 156 105 H 184" stroke="var(--green-terminal)" strokeWidth="1.8" strokeDasharray="4 3" />

        <rect x="188" y="10" width="212" height="190" rx="6" fill="var(--bg-surface)" stroke="var(--green-secondary)" />
        <text x="202" y="34" fill="var(--cream-contrast)" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
          Chronological CV
        </text>
        <text x="202" y="50" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8.8">
          535,320 reviews · leakage controls
        </text>

        {[0, 1, 2, 3, 4].map((fold) => {
          const y = 66 + fold * 21;
          const tw = 52 + fold * 18;
          return (
            <g key={fold}>
              <rect x="202" y={y} width={tw} height="12" fill="var(--green-secondary)" />
              <rect x={202 + tw + 4} y={y} width="12" height="12" fill="none" stroke="var(--cream-contrast)" strokeDasharray="2 2" />
              <rect x={202 + tw + 20} y={y} width="26" height="12" fill="var(--green-terminal)" />
            </g>
          );
        })}

        <path d="M 404 105 H 426" stroke="var(--green-terminal)" strokeWidth="1.8" strokeDasharray="4 3" />

        <rect x="428" y="28" width="104" height="154" rx="6" fill="var(--bg-surface)" stroke="var(--cream-contrast)" strokeDasharray="4 3" />
        <text x="454" y="64" fill="var(--green-terminal)" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
          PR-AUC
        </text>
        <text x="448" y="80" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
          imbalanced
        </text>
        <line x1="444" y1="100" x2="516" y2="100" stroke="var(--border-line)" />
        <text x="448" y="124" fill="var(--cream-contrast)" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
          TreeSHAP
        </text>
        <text x="440" y="140" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8">
          associations only
        </text>
      </svg>
    </div>
  );
}

function SensorDriftVisual() {
  return (
    <div className="rounded-[12px] border border-line bg-canvas p-4">
      <p className="font-mono-code mb-2.5 text-xs font-semibold text-accent">
        // iot_sensor_drift_synthesis.lab
      </p>
      <svg viewBox="0 0 540 190" className="h-auto w-full" aria-hidden="true">
        <rect x="8" y="14" width="150" height="162" rx="8" fill="var(--bg-surface)" stroke="var(--border-line)" />
        <text x="20" y="36" fill="var(--cream-contrast)" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
          Sensor drift curve
        </text>
        <path d="M 22 142 C 62 138, 102 96, 144 64" fill="none" stroke="var(--cream-contrast)" strokeWidth="2" />
        <path d="M 22 142 C 68 140, 108 134, 144 128" fill="none" stroke="var(--green-terminal)" strokeWidth="2" strokeDasharray="4 3" />

        <path d="M 162 95 H 186" stroke="var(--green-terminal)" strokeWidth="1.8" strokeDasharray="4 3" />

        <rect x="190" y="14" width="160" height="162" rx="8" fill="var(--bg-surface)" stroke="var(--green-secondary)" />
        <text x="206" y="36" fill="var(--green-terminal)" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
          Edge constraints
        </text>
        {[
          ['Memory', 204, 54],
          ['Compute', 274, 54],
          ['Energy', 204, 98],
          ['Latency', 274, 98],
        ].map(([lbl, bx, by]) => (
          <g key={String(lbl)}>
            <rect x={Number(bx)} y={Number(by)} width="62" height="32" rx="5" fill="var(--bg-charcoal)" stroke="var(--border-line)" />
            <text x={Number(bx) + 31} y={Number(by) + 20} textAnchor="middle" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace" fontSize="9">
              {lbl}
            </text>
          </g>
        ))}

        <path d="M 354 95 H 378" stroke="var(--cream-contrast)" strokeWidth="1.8" strokeDasharray="4 3" />

        <rect x="382" y="14" width="150" height="162" rx="8" fill="var(--bg-surface)" stroke="var(--cream-contrast)" strokeDasharray="4 3" />
        <text x="394" y="36" fill="var(--cream-contrast)" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
          Edge directions
        </text>
        {['Lightweight ML', 'Continual learn', 'Self-calibration', 'Explainable drift', 'Federated IoT'].map((d, i) => (
          <text key={d} x="394" y={60 + i * 22} fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
            {d}
          </text>
        ))}
      </svg>
    </div>
  );
}

const ESCALATION_KPIS = [
  { value: '535,320', label: '1-Star Reviews' },
  { value: '3', label: 'Platforms' },
  { value: '9', label: 'Categories' },
  { value: '2011–20', label: 'Time Span' },
] as const;

const IOT_KPIS = [
  { value: '2026', label: 'Vol. 6S3 (IIP)' },
  { value: '7', label: 'Literature Gaps' },
  { value: '5', label: 'Edge Directions' },
  { value: 'Survey', label: 'Book Chapter' },
] as const;

export function ResearchSection({ onSelectProject }: ResearchSectionProps) {
  const isScreenMode = useScreenMode();
  const isShortHeight = useShortScreenHeight();
  const visibleResearch = useMemo(
    () => researchItems.filter((r) => r.visibility === 'public'),
    [],
  );
  const [activeIdx, setActiveIdx] = useState(0);

  const safeIdx = Math.min(activeIdx, Math.max(0, visibleResearch.length - 1));
  const item = visibleResearch[safeIdx];

  const openLinkedProject = (projectId: string) => {
    const match = projects.find((p) => p.id === projectId && p.visibility === 'public');
    if (match) onSelectProject(match);
  };

  if (!item) return null;

  const isEscalation = Boolean(item.cvResults);
  const kpis = isEscalation ? ESCALATION_KPIS : IOT_KPIS;

  const visualColumn = (
    <div className={isScreenMode ? 'space-y-[clamp(0.5rem,1.4dvh,0.875rem)]' : 'space-y-3.5'}>
      <div className={isScreenMode ? '[&_svg]:max-h-[clamp(115px,23dvh,220px)]' : undefined}>
        {isEscalation ? <EscalationPipelineGraphic /> : <SensorDriftVisual />}
      </div>

      {/* Strictly 4 compact KPI cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className={`rounded-[12px] border border-line bg-surface/85 ${
              isShortHeight ? 'p-2.5' : 'p-3.5'
            }`}
          >
            <p className="font-mono-code text-lg font-bold text-accent xl:text-xl">
              {kpi.value}
            </p>
            <p className="font-mono-code mt-0.5 text-xs text-muted">{kpi.label}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const textColumn = (
    <div className={isScreenMode ? 'space-y-[clamp(0.45rem,1.25dvh,1rem)]' : 'space-y-4'}>
      <div>
        <div className="mb-1 flex items-center gap-3">
          <span className="font-pixel text-sm text-accent sm:text-base">
            &gt; LAB_NOTES
          </span>
          <span className="font-mono-code text-xs text-muted">// submitted_manuscripts</span>
        </div>
        <h2 id="research-heading" className="text-section-title font-bold text-heading">
          Research &amp; experiments
        </h2>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={item.status} />
        <span className="font-mono-code text-xs text-muted">
          Notebook 0{safeIdx + 1} / 0{visibleResearch.length}
        </span>
      </div>

      <h3 className={`font-bold leading-snug text-heading ${isShortHeight ? 'line-clamp-2 text-lg xl:text-xl' : 'text-xl xl:text-2xl'}`}>
        {item.title}
      </h3>

      <p className={`font-mono-code text-xs text-muted ${isShortHeight ? 'truncate' : ''}`}>
        {isEscalation
          ? 'IEEE-style conference paper · Acharya Institute of Technology'
          : 'Book chapter · Advances in Sensors & IoT Vol. 6S3 (2026)'}
      </p>

      <p className={`max-w-[54ch] text-sm leading-relaxed text-ink/90 xl:text-base ${isShortHeight ? 'line-clamp-2' : ''}`}>
        {isEscalation
          ? 'Temporal volume, trend, and sentiment signals evaluated with chronological leakage controls and TreeSHAP.'
          : item.summary}
      </p>

      <div className={`rounded-[12px] border border-line bg-surface/85 ${isShortHeight ? 'p-3' : 'p-4'}`}>
        <p className="font-mono-code text-xs font-semibold text-accent">
          {isEscalation ? 'HONEST FINDING' : 'SYNTHESIS TAKEAWAY'}
        </p>
        <p className={`mt-1 text-sm leading-relaxed text-ink xl:text-base ${isShortHeight ? 'line-clamp-2' : ''}`}>
          {isEscalation
            ? 'No single model won every metric: Logistic Regression led PR-AUC; Random Forest led top-20% ranking (associations only).'
            : 'Compares ML drift methods under edge memory, compute, energy, and latency limits.'}
        </p>
      </div>

      {/* Two actions max: Open summary modal + switch manuscript */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => openLinkedProject(item.projectId)}
          className="font-mono-code inline-flex min-h-[44px] items-center rounded-[8px] border border-accent/60 bg-surface px-4 py-2 text-sm font-semibold text-accent transition-colors hover:bg-accent-fill hover:text-accent-fg"
        >
          &gt; Open summary
        </button>

        {visibleResearch.length > 1 && (
          <button
            type="button"
            onClick={() => setActiveIdx((prev) => (prev + 1) % visibleResearch.length)}
            className="font-mono-code inline-flex min-h-[44px] items-center rounded-[8px] border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Next paper ({safeIdx === 0 ? '02 IoT Drift' : '01 Escalation'})
          </button>
        )}
      </div>
    </div>
  );

  return (
    <SectionShell
      id="research"
      headingId="research-heading"
      visualFirstOnDesktop={true}
      columnsClassName="lg:grid-cols-[1.05fr_0.95fr]"
      textColumn={textColumn}
      visualColumn={visualColumn}
    />
  );
}
