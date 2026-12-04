import { useMemo } from 'react';
import { projects } from '../data/projects';
import { researchItems } from '../data/research';
import type { PortfolioItem } from '../data/types';
import { StatusBadge } from './StatusBadge';

interface ResearchSectionProps {
  onSelectProject: (item: PortfolioItem) => void;
}

function EscalationPipelineGraphic() {
  return (
    <div className="rounded-[18px] border border-[#2A3052] bg-[#0B0E1B] p-5">
      <p className="mb-3 text-xs font-semibold text-[#9AA1C4]">
        Chronological walk-forward validation pipeline (2-month purge)
      </p>
      <svg viewBox="0 0 540 230" className="h-56 w-full" aria-hidden="true">
        {/* Stage 1: 7 Temporal Signals */}
        <rect x="8" y="16" width="144" height="196" rx="14" fill="#14182E" stroke="#2A3052" />
        <text x="22" y="40" fill="#E8EAF6" fontSize="11" fontWeight="700">7 temporal signals</text>
        {[
          'Frequency',
          'Prevalence',
          'Prevalence growth',
          'Growth accel.',
          'Negative ratio',
          'Neg. ratio change',
          'Persistence',
        ].map((sig, i) => (
          <g key={sig}>
            <circle cx="24" cy={62 + i * 21} r="3" fill="#8B7CFF" />
            <text x="34" y={65 + i * 21} fill="#9AA1C4" fontSize="9.5">{sig}</text>
          </g>
        ))}

        {/* Flow connector */}
        <path d="M 156 114 H 184" stroke="#8B7CFF" strokeWidth="1.8" strokeDasharray="4 3" />

        {/* Stage 2: 5-Fold Walk-Forward + Purge */}
        <rect x="188" y="16" width="212" height="196" rx="14" fill="#14182E" stroke="#8B7CFF" strokeOpacity="0.6" />
        <text x="204" y="40" fill="#E8EAF6" fontSize="11" fontWeight="700">5-fold chronological CV</text>
        <text x="204" y="56" fill="#9AA1C4" fontSize="9">614 train / 389 test (1,003 total)</text>

        {[0, 1, 2, 3, 4].map((fold) => {
          const y = 72 + fold * 22;
          const tw = 52 + fold * 18;
          return (
            <g key={fold}>
              <rect x="204" y={y} width={tw} height="13" rx="3" fill="#8B7CFF" fillOpacity="0.55" />
              <rect x={204 + tw + 4} y={y} width="12" height="13" rx="2" fill="none" stroke="#FFB86B" strokeDasharray="2 2" />
              <rect x={204 + tw + 20} y={y} width="26" height="13" rx="3" fill="#FFB86B" fillOpacity="0.85" />
            </g>
          );
        })}
        <text x="204" y="198" fill="#FFB86B" fontSize="8.5">
          Violet: train / Dashed: 2m purge / Amber: fold val
        </text>

        {/* Flow connector */}
        <path d="M 404 114 H 432" stroke="#FFB86B" strokeWidth="1.8" />

        {/* Stage 3: Output & Explainability */}
        <rect x="436" y="34" width="96" height="160" rx="14" fill="#14182E" stroke="#FFB86B" strokeOpacity="0.7" />
        <text x="484" y="68" textAnchor="middle" fill="#FFB86B" fontSize="11" fontWeight="700">PR-AUC</text>
        <text x="484" y="86" textAnchor="middle" fill="#9AA1C4" fontSize="9">imbalanced</text>
        <line x1="454" y1="104" x2="514" y2="104" stroke="#2A3052" />
        <text x="484" y="128" textAnchor="middle" fill="#E8EAF6" fontSize="10.5" fontWeight="600">TreeSHAP</text>
        <text x="484" y="144" textAnchor="middle" fill="#9AA1C4" fontSize="8.5">RF attributions</text>
        <text x="484" y="172" textAnchor="middle" fill="#9AA1C4" fontSize="8">associations only</text>
      </svg>
    </div>
  );
}

