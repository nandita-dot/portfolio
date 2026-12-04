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
    <div className="rounded-[12px] border border-[#2A333E] bg-[#0B0E13] p-5">
      <p className="font-mono-code mb-3 text-xs font-semibold text-[#64D98B]">
        // walk_forward_validation.pipeline (2-month purge)
      </p>
      <svg viewBox="0 0 540 230" shapeRendering="crispEdges" className="h-56 w-full" aria-hidden="true">
        {/* Stage 1: 7 Temporal Signals */}
        <rect x="8" y="16" width="144" height="196" rx="6" fill="#171C24" stroke="#2A333E" />
        <text x="22" y="40" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
          7 temporal signals
        </text>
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
            <rect x="20" y={58 + i * 21} width="5" height="5" fill="#64D98B" />
            <text x="32" y={64 + i * 21} fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="9">
              {sig}
            </text>
          </g>
        ))}

        <path d="M 156 114 H 184" stroke="#64D98B" strokeWidth="1.8" strokeDasharray="4 3" />

        {/* Stage 2: 5-Fold Walk-Forward + Purge */}
        <rect x="188" y="16" width="212" height="196" rx="6" fill="#171C24" stroke="#369C68" />
        <text x="204" y="40" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
          5-fold chronological CV
        </text>
        <text x="204" y="56" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8.8">
          614 train / 389 test (1,003 total)
        </text>

        {[0, 1, 2, 3, 4].map((fold) => {
          const y = 72 + fold * 22;
          const tw = 52 + fold * 18;
          return (
            <g key={fold}>
              <rect x="204" y={y} width={tw} height="13" fill="#369C68" />
              <rect x={204 + tw + 4} y={y} width="12" height="13" fill="none" stroke="#F1E8CF" strokeDasharray="2 2" />
              <rect x={204 + tw + 20} y={y} width="26" height="13" fill="#64D98B" />
            </g>
          );
        })}
        <text x="204" y="198" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="8">
          Dark: train / Dashed: 2m purge / Bright: val
        </text>

        <path d="M 404 114 H 432" stroke="#F1E8CF" strokeWidth="1.8" />

        {/* Stage 3: Output & Explainability */}
        <rect x="436" y="34" width="96" height="160" rx="6" fill="#171C24" stroke="#F1E8CF" strokeOpacity="0.6" />
        <text x="484" y="68" textAnchor="middle" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
          PR-AUC
        </text>
        <text x="484" y="86" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
          imbalanced
        </text>
        <line x1="454" y1="104" x2="514" y2="104" stroke="#2A333E" />
        <text x="484" y="128" textAnchor="middle" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
          TreeSHAP
        </text>
        <text x="484" y="144" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8">
          RF explanations
        </text>
        <text x="484" y="172" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8">
          associations only
        </text>
      </svg>
    </div>
  );
}

