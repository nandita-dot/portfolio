interface ProjectVisualProps {
  projectId: string;
  compact?: boolean;
}

export function ProjectVisual({ projectId, compact = false }: ProjectVisualProps) {
  switch (projectId) {
    case 'vaayana':
      return (
        <div
          aria-hidden="true"
          className="overflow-hidden rounded-[12px] border border-line bg-canvas shadow-2xl"
        >
          {/* Desktop app window chrome */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surface px-4 py-2.5">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-accent" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-accent-dim" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-heading" />
              <span className="font-pixel ml-2 text-[10px] text-ink">
                VAAYANA // CLASSROOM DESKTOP
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono-code rounded-[4px] border border-line bg-charcoal px-2 py-0.5 text-[10px] text-muted">
                Conceptual UI
              </span>
              <span className="font-mono-code rounded-[4px] border border-accent/60 bg-charcoal px-2 py-0.5 text-[10px] text-accent">
                Local-first offline
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-[175px_1fr]">
            {/* Left Classroom Sidebar */}
            <div
              className={`border-b border-line bg-charcoal sm:border-b-0 sm:border-r ${
                compact ? 'p-3' : 'p-4'
              }`}
            >
              <p className="font-mono-code text-[11px] font-semibold text-accent">
                Kerala Govt. School
              </p>
              <p className="mt-0.5 text-xs font-medium text-heading">
                Class 4 Malayalam Medium
              </p>

              <div className={`font-mono-code space-y-1 text-xs ${compact ? 'mt-2' : 'mt-4 space-y-1.5'}`}>
                <div className="rounded-[6px] border border-accent/70 bg-surface px-2.5 py-1 font-semibold text-accent">
                  &gt; Maths
                </div>
                <div className="rounded-[6px] border border-line bg-surface px-2.5 py-1 text-ink">
                  &nbsp; EVS
                </div>
                <div className="rounded-[6px] border border-line bg-surface px-2.5 py-1 text-ink">
                  &nbsp; English
                </div>
              </div>

              {!compact && (
                <div className="font-mono-code mt-4 rounded-[6px] border border-line bg-surface p-2.5 text-[10px] leading-relaxed text-muted">
                  Teacher-guided classroom mode. Zero student logins or cloud dependency.
                </div>
              )}
            </div>

            {/* Classroom Workspace & Local Architecture */}
            <div className={compact ? 'p-3' : 'p-4 sm:p-5'}>
              <div className="grid gap-2.5 sm:grid-cols-3">
                <div className={`rounded-[8px] border border-accent/60 bg-surface ${compact ? 'p-2' : 'p-3'}`}>
                  <div className="font-mono-code flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-accent">MATHS</span>
                    <span className="text-muted">Class 4</span>
                  </div>
                  <p className={`font-bold text-heading ${compact ? 'mt-1 text-xs' : 'mt-2 text-sm'}`}>24 + 18</p>
                  <div className="mt-1.5 flex gap-1" aria-hidden="true">
                    <span className="h-2.5 w-5 rounded-[2px] bg-accent" />
                    <span className="h-2.5 w-4 rounded-[2px] bg-heading" />
                    <span className="h-2.5 w-3 rounded-[2px] bg-line" />
                  </div>
                </div>

                <div className={`rounded-[8px] border border-line bg-surface ${compact ? 'p-2' : 'p-3'}`}>
                  <div className="font-mono-code flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-heading">EVS</span>
                    <span className="text-muted">Visual</span>
                  </div>
                  <svg viewBox="0 0 80 34" className="mt-1.5 h-7 w-full" aria-hidden="true">
                    <path d="M10 28 Q 28 8 48 22 T 72 10" fill="none" stroke="var(--green-terminal)" strokeWidth="1.8" />
                    <circle cx="48" cy="22" r="3" fill="var(--cream-contrast)" />
                    <circle cx="72" cy="10" r="3" fill="var(--green-terminal)" />
                  </svg>
                </div>

                <div className={`rounded-[8px] border border-line bg-surface ${compact ? 'p-2' : 'p-3'}`}>
                  <div className="font-mono-code flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-ink">ENGLISH</span>
                    <span className="text-muted">Lesson</span>
                  </div>
                  <div className="mt-2 space-y-1.5" aria-hidden="true">
                    <div className="h-2.5 w-4/5 rounded-[2px] bg-accent-dim" />
                    <div className="h-2.5 w-3/5 rounded-[2px] bg-line" />
                  </div>
                </div>
              </div>

              {/* Local-First Desktop Architecture Strip */}
              <div className={`rounded-[8px] border border-line bg-deep ${compact ? 'mt-2.5 p-2' : 'mt-4 p-3'}`}>
                <p className="font-mono-code mb-1.5 text-[10px] text-muted">
                  Local-first architecture (Windows &amp; Linux Electron builds)
                </p>
                <svg viewBox="0 0 460 50" shapeRendering="crispEdges" className="h-12 w-full" aria-hidden="true">
                  <rect x="4" y="7" width="128" height="34" rx="4" fill="var(--bg-surface)" stroke="var(--green-terminal)" strokeWidth="1.2" />
                  <text x="68" y="28" textAnchor="middle" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
                    React + Electron
                  </text>

                  <path d="M136 24 H 166" stroke="var(--green-terminal)" strokeWidth="1.5" />

                  <rect x="170" y="7" width="114" height="34" rx="4" fill="var(--bg-surface)" stroke="var(--green-secondary)" strokeWidth="1.2" />
                  <text x="227" y="28" textAnchor="middle" fill="var(--green-terminal)" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
                    FastAPI Local
                  </text>

                  <path d="M288 24 H 318" stroke="var(--cream-contrast)" strokeWidth="1.5" strokeDasharray="3 2" />

                  <rect x="322" y="7" width="134" height="34" rx="4" fill="var(--bg-charcoal)" stroke="var(--cream-contrast)" strokeWidth="1.2" />
                  <text x="389" y="28" textAnchor="middle" fill="var(--cream-contrast)" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
                    SQLite + IndexedDB
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      );

    case 'customer-feedback-intelligence':
      return (
        <div className="overflow-hidden rounded-[12px] border border-line bg-canvas p-4 sm:p-5">
          <div className="font-mono-code mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5 text-xs">
            <span className="font-semibold text-accent">analytics_dashboard.view</span>
            <span className="text-heading">535,320 1-star reviews (2011–2020)</span>
          </div>

          <svg viewBox="0 0 540 220" className="h-52 w-full sm:h-56" aria-hidden="true">
            {/* BERTopic UMAP clusters */}
            <rect x="4" y="6" width="218" height="206" rx="8" fill="var(--bg-surface)" stroke="var(--border-line)" />
            <text x="18" y="26" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              BERTopic + VADER
            </text>
            <circle cx="72" cy="96" r="36" fill="var(--green-terminal)" fillOpacity="0.14" stroke="var(--green-terminal)" strokeWidth="1.3" />
            <circle cx="144" cy="76" r="26" fill="var(--cream-contrast)" fillOpacity="0.12" stroke="var(--cream-contrast)" strokeWidth="1.2" />
            <circle cx="118" cy="148" r="24" fill="var(--green-secondary)" fillOpacity="0.14" stroke="var(--green-secondary)" strokeWidth="1.2" />
            <circle cx="64" cy="90" r="3" fill="var(--cream-contrast)" />
            <circle cx="80" cy="104" r="3" fill="var(--green-terminal)" />
            <circle cx="146" cy="74" r="3.5" fill="var(--cream-contrast)" />
            <text x="34" y="196" fill="var(--green-terminal)" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              Volume growth != Topic drift
            </text>

            {/* Temporal Cosine Drift Chart */}
            <rect x="234" y="6" width="302" height="122" rx="8" fill="var(--bg-surface)" stroke="var(--border-line)" />
            <text x="250" y="26" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              Cosine drift (threshold 0.75)
            </text>
            <line x1="250" y1="68" x2="518" y2="68" stroke="var(--cream-contrast)" strokeOpacity="0.6" strokeDasharray="5 3" strokeWidth="1.2" />
            <path
              d="M 250 104 C 296 100, 326 76, 366 80 C 406 84, 444 42, 514 48"
              fill="none"
              stroke="var(--green-terminal)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="366" cy="80" r="4" fill="var(--green-terminal)" />
            <circle cx="468" cy="46" r="4.5" fill="var(--cream-contrast)" />
            <text x="448" y="37" fill="var(--cream-contrast)" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              Drift shift
            </text>

            {/* SKU Severity + TreeSHAP */}
            <rect x="234" y="138" width="302" height="74" rx="8" fill="var(--bg-surface)" stroke="var(--border-line)" />
            <text x="250" y="158" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              SKU severity + Random Forest + TreeSHAP
            </text>
            <rect x="250" y="172" width="160" height="10" rx="3" fill="var(--green-terminal)" />
            <rect x="416" y="172" width="96" height="10" rx="3" fill="var(--cream-contrast)" fillOpacity="0.8" />
            <text x="250" y="199" fill="var(--green-terminal)" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              Streamlit + Plotly prioritisation dashboard
            </text>
          </svg>
        </div>
      );

    case 'roadsafe':
      return (
        <div className="overflow-hidden rounded-[12px] border border-line bg-canvas p-4 sm:p-5">
          <div className="font-mono-code mb-3 flex items-center justify-between border-b border-line pb-2 text-xs">
            <span className="font-semibold text-accent">station_risk_network.svg</span>
            <span className="text-heading">Top 10 National Team</span>
          </div>
          <svg viewBox="0 0 380 200" className="h-48 w-full" aria-hidden="true">
            <path
              d="M 24 148 L 96 90 L 182 118 L 268 54 L 352 92 M 96 90 L 140 166 L 246 154 L 182 118 M 182 118 L 204 38 L 268 54"
              fill="none"
              stroke="var(--border-line)"
              strokeWidth="2"
            />
            <path
              d="M 96 90 L 182 118 L 268 54"
              fill="none"
              stroke="var(--green-terminal)"
              strokeWidth="2.2"
            />
            <circle cx="96" cy="90" r="14" fill="var(--cream-contrast)" fillOpacity="0.14" stroke="var(--cream-contrast)" strokeWidth="1.4" />
            <circle cx="96" cy="90" r="4.5" fill="var(--cream-contrast)" />
            <circle cx="182" cy="118" r="18" fill="var(--green-terminal)" fillOpacity="0.16" stroke="var(--green-terminal)" strokeWidth="1.4" />
            <circle cx="182" cy="118" r="5" fill="var(--green-terminal)" />
            <circle cx="268" cy="54" r="15" fill="var(--cream-contrast)" fillOpacity="0.14" stroke="var(--cream-contrast)" strokeWidth="1.4" />
            <circle cx="268" cy="54" r="4.5" fill="var(--cream-contrast)" />
            <circle cx="24" cy="148" r="4" fill="var(--text-muted)" />
            <circle cx="140" cy="166" r="4" fill="var(--text-muted)" />
            <circle cx="246" cy="154" r="4.5" fill="var(--green-terminal)" />
            <circle cx="352" cy="92" r="4" fill="var(--text-muted)" />

            <rect x="14" y="12" width="212" height="32" rx="6" fill="var(--bg-surface)" stroke="var(--border-line)" />
            <text x="26" y="32" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace" fontSize="9">
              Risk scoring · Forecasting · QA
            </text>
          </svg>
        </div>
      );

    case 'movieverse':
      return (
        <div className="overflow-hidden rounded-[12px] border border-line bg-canvas p-4 sm:p-5">
          <div className="font-mono-code mb-3 flex items-center justify-between border-b border-line pb-2 text-xs">
            <span className="font-semibold text-accent">seat_consistency.sql</span>
            <span className="text-heading">UNIQUE (show_id, seat_id)</span>
          </div>
          <svg viewBox="0 0 380 200" shapeRendering="crispEdges" className="h-48 w-full" aria-hidden="true">
            <path d="M 48 24 Q 190 6 332 24" fill="none" stroke="var(--green-terminal)" strokeWidth="2.5" strokeLinecap="round" />
            <text x="190" y="38" textAnchor="middle" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              THEATRE SCREEN
            </text>

            {Array.from({ length: 32 }).map((_, idx) => {
              const row = Math.floor(idx / 8);
              const col = idx % 8;
              const x = 44 + col * 38;
              const y = 52 + row * 24;
              const isLocked = idx === 11 || idx === 12 || idx === 21;
              return (
                <rect
                  key={idx}
                  x={x}
                  y={y}
                  width="26"
                  height="16"
                  rx="2"
                  fill={isLocked ? 'var(--green-terminal)' : 'var(--bg-surface)'}
                  fillOpacity={isLocked ? 0.28 : 1}
                  stroke={isLocked ? 'var(--green-terminal)' : 'var(--border-line)'}
                  strokeWidth="1.2"
                />
              );
            })}

            <rect x="16" y="158" width="348" height="32" rx="6" fill="var(--bg-surface)" stroke="var(--border-line)" />
            <text x="190" y="178" textAnchor="middle" fill="var(--cream-contrast)" fontFamily="JetBrains Mono, monospace" fontSize="9">
              Controller -&gt; @Transactional Service -&gt; MySQL 8.4
            </text>
          </svg>
        </div>
      );

    case 'revia':
      return (
        <div className="overflow-hidden rounded-[12px] border border-line bg-canvas p-4 sm:p-5">
          <div className="font-mono-code mb-3 flex items-center justify-between border-b border-line pb-2 text-xs">
            <span className="font-semibold text-accent">image_to_recipe.json</span>
            <span className="text-heading">Gemini multimodal API</span>
          </div>
          <svg viewBox="0 0 420 175" shapeRendering="crispEdges" className="h-44 w-full" aria-hidden="true">
            <rect x="8" y="16" width="122" height="142" rx="8" fill="var(--bg-surface)" stroke="var(--border-line)" />
            <circle cx="69" cy="74" r="34" fill="var(--bg-charcoal)" stroke="var(--green-terminal)" strokeWidth="1.4" />
            <circle cx="58" cy="68" r="9" fill="var(--cream-contrast)" fillOpacity="0.35" stroke="var(--cream-contrast)" />
            <circle cx="78" cy="82" r="11" fill="var(--green-terminal)" fillOpacity="0.3" stroke="var(--green-terminal)" />
            <text x="69" y="136" textAnchor="middle" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="9">
              Base64 image
            </text>

            <path d="M 138 87 H 184" stroke="var(--green-terminal)" strokeWidth="1.8" />
            <polyline points="178,81 185,87 178,93" fill="none" stroke="var(--green-terminal)" strokeWidth="1.8" />

            <rect x="194" y="16" width="218" height="142" rx="8" fill="var(--bg-surface)" stroke="var(--green-terminal)" strokeOpacity="0.6" />
            <text x="210" y="38" fill="var(--green-terminal)" fontFamily="JetBrains Mono, monospace" fontSize="10">
              Structured JSON recipe
            </text>
            <rect x="210" y="50" width="186" height="22" rx="4" fill="var(--bg-charcoal)" stroke="var(--border-line)" />
            <text x="220" y="65" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace" fontSize="9">
              ingredients: [...]
            </text>
            <rect x="210" y="80" width="186" height="36" rx="4" fill="var(--bg-charcoal)" stroke="var(--border-line)" />
            <text x="220" y="96" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8.8">
              Dynamic recipe cards +
            </text>
            <text x="220" y="109" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8.8">
              async error handling
            </text>
            <text x="210" y="140" fill="var(--cream-contrast)" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              localStorage theme state
            </text>
          </svg>
        </div>
      );

    case 'ledgerflow':
      return (
        <div className="overflow-hidden rounded-[12px] border border-dashed border-heading/55 bg-canvas p-4 sm:p-6">
          <div className="font-mono-code mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3 text-xs">
            <span className="font-semibold text-ink">
              planned_architecture.diagram (no real funds)
            </span>
            <span className="rounded-[4px] border border-dashed border-heading/70 bg-surface px-2.5 py-0.5 text-[11px] font-medium text-heading">
              IN PROGRESS — target 14 Feb 2027
            </span>
          </div>

          <svg viewBox="0 0 680 260" shapeRendering="crispEdges" className="h-60 w-full sm:h-64" aria-hidden="true">
            <rect x="8" y="10" width="430" height="240" rx="8" fill="var(--bg-surface)" stroke="var(--green-terminal)" strokeOpacity="0.5" strokeDasharray="5 4" strokeWidth="1.4" />
            <text x="24" y="32" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="10">
              Team platform &amp; Processing Edge (Nandita&apos;s half)
            </text>

            <rect x="24" y="48" width="122" height="44" rx="4" fill="var(--bg-charcoal)" stroke="var(--border-line)" />
            <text x="85" y="68" textAnchor="middle" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">payments (team)</text>
            <text x="85" y="82" textAnchor="middle" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8">idempotency</text>

            <rect x="162" y="48" width="128" height="44" rx="4" fill="var(--bg-charcoal)" stroke="var(--border-line)" />
            <text x="226" y="68" textAnchor="middle" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">ledger (team)</text>
            <text x="226" y="82" textAnchor="middle" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8">hash-chained + auditor</text>

            <rect x="306" y="48" width="116" height="44" rx="4" fill="var(--bg-charcoal)" stroke="var(--green-terminal)" />
            <text x="364" y="68" textAnchor="middle" fill="var(--green-terminal)" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">risk checks</text>
            <text x="364" y="82" textAnchor="middle" fill="var(--cream-contrast)" fontFamily="JetBrains Mono, monospace" fontSize="8">Processing Edge</text>

            <rect x="24" y="108" width="122" height="44" rx="4" fill="var(--bg-charcoal)" stroke="var(--green-terminal)" />
            <text x="85" y="128" textAnchor="middle" fill="var(--green-terminal)" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">reconciliation</text>
            <text x="85" y="142" textAnchor="middle" fill="var(--cream-contrast)" fontFamily="JetBrains Mono, monospace" fontSize="8">Processing Edge</text>

            <rect x="162" y="108" width="128" height="44" rx="4" fill="var(--bg-charcoal)" stroke="var(--green-terminal)" />
            <text x="226" y="128" textAnchor="middle" fill="var(--green-terminal)" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">webhooks</text>
            <text x="226" y="142" textAnchor="middle" fill="var(--cream-contrast)" fontFamily="JetBrains Mono, monospace" fontSize="8">Processing Edge</text>

            <rect x="306" y="108" width="116" height="44" rx="4" fill="var(--bg-charcoal)" stroke="var(--green-terminal)" />
            <text x="364" y="128" textAnchor="middle" fill="var(--green-terminal)" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">Ops Console</text>
            <text x="364" y="142" textAnchor="middle" fill="var(--cream-contrast)" fontFamily="JetBrains Mono, monospace" fontSize="8">Processing Edge</text>

            <rect x="24" y="170" width="398" height="62" rx="6" fill="var(--bg-charcoal)" stroke="var(--green-secondary)" />
            <text x="40" y="194" fill="var(--green-terminal)" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
              AI reconciliation copilot (Spring AI) + eval harness
            </text>
            <text x="40" y="213" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8.8">
              Processing Edge — explains breaks with evidence (simulated bank only)
            </text>

            <path d="M 146 70 H 160 M 290 70 H 304 M 364 92 V 106" stroke="var(--green-terminal)" strokeWidth="1.4" />
            <path d="M 442 130 H 484" stroke="var(--cream-contrast)" strokeWidth="2" strokeDasharray="4 3" />
            <polyline points="478,124 485,130 478,136" fill="none" stroke="var(--cream-contrast)" strokeWidth="2" />

            <rect x="490" y="42" width="182" height="176" rx="8" fill="var(--bg-surface)" stroke="var(--cream-contrast)" strokeDasharray="5 4" strokeWidth="1.5" />
            <text x="581" y="68" textAnchor="middle" fill="var(--cream-contrast)" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
              Chaos Bank
            </text>
            <text x="581" y="84" textAnchor="middle" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              Separate simulated bank
            </text>

            {['Timeouts', 'Duplicate callbacks', 'Delayed settlements', 'Wrong amounts'].map((fault, i) => (
              <g key={fault}>
                <rect x="508" y={100 + i * 26} width="146" height="20" rx="4" fill="var(--bg-charcoal)" stroke="var(--border-line)" />
                <text x="581" y={113 + i * 26} textAnchor="middle" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                  {fault}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );

    case 'butterfly-claw-clip':
      return (
        <div className="overflow-hidden rounded-[12px] border border-line bg-canvas p-4 sm:p-6">
          <div className="font-mono-code mb-3 flex items-center justify-between border-b border-line pb-2 text-xs">
            <span className="font-semibold text-accent">hardware_prototype.cad</span>
            <span className="text-heading">3D-printed wings + servo actuation</span>
          </div>
          <svg viewBox="0 0 460 220" className="h-52 w-full" aria-hidden="true">
            <circle cx="230" cy="116" r="90" fill="none" stroke="var(--border-line)" strokeDasharray="4 5" />
            <path
              d="M 220 114 C 172 26, 56 18, 56 90 C 56 138, 144 152, 220 114 Z"
              fill="var(--green-terminal)"
              fillOpacity="0.16"
              stroke="var(--green-terminal)"
              strokeWidth="1.8"
            />
            <path
              d="M 220 120 C 174 152, 92 188, 118 202 C 154 212, 200 166, 220 120 Z"
              fill="var(--green-secondary)"
              fillOpacity="0.14"
              stroke="var(--green-secondary)"
              strokeWidth="1.4"
            />
            <path
              d="M 240 114 C 288 26, 404 18, 404 90 C 404 138, 316 152, 240 114 Z"
              fill="var(--cream-contrast)"
              fillOpacity="0.12"
              stroke="var(--cream-contrast)"
              strokeWidth="1.8"
            />
            <path
              d="M 240 120 C 286 152, 368 188, 342 202 C 306 212, 260 166, 240 120 Z"
              fill="var(--cream-contrast)"
              fillOpacity="0.07"
              stroke="var(--cream-contrast)"
              strokeWidth="1.4"
            />

            <rect x="218" y="68" width="24" height="94" rx="8" fill="var(--bg-surface)" stroke="var(--text-main)" strokeWidth="1.5" />
            <circle cx="230" cy="116" r="9" fill="var(--bg-charcoal)" stroke="var(--green-terminal)" strokeWidth="2" />
            <circle cx="230" cy="116" r="3" fill="var(--cream-contrast)" />

            <path d="M 150 38 A 100 100 0 0 1 310 38" fill="none" stroke="var(--text-muted)" strokeOpacity="0.6" strokeDasharray="4 4" strokeWidth="1.3" />
            <text x="230" y="20" textAnchor="middle" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              Servo-driven flapping wing prototype (November 2026)
            </text>
          </svg>
        </div>
      );

    case 'issue-escalation-research':
      return (
        <div className="overflow-hidden rounded-[12px] border border-dashed border-heading/55 bg-canvas p-4 sm:p-5">
          <div className="font-mono-code mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2 text-xs">
            <span className="font-semibold text-accent">temporal_escalation.study</span>
            <span className="text-heading">535,320 reviews · 3 apps · 9 categories</span>
          </div>
          <svg viewBox="0 0 400 155" shapeRendering="crispEdges" className="h-40 w-full" aria-hidden="true">
            <rect x="8" y="14" width="114" height="58" rx="6" fill="var(--bg-surface)" stroke="var(--border-line)" />
            <text x="65" y="38" textAnchor="middle" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace" fontSize="9">Temporal signals</text>
            <text x="65" y="54" textAnchor="middle" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8">Vol · Trend · Sent</text>

            <path d="M 124 43 H 148" stroke="var(--green-terminal)" strokeWidth="1.6" />

            <rect x="150" y="14" width="124" height="58" rx="6" fill="var(--bg-surface)" stroke="var(--green-terminal)" strokeDasharray="3 2" />
            <text x="212" y="38" textAnchor="middle" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace" fontSize="9">Chronological</text>
            <text x="212" y="54" textAnchor="middle" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8">Leakage controls</text>

            <path d="M 276 43 H 302" stroke="var(--cream-contrast)" strokeWidth="1.6" />

            <rect x="304" y="14" width="88" height="58" rx="6" fill="var(--bg-surface)" stroke="var(--cream-contrast)" />
            <text x="348" y="38" textAnchor="middle" fill="var(--cream-contrast)" fontFamily="JetBrains Mono, monospace" fontSize="9">Evaluation</text>
            <text x="348" y="54" textAnchor="middle" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8">PR-AUC · TreeSHAP</text>

            <rect x="8" y="92" width="384" height="22" rx="3" fill="var(--bg-surface)" stroke="var(--border-line)" />
            <text x="18" y="106" fill="var(--green-terminal)" fontFamily="JetBrains Mono, monospace" fontSize="8.8">
              LogReg: higher PR-AUC · RF: stronger top-20% ranking
            </text>
            <rect x="8" y="120" width="384" height="22" rx="3" fill="var(--bg-surface)" stroke="var(--border-line)" />
            <text x="18" y="134" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              May 2011 – Sept 2020 · Associations, not causal claims
            </text>
          </svg>
        </div>
      );

    case 'sensor-drift-chapter':
      return (
        <div className="overflow-hidden rounded-[12px] border border-dashed border-heading/55 bg-canvas p-4 sm:p-5">
          <div className="font-mono-code mb-3 flex items-center justify-between border-b border-line pb-2 text-xs">
            <span className="font-semibold text-accent">iot_sensor_drift.review</span>
            <span className="text-heading">Vol. 6S3 (2026)</span>
          </div>
          <svg viewBox="0 0 400 155" className="h-40 w-full" aria-hidden="true">
            <path d="M 16 112 Q 95 108 160 66 T 274 28" fill="none" stroke="var(--cream-contrast)" strokeWidth="2.2" />
            <path d="M 16 112 Q 120 110 274 104" fill="none" stroke="var(--green-terminal)" strokeWidth="1.8" strokeDasharray="5 4" />
            <rect x="286" y="22" width="106" height="98" rx="8" fill="var(--bg-surface)" stroke="var(--border-line)" />
            <text x="339" y="46" textAnchor="middle" fill="var(--text-main)" fontFamily="JetBrains Mono, monospace" fontSize="9">Edge limits</text>
            <text x="339" y="66" textAnchor="middle" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8">Memory / Compute</text>
            <text x="339" y="82" textAnchor="middle" fill="var(--text-muted)" fontFamily="JetBrains Mono, monospace" fontSize="8">Energy / Latency</text>
            <text x="339" y="104" textAnchor="middle" fill="var(--green-terminal)" fontFamily="JetBrains Mono, monospace" fontSize="8">7 gaps / 5 dirs</text>
          </svg>
        </div>
      );

    default:
      return null;
  }
}