function SensorDriftVisual() {
  return (
    <div className="rounded-[18px] border border-[#2A3052] bg-[#0B0E1B] p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[#E8EAF6]">
          Sensor drift detection &amp; edge-computing synthesis
        </span>
        <span className="text-[#8B7CFF]">Literature review (IIP Publishers, Vol. 6S3)</span>
      </div>
      <svg viewBox="0 0 880 210" className="h-48 w-full sm:h-52" aria-hidden="true">
        {/* Left: Nonlinear Drift Signal Chart */}
        <rect x="8" y="12" width="286" height="186" rx="14" fill="#14182E" stroke="#2A3052" />
        <text x="26" y="36" fill="#E8EAF6" fontSize="11" fontWeight="700">Physical sensor drift vs. compensated</text>
        <line x1="26" y1="146" x2="274" y2="146" stroke="#2A3052" strokeWidth="1" />
        <path
          d="M 28 142 C 74 138, 118 112, 166 80 C 204 54, 240 42, 270 34"
          fill="none"
          stroke="#FFB86B"
          strokeWidth="2.4"
        />
        <path
          d="M 28 142 C 96 140, 180 138, 270 134"
          fill="none"
          stroke="#8B7CFF"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <circle cx="166" cy="80" r="4.5" fill="#FFB86B" />
        <text x="26" y="170" fill="#9AA1C4" fontSize="9">
          Amber: nonlinear uncompensated drift · Violet: target
        </text>

        <path d="M 300 105 H 334" stroke="#8B7CFF" strokeWidth="1.8" strokeDasharray="4 3" />

        {/* Middle: Edge Computing Constraints */}
        <rect x="338" y="12" width="244" height="186" rx="14" fill="#14182E" stroke="#8B7CFF" strokeOpacity="0.6" />
        <text x="460" y="38" textAnchor="middle" fill="#E8EAF6" fontSize="11" fontWeight="700">Edge device envelope</text>
        {[
          { label: 'Memory', x: 356, y: 56 },
          { label: 'Compute', x: 468, y: 56 },
          { label: 'Energy', x: 356, y: 112 },
          { label: 'Latency', x: 468, y: 112 },
        ].map((box) => (
          <g key={box.label}>
            <rect x={box.x} y={box.y} width="96" height="42" rx="10" fill="#0F1222" stroke="#2A3052" />
            <text x={box.x + 48} y={box.y + 25} textAnchor="middle" fill="#E8EAF6" fontSize="10" fontWeight="600">
              {box.label}
            </text>
          </g>
        ))}
        <text x="460" y="178" textAnchor="middle" fill="#9AA1C4" fontSize="9">
          Detect, predict, compensate on-device
        </text>

        <path d="M 588 105 H 622" stroke="#FFB86B" strokeWidth="1.8" />

        {/* Right: Synthesis Outcomes */}
        <rect x="626" y="12" width="246" height="186" rx="14" fill="#14182E" stroke="#FFB86B" strokeOpacity="0.65" strokeDasharray="5 4" />
        <text x="646" y="40" fill="#FFB86B" fontSize="11" fontWeight="700">Future edge directions</text>
        {[
          'Lightweight edge models',
          'Online & continual learning',
          'Self-calibrating networks',
          'Explainable drift detection',
          'Federated learning',
        ].map((dir, i) => (
          <g key={dir}>
            <circle cx="652" cy={64 + i * 25} r="3" fill="#FFB86B" />
            <text x="664" y={67 + i * 25} fill="#E8EAF6" fontSize="9.5">{dir}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function ResearchSection({ onSelectProject }: ResearchSectionProps) {
  const visibleResearch = useMemo(
    () => researchItems.filter((item) => item.visibility === 'public'),
    [],
  );

  const openLinkedProject = (projectId: string) => {
    const match = projects.find((p) => p.id === projectId && p.visibility === 'public');
    if (match) onSelectProject(match);
  };

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="relative z-10 overflow-hidden border-t border-[#2A3052]/70 py-24 sm:py-32"
    >
      {/* Oversized architectural watermark typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-10 hidden select-none text-[clamp(6rem,14vw,13rem)] font-bold leading-none tracking-tighter text-transparent lg:block"
        style={{
          fontFamily: 'var(--font-display)',
          WebkitTextStroke: '1px rgba(139, 124, 255, 0.14)',
        }}
      >
        Inquiry
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative max-w-3xl">
          <p className="text-sm font-medium text-[#8B7CFF]">Submitted manuscripts</p>
          <h2
            id="research-heading"
            className="mt-2 text-[clamp(2.25rem,4.6vw,4rem)] font-bold leading-[1.06] tracking-tight text-[#E8EAF6]"
          >
            Research &amp; benchmarks
          </h2>
          <p className="mt-3 text-base text-[#9AA1C4]">
            Two manuscripts currently awaiting decision. Every metric and model comparison is reported strictly as observed.
          </p>
        </div>

        <div className="mt-16 space-y-20">
          {visibleResearch.map((item, idx) => (
            <article
              key={item.id}
              className="relative border-t border-[#2A3052] pt-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <StatusBadge status={item.status} />
                  <span className="text-xs font-medium text-[#9AA1C4]">{item.kind}</span>
                </div>
                <button
                  type="button"
                  onClick={() => openLinkedProject(item.projectId)}
                  className="min-h-[44px] rounded-full border border-[#2A3052] bg-[#171B33] px-4 py-2 text-xs font-medium text-[#E8EAF6] transition-colors hover:border-[#8B7CFF] hover:text-[#FFB86B]"
                >
                  Open full summary
                </button>
              </div>

              <div className="mt-5 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
                <div>
                  <h3 className="text-2xl font-bold leading-snug text-[#E8EAF6] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#9AA1C4]">{item.venueContext}</p>
                </div>
                <p className="border-l-2 border-[#8B7CFF]/55 pl-4 text-sm leading-relaxed text-[#E8EAF6]/90">
                  {item.summary}
                </p>
              </div>

              {/* Paper 1: Empirical Pipeline + Honest PR-AUC Comparison */}
              {item.cvResults && (
                <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.95fr] lg:items-stretch">
                  <div className="space-y-6">
                    <EscalationPipelineGraphic />

                    {item.researchQuestion && (
                      <div className="border-l-2 border-[#FFB86B]/70 pl-4">
                        <p className="text-xs font-semibold text-[#FFB86B]">Research question</p>
                        <p className="mt-1 text-base leading-relaxed text-[#E8EAF6]">
                          {item.researchQuestion}
                        </p>
                      </div>
                    )}

                    {item.methodology && (
                      <ul className="space-y-2 text-sm leading-relaxed text-[#9AA1C4]">
                        {item.methodology.map((line, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B7CFF]"
                            />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Clean Editorial PR-AUC Comparison Chart */}
                  <div className="flex flex-col justify-between rounded-[18px] border border-[#2A3052] bg-[#0B0E1B] p-6">
                    <div>
                      <h4 className="text-base font-bold text-[#E8EAF6]">
                        {item.cvResults.metricLabel}
                      </h4>
                      <p className="mt-1 text-xs text-[#9AA1C4]">
                        {item.cvResults.datasetSplitNote}
                      </p>

                      <div
                        className="relative mt-7 space-y-5"
                        role="img"
                        aria-label="Bar chart of cross-validation mean PR-AUC: Majority baseline 0.1975, Severity baseline 0.2090, Random Forest 0.3191, Logistic Regression 0.3739"
                      >
                        {item.cvResults.bars.map((bar) => {
                          const pct = Math.min(100, (bar.meanPrAuc / 0.45) * 100);
                          const isWinner = bar.model === 'Logistic Regression';
                          return (
                            <div key={bar.model} className="space-y-2">
                              <div className="flex items-center justify-between gap-3 text-sm">
                                <span
                                  className={
                                    isWinner
                                      ? 'font-bold text-[#FFB86B]'
                                      : 'font-medium text-[#E8EAF6]'
                                  }
                                >
                                  {bar.model}
                                </span>
                                <span
                                  className={
                                    isWinner
                                      ? 'font-bold text-[#FFB86B] tabular-nums'
                                      : 'text-[#9AA1C4] tabular-nums'
                                  }
                                >
                                  {bar.meanPrAuc.toFixed(4)}
                                </span>
                              </div>
                              <div className="h-4 w-full overflow-hidden rounded-full bg-[#171B33]">
                                <div
                                  className={`h-full rounded-full ${
                                    isWinner ? 'bg-[#FFB86B]' : 'bg-[#8B7CFF]/80'
                                  }`}
                                  style={{ width: `${pct.toFixed(1)}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}

                        <div
                          aria-hidden="true"
                          className="flex justify-between border-t border-[#2A3052] pt-2.5 text-xs text-[#9AA1C4] tabular-nums"
                        >
                          <span>0.00</span>
                          <span>0.225</span>
                          <span>0.45 PR-AUC</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-[#2A3052] pt-4">
                      <p className="text-sm font-medium leading-relaxed text-[#E8EAF6]">
                        {item.cvResults.honestFinding}
                      </p>
                      <p className="mt-2 text-xs text-[#9AA1C4]">
                        {item.cvResults.heldOutBaselineNote}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Paper 2: Large Drift Visual + Open Two-Column Synthesis */}
              {item.gaps && item.futureDirections && (
                <div className="mt-8 space-y-8">
                  <SensorDriftVisual />

                  <div className="grid gap-8 md:grid-cols-2">
                    <div className="border-l-2 border-[#8B7CFF]/60 pl-5">
                      <h4 className="text-base font-bold text-[#E8EAF6]">
                        Identified gaps in current literature
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm text-[#9AA1C4]">
                        {item.gaps.map((gap) => (
                          <li key={gap} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B7CFF]"
                            />
                            <span>{gap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-l-2 border-[#FFB86B]/60 pl-5">
                      <h4 className="text-base font-bold text-[#E8EAF6]">
                        Future directions highlighted
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm text-[#9AA1C4]">
                        {item.futureDirections.map((dir) => (
                          <li key={dir} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFB86B]"
                            />
                            <span>{dir}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              <p className="mt-6 text-xs text-[#9AA1C4]">
                Manuscript {idx + 1} — {item.roleNote}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