function SensorDriftVisual() {
  return (
    <div className="rounded-[12px] border border-[#2A333E] bg-[#0B0E13] p-5">
      <div className="font-mono-code mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[#64D98B]">
          // iot_sensor_drift_synthesis.lab
        </span>
        <span className="text-[#929B9A]">Literature review (IIP Publishers, Vol. 6S3)</span>
      </div>
      <svg viewBox="0 0 880 210" className="h-48 w-full sm:h-52" aria-hidden="true">
        <rect x="8" y="12" width="286" height="186" rx="8" fill="#171C24" stroke="#2A333E" />
        <text x="24" y="36" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
          Physical sensor drift
        </text>
        <line x1="24" y1="146" x2="274" y2="146" stroke="#2A333E" strokeWidth="1" />
        <path
          d="M 28 142 C 74 138, 118 112, 166 80 C 204 54, 240 42, 270 34"
          fill="none"
          stroke="#F1E8CF"
          strokeWidth="2.4"
        />
        <path
          d="M 28 142 C 96 140, 180 138, 270 134"
          fill="none"
          stroke="#64D98B"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <circle cx="166" cy="80" r="4.5" fill="#F1E8CF" />
        <text x="24" y="170" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
          Cream: nonlinear drift / Green: compensated
        </text>

        <path d="M 300 105 H 334" stroke="#64D98B" strokeWidth="1.8" strokeDasharray="4 3" />

        <rect x="338" y="12" width="244" height="186" rx="8" fill="#171C24" stroke="#369C68" />
        <text x="460" y="38" textAnchor="middle" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
          Edge device envelope
        </text>
        {[
          { label: 'Memory', x: 356, y: 56 },
          { label: 'Compute', x: 468, y: 56 },
          { label: 'Energy', x: 356, y: 112 },
          { label: 'Latency', x: 468, y: 112 },
        ].map((box) => (
          <g key={box.label}>
            <rect x={box.x} y={box.y} width="96" height="42" rx="6" fill="#0D1015" stroke="#2A333E" />
            <text x={box.x + 48} y={box.y + 25} textAnchor="middle" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
              {box.label}
            </text>
          </g>
        ))}
        <text x="460" y="178" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
          Detect, predict, compensate on-device
        </text>

        <path d="M 588 105 H 622" stroke="#F1E8CF" strokeWidth="1.8" />

        <rect x="626" y="12" width="246" height="186" rx="8" fill="#171C24" stroke="#F1E8CF" strokeOpacity="0.55" strokeDasharray="5 4" />
        <text x="646" y="40" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
          Future edge directions
        </text>
        {[
          'Lightweight edge models',
          'Online & continual learning',
          'Self-calibrating networks',
          'Explainable drift detection',
          'Federated learning',
        ].map((dir, i) => (
          <g key={dir}>
            <rect x="648" y={60 + i * 25} width="5" height="5" fill="#64D98B" />
            <text x="662" y={66 + i * 25} fill="#E7E9E8" fontFamily="JetBrains Mono, monospace" fontSize="9">
              {dir}
            </text>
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
      className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="dotted-green-divider mb-14" aria-hidden="true" />

      <div className="max-w-3xl">
        <div className="mb-2 flex items-center gap-3">
          <span className="font-pixel text-sm text-[#64D98B] sm:text-base">
            &gt; LAB_NOTES
          </span>
          <span className="font-mono-code text-xs text-[#929B9A]">// submitted_manuscripts</span>
        </div>
        <h2 id="research-heading" className="text-section-title font-bold text-[#F1E8CF]">
          Research &amp; experiments
        </h2>
        <p className="mt-3 text-base text-[#929B9A]">
          Two submitted manuscripts currently awaiting editorial decisions. All metrics and model comparisons are reported strictly as observed.
        </p>
      </div>

      <div className="mt-14 space-y-16">
        {visibleResearch.map((item, idx) => (
          <article
            key={item.id}
            className="rounded-[14px] border border-[#2A333E] bg-[#171C24]/70 p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2A333E] pb-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-pixel text-[10px] text-[#64D98B]">
                  NOTEBOOK 0{idx + 1}
                </span>
                <StatusBadge status={item.status} />
                <span className="font-mono-code text-xs text-[#929B9A]">{item.kind}</span>
              </div>
              <button
                type="button"
                onClick={() => openLinkedProject(item.projectId)}
                className="font-mono-code min-h-[44px] rounded-[8px] border border-[#2A333E] bg-[#0D1015] px-4 py-2 text-xs font-medium text-[#64D98B] transition-colors hover:border-[#64D98B]"
              >
                &gt; Open summary
              </button>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <h3 className="text-2xl font-bold leading-snug text-[#F1E8CF] sm:text-3xl">
                  {item.title}
                </h3>
                <p className="font-mono-code mt-2 text-xs text-[#929B9A]">
                  {item.venueContext}
                </p>
              </div>
              <p className="border-l-2 border-[#64D98B]/60 pl-4 text-sm leading-relaxed text-[#E7E9E8]/90">
                {item.summary}
              </p>
            </div>

            {item.cvResults && (
              <div className="mt-8 grid gap-8 lg:grid-cols-[1.15fr_0.95fr] lg:items-stretch">
                <div className="space-y-6">
                  <EscalationPipelineGraphic />

                  {item.researchQuestion && (
                    <div className="border-l-2 border-[#F1E8CF]/60 pl-4">
                      <p className="font-mono-code text-xs font-semibold text-[#F1E8CF]">
                        RESEARCH QUESTION
                      </p>
                      <p className="mt-1 text-base leading-relaxed text-[#E7E9E8]">
                        {item.researchQuestion}
                      </p>
                    </div>
                  )}

                  {item.methodology && (
                    <ul className="space-y-2 text-sm leading-relaxed text-[#929B9A]">
                      {item.methodology.map((line, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#64D98B]"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Honest PR-AUC Comparison Chart */}
                <div className="flex flex-col justify-between rounded-[12px] border border-[#2A333E] bg-[#0B0E13] p-6">
                  <div>
                    <h4 className="font-mono-code text-sm font-bold text-[#64D98B]">
                      {item.cvResults.metricLabel}
                    </h4>
                    <p className="mt-1 text-xs text-[#929B9A]">
                      {item.cvResults.datasetSplitNote}
                    </p>

                    <div
                      className="mt-7 space-y-5"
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
                                    ? 'font-bold text-[#64D98B]'
                                    : 'font-medium text-[#E7E9E8]'
                                }
                              >
                                {bar.model}
                              </span>
                              <span
                                className={
                                  isWinner
                                    ? 'font-mono-code font-bold text-[#64D98B] tabular-nums'
                                    : 'font-mono-code text-[#929B9A] tabular-nums'
                                }
                              >
                                {bar.meanPrAuc.toFixed(4)}
                              </span>
                            </div>
                            <div className="h-4 w-full overflow-hidden rounded-[4px] bg-[#171C24]">
                              <div
                                className={`h-full rounded-[4px] ${
                                  isWinner ? 'bg-[#64D98B]' : 'bg-[#369C68]/75'
                                }`}
                                style={{ width: `${pct.toFixed(1)}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}

                      <div
                        aria-hidden="true"
                        className="font-mono-code flex justify-between border-t border-[#2A333E] pt-2.5 text-xs text-[#929B9A] tabular-nums"
                      >
                        <span>0.00</span>
                        <span>0.225</span>
                        <span>0.45 PR-AUC</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#2A333E] pt-4">
                    <p className="text-sm font-medium leading-relaxed text-[#E7E9E8]">
                      {item.cvResults.honestFinding}
                    </p>
                    <p className="font-mono-code mt-2 text-xs text-[#929B9A]">
                      {item.cvResults.heldOutBaselineNote}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {item.gaps && item.futureDirections && (
              <div className="mt-8 space-y-8">
                <SensorDriftVisual />

                <div className="grid gap-8 md:grid-cols-2">
                  <div className="border-l-2 border-[#64D98B]/60 pl-5">
                    <h4 className="font-mono-code text-sm font-bold text-[#64D98B]">
                      IDENTIFIED GAPS IN LITERATURE
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-[#929B9A]">
                      {item.gaps.map((gap) => (
                        <li key={gap} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#64D98B]"
                          />
                          <span>{gap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-l-2 border-[#F1E8CF]/60 pl-5">
                    <h4 className="font-mono-code text-sm font-bold text-[#F1E8CF]">
                      FUTURE DIRECTIONS HIGHLIGHTED
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-[#929B9A]">
                      {item.futureDirections.map((dir) => (
                        <li key={dir} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-[#F1E8CF]"
                          />
                          <span>{dir}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            <p className="font-mono-code mt-6 text-xs text-[#929B9A]">
              // {item.roleNote}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
