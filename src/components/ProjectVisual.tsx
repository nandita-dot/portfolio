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
          className="overflow-hidden rounded-[12px] border border-[#2A333E] bg-[#0B0E13] shadow-2xl"
        >
          {/* Desktop app window chrome */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A333E] bg-[#171C24] px-4 py-2.5">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#64D98B]" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#369C68]" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#F1E8CF]" />
              <span className="font-pixel ml-2 text-[10px] text-[#E7E9E8]">
                VAAYANA // CLASSROOM DESKTOP
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono-code rounded-[4px] border border-[#2A333E] bg-[#0D1015] px-2 py-0.5 text-[10px] text-[#929B9A]">
                Conceptual UI
              </span>
              <span className="font-mono-code rounded-[4px] border border-[#64D98B]/50 bg-[#64D98B]/10 px-2 py-0.5 text-[10px] text-[#64D98B]">
                Local-first offline
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-[175px_1fr]">
            {/* Left Classroom Sidebar */}
            <div
              className={`border-b border-[#2A333E] bg-[#0D1015] sm:border-b-0 sm:border-r ${
                compact ? 'p-3' : 'p-4'
              }`}
            >
              <p className="font-mono-code text-[11px] font-semibold text-[#64D98B]">
                Kerala Govt. School
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#F1E8CF]">
                Class 4 Malayalam Medium
              </p>

              <div className={`font-mono-code space-y-1 text-xs ${compact ? 'mt-2' : 'mt-4 space-y-1.5'}`}>
                <div className="rounded-[6px] border border-[#64D98B]/70 bg-[#64D98B]/14 px-2.5 py-1 font-semibold text-[#64D98B]">
                  &gt; Maths
                </div>
                <div className="rounded-[6px] border border-[#2A333E] bg-[#171C24] px-2.5 py-1 text-[#E7E9E8]">
                  &nbsp; EVS
                </div>
                <div className="rounded-[6px] border border-[#2A333E] bg-[#171C24] px-2.5 py-1 text-[#E7E9E8]">
                  &nbsp; English
                </div>
              </div>

              {!compact && (
                <div className="font-mono-code mt-4 rounded-[6px] border border-[#2A333E] bg-[#171C24] p-2.5 text-[10px] leading-relaxed text-[#929B9A]">
                  Teacher-guided classroom mode. Zero student logins or cloud dependency.
                </div>
              )}
            </div>

            {/* Classroom Workspace & Local Architecture */}
            <div className={compact ? 'p-3' : 'p-4 sm:p-5'}>
              <div className="grid gap-2.5 sm:grid-cols-3">
                <div className={`rounded-[8px] border border-[#64D98B]/55 bg-[#171C24] ${compact ? 'p-2' : 'p-3'}`}>
                  <div className="font-mono-code flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-[#64D98B]">MATHS</span>
                    <span className="text-[#929B9A]">Class 4</span>
                  </div>
                  <p className={`font-bold text-[#F1E8CF] ${compact ? 'mt-1 text-xs' : 'mt-2 text-sm'}`}>24 + 18</p>
                  <div className="mt-1.5 flex gap-1" aria-hidden="true">
                    <span className="h-2.5 w-5 rounded-[2px] bg-[#64D98B]" />
                    <span className="h-2.5 w-4 rounded-[2px] bg-[#F1E8CF]" />
                    <span className="h-2.5 w-3 rounded-[2px] bg-[#2A333E]" />
                  </div>
                </div>

                <div className={`rounded-[8px] border border-[#2A333E] bg-[#171C24] ${compact ? 'p-2' : 'p-3'}`}>
                  <div className="font-mono-code flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-[#F1E8CF]">EVS</span>
                    <span className="text-[#929B9A]">Visual</span>
                  </div>
                  <svg viewBox="0 0 80 34" className="mt-1.5 h-7 w-full" aria-hidden="true">
                    <path d="M10 28 Q 28 8 48 22 T 72 10" fill="none" stroke="#64D98B" strokeWidth="1.8" />
                    <circle cx="48" cy="22" r="3" fill="#F1E8CF" />
                    <circle cx="72" cy="10" r="3" fill="#64D98B" />
                  </svg>
                </div>

                <div className={`rounded-[8px] border border-[#2A333E] bg-[#171C24] ${compact ? 'p-2' : 'p-3'}`}>
                  <div className="font-mono-code flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-[#E7E9E8]">ENGLISH</span>
                    <span className="text-[#929B9A]">Lesson</span>
                  </div>
                  <div className="mt-2 space-y-1.5" aria-hidden="true">
                    <div className="h-2.5 w-4/5 rounded-[2px] bg-[#369C68]" />
                    <div className="h-2.5 w-3/5 rounded-[2px] bg-[#2A333E]" />
                  </div>
                </div>
              </div>

              {/* Local-First Desktop Architecture Strip */}
              <div className={`rounded-[8px] border border-[#2A333E] bg-[#10151C] ${compact ? 'mt-2.5 p-2' : 'mt-4 p-3'}`}>
                <p className="font-mono-code mb-1.5 text-[10px] text-[#929B9A]">
                  Local-first architecture (Windows &amp; Linux Electron builds)
                </p>
                <svg viewBox="0 0 460 50" shapeRendering="crispEdges" className="h-12 w-full" aria-hidden="true">
                  <rect x="4" y="7" width="128" height="34" rx="4" fill="#171C24" stroke="#64D98B" strokeWidth="1.2" />
                  <text x="68" y="28" textAnchor="middle" fill="#E7E9E8" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
                    React + Electron
                  </text>

                  <path d="M136 24 H 166" stroke="#64D98B" strokeWidth="1.5" />

                  <rect x="170" y="7" width="114" height="34" rx="4" fill="#171C24" stroke="#369C68" strokeWidth="1.2" />
                  <text x="227" y="28" textAnchor="middle" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
                    FastAPI Local
                  </text>

                  <path d="M288 24 H 318" stroke="#F1E8CF" strokeWidth="1.5" strokeDasharray="3 2" />

                  <rect x="322" y="7" width="134" height="34" rx="4" fill="#0D1015" stroke="#F1E8CF" strokeWidth="1.2" />
                  <text x="389" y="28" textAnchor="middle" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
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
        <div className="overflow-hidden rounded-[12px] border border-[#2A333E] bg-[#0B0E13] p-4 sm:p-5">
          <div className="font-mono-code mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#2A333E] pb-2.5 text-xs">
            <span className="font-semibold text-[#64D98B]">analytics_dashboard.view</span>
            <span className="text-[#F1E8CF]">535,320 1-star reviews (2011–2020)</span>
          </div>

          <svg viewBox="0 0 540 220" className="h-52 w-full sm:h-56" aria-hidden="true">
            {/* BERTopic UMAP clusters */}
            <rect x="4" y="6" width="218" height="206" rx="8" fill="#171C24" stroke="#2A333E" />
            <text x="18" y="26" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              BERTopic + VADER
            </text>
            <circle cx="72" cy="96" r="36" fill="#64D98B" fillOpacity="0.14" stroke="#64D98B" strokeWidth="1.3" />
            <circle cx="144" cy="76" r="26" fill="#F1E8CF" fillOpacity="0.12" stroke="#F1E8CF" strokeWidth="1.2" />
            <circle cx="118" cy="148" r="24" fill="#369C68" fillOpacity="0.14" stroke="#369C68" strokeWidth="1.2" />
            <circle cx="64" cy="90" r="3" fill="#F1E8CF" />
            <circle cx="80" cy="104" r="3" fill="#64D98B" />
            <circle cx="146" cy="74" r="3.5" fill="#F1E8CF" />
            <text x="34" y="196" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              Volume growth != Topic drift
            </text>

            {/* Temporal Cosine Drift Chart */}
            <rect x="234" y="6" width="302" height="122" rx="8" fill="#171C24" stroke="#2A333E" />
            <text x="250" y="26" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              Cosine drift (threshold 0.75)
            </text>
            <line x1="250" y1="68" x2="518" y2="68" stroke="#F1E8CF" strokeOpacity="0.6" strokeDasharray="5 3" strokeWidth="1.2" />
            <path
              d="M 250 104 C 296 100, 326 76, 366 80 C 406 84, 444 42, 514 48"
              fill="none"
              stroke="#64D98B"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="366" cy="80" r="4" fill="#64D98B" />
            <circle cx="468" cy="46" r="4.5" fill="#F1E8CF" />
            <text x="448" y="37" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              Drift shift
            </text>

            {/* SKU Severity + TreeSHAP */}
            <rect x="234" y="138" width="302" height="74" rx="8" fill="#171C24" stroke="#2A333E" />
            <text x="250" y="158" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              SKU severity + Random Forest + TreeSHAP
            </text>
            <rect x="250" y="172" width="160" height="10" rx="3" fill="#64D98B" />
            <rect x="416" y="172" width="96" height="10" rx="3" fill="#F1E8CF" fillOpacity="0.8" />
            <text x="250" y="199" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              Streamlit + Plotly prioritisation dashboard
            </text>
          </svg>
        </div>
      );

    case 'roadsafe':
      return (
        <div className="overflow-hidden rounded-[12px] border border-[#2A333E] bg-[#0B0E13] p-4 sm:p-5">
          <div className="font-mono-code mb-3 flex items-center justify-between border-b border-[#2A333E] pb-2 text-xs">
            <span className="font-semibold text-[#64D98B]">station_risk_network.svg</span>
            <span className="text-[#F1E8CF]">Top 10 National Team</span>
          </div>
          <svg viewBox="0 0 380 200" className="h-48 w-full" aria-hidden="true">
            <path
              d="M 24 148 L 96 90 L 182 118 L 268 54 L 352 92 M 96 90 L 140 166 L 246 154 L 182 118 M 182 118 L 204 38 L 268 54"
              fill="none"
              stroke="#2A333E"
              strokeWidth="2"
            />
            <path
              d="M 96 90 L 182 118 L 268 54"
              fill="none"
              stroke="#64D98B"
              strokeWidth="2.2"
            />
            <circle cx="96" cy="90" r="14" fill="#F1E8CF" fillOpacity="0.14" stroke="#F1E8CF" strokeWidth="1.4" />
            <circle cx="96" cy="90" r="4.5" fill="#F1E8CF" />
            <circle cx="182" cy="118" r="18" fill="#64D98B" fillOpacity="0.16" stroke="#64D98B" strokeWidth="1.4" />
            <circle cx="182" cy="118" r="5" fill="#64D98B" />
            <circle cx="268" cy="54" r="15" fill="#F1E8CF" fillOpacity="0.14" stroke="#F1E8CF" strokeWidth="1.4" />
            <circle cx="268" cy="54" r="4.5" fill="#F1E8CF" />
            <circle cx="24" cy="148" r="4" fill="#929B9A" />
            <circle cx="140" cy="166" r="4" fill="#929B9A" />
            <circle cx="246" cy="154" r="4.5" fill="#64D98B" />
            <circle cx="352" cy="92" r="4" fill="#929B9A" />

            <rect x="14" y="12" width="212" height="32" rx="6" fill="#171C24" stroke="#2A333E" />
            <text x="26" y="32" fill="#E7E9E8" fontFamily="JetBrains Mono, monospace" fontSize="9">
              Risk scoring · Forecasting · QA
            </text>
          </svg>
        </div>
      );

    case 'movieverse':
      return (
        <div className="overflow-hidden rounded-[12px] border border-[#2A333E] bg-[#0B0E13] p-4 sm:p-5">
          <div className="font-mono-code mb-3 flex items-center justify-between border-b border-[#2A333E] pb-2 text-xs">
            <span className="font-semibold text-[#64D98B]">seat_consistency.sql</span>
            <span className="text-[#F1E8CF]">UNIQUE (show_id, seat_id)</span>
          </div>
          <svg viewBox="0 0 380 200" shapeRendering="crispEdges" className="h-48 w-full" aria-hidden="true">
            <path d="M 48 24 Q 190 6 332 24" fill="none" stroke="#64D98B" strokeWidth="2.5" strokeLinecap="round" />
            <text x="190" y="38" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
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
                  fill={isLocked ? 'rgba(100, 217, 139, 0.28)' : '#171C24'}
                  stroke={isLocked ? '#64D98B' : '#2A333E'}
                  strokeWidth="1.2"
                />
              );
            })}

            <rect x="16" y="158" width="348" height="32" rx="6" fill="#171C24" stroke="#2A333E" />
            <text x="190" y="178" textAnchor="middle" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="9">
              Controller -&gt; @Transactional Service -&gt; MySQL 8.4
            </text>
          </svg>
        </div>
      );

    case 'revia':
      return (
        <div className="overflow-hidden rounded-[12px] border border-[#2A333E] bg-[#0B0E13] p-4 sm:p-5">
          <div className="font-mono-code mb-3 flex items-center justify-between border-b border-[#2A333E] pb-2 text-xs">
            <span className="font-semibold text-[#64D98B]">image_to_recipe.json</span>
            <span className="text-[#F1E8CF]">Gemini multimodal API</span>
          </div>
          <svg viewBox="0 0 420 175" shapeRendering="crispEdges" className="h-44 w-full" aria-hidden="true">
            <rect x="8" y="16" width="122" height="142" rx="8" fill="#171C24" stroke="#2A333E" />
            <circle cx="69" cy="74" r="34" fill="#0D1015" stroke="#64D98B" strokeWidth="1.4" />
            <circle cx="58" cy="68" r="9" fill="#F1E8CF" fillOpacity="0.35" stroke="#F1E8CF" />
            <circle cx="78" cy="82" r="11" fill="#64D98B" fillOpacity="0.3" stroke="#64D98B" />
            <text x="69" y="136" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="9">
              Base64 image
            </text>

            <path d="M 138 87 H 184" stroke="#64D98B" strokeWidth="1.8" />
            <polyline points="178,81 185,87 178,93" fill="none" stroke="#64D98B" strokeWidth="1.8" />

            <rect x="194" y="16" width="218" height="142" rx="8" fill="#171C24" stroke="#64D98B" strokeOpacity="0.6" />
            <text x="210" y="38" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="10">
              Structured JSON recipe
            </text>
            <rect x="210" y="50" width="186" height="22" rx="4" fill="#0D1015" stroke="#2A333E" />
            <text x="220" y="65" fill="#E7E9E8" fontFamily="JetBrains Mono, monospace" fontSize="9">
              ingredients: [...]
            </text>
            <rect x="210" y="80" width="186" height="36" rx="4" fill="#0D1015" stroke="#2A333E" />
            <text x="220" y="96" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8.8">
              Dynamic recipe cards +
            </text>
            <text x="220" y="109" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8.8">
              async error handling
            </text>
            <text x="210" y="140" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              localStorage theme state
            </text>
          </svg>
        </div>
      );

    case 'ledgerflow':
      return (
        <div className="overflow-hidden rounded-[12px] border border-dashed border-[#F1E8CF]/55 bg-[#0B0E13] p-4 sm:p-6">
          <div className="font-mono-code mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#2A333E] pb-3 text-xs">
            <span className="font-semibold text-[#E7E9E8]">
              planned_architecture.diagram (no real funds)
            </span>
            <span className="rounded-[4px] border border-dashed border-[#F1E8CF]/70 bg-[#F1E8CF]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#F1E8CF]">
              IN PROGRESS — target 14 Feb 2027
            </span>
          </div>

          <svg viewBox="0 0 680 260" shapeRendering="crispEdges" className="h-60 w-full sm:h-64" aria-hidden="true">
            <rect x="8" y="10" width="430" height="240" rx="8" fill="#171C24" stroke="#64D98B" strokeOpacity="0.5" strokeDasharray="5 4" strokeWidth="1.4" />
            <text x="24" y="32" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="10">
              Team platform &amp; Processing Edge (Nandita&apos;s half)
            </text>

            <rect x="24" y="48" width="122" height="44" rx="4" fill="#0D1015" stroke="#2A333E" />
            <text x="85" y="68" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">payments (team)</text>
            <text x="85" y="82" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8">idempotency</text>

            <rect x="162" y="48" width="128" height="44" rx="4" fill="#0D1015" stroke="#2A333E" />
            <text x="226" y="68" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">ledger (team)</text>
            <text x="226" y="82" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8">hash-chained + auditor</text>

            <rect x="306" y="48" width="116" height="44" rx="4" fill="#0D1015" stroke="#64D98B" />
            <text x="364" y="68" textAnchor="middle" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">risk checks</text>
            <text x="364" y="82" textAnchor="middle" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="8">Processing Edge</text>

            <rect x="24" y="108" width="122" height="44" rx="4" fill="#0D1015" stroke="#64D98B" />
            <text x="85" y="128" textAnchor="middle" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">reconciliation</text>
            <text x="85" y="142" textAnchor="middle" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="8">Processing Edge</text>

            <rect x="162" y="108" width="128" height="44" rx="4" fill="#0D1015" stroke="#64D98B" />
            <text x="226" y="128" textAnchor="middle" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">webhooks</text>
            <text x="226" y="142" textAnchor="middle" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="8">Processing Edge</text>

            <rect x="306" y="108" width="116" height="44" rx="4" fill="#0D1015" stroke="#64D98B" />
            <text x="364" y="128" textAnchor="middle" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="600">Ops Console</text>
            <text x="364" y="142" textAnchor="middle" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="8">Processing Edge</text>

            <rect x="24" y="170" width="398" height="62" rx="6" fill="#0D1015" stroke="#369C68" />
            <text x="40" y="194" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="600">
              AI reconciliation copilot (Spring AI) + eval harness
            </text>
            <text x="40" y="213" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8.8">
              Processing Edge — explains breaks with evidence (simulated bank only)
            </text>

            <path d="M 146 70 H 160 M 290 70 H 304 M 364 92 V 106" stroke="#64D98B" strokeWidth="1.4" />
            <path d="M 442 130 H 484" stroke="#F1E8CF" strokeWidth="2" strokeDasharray="4 3" />
            <polyline points="478,124 485,130 478,136" fill="none" stroke="#F1E8CF" strokeWidth="2" />

            <rect x="490" y="42" width="182" height="176" rx="8" fill="#171C24" stroke="#F1E8CF" strokeDasharray="5 4" strokeWidth="1.5" />
            <text x="581" y="68" textAnchor="middle" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">
              Chaos Bank
            </text>
            <text x="581" y="84" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              Separate simulated bank
            </text>

            {['Timeouts', 'Duplicate callbacks', 'Delayed settlements', 'Wrong amounts'].map((fault, i) => (
              <g key={fault}>
                <rect x="508" y={100 + i * 26} width="146" height="20" rx="4" fill="#0D1015" stroke="#2A333E" />
                <text x="581" y={113 + i * 26} textAnchor="middle" fill="#E7E9E8" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
                  {fault}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );

    case 'butterfly-claw-clip':
      return (
        <div className="overflow-hidden rounded-[12px] border border-[#2A333E] bg-[#0B0E13] p-4 sm:p-6">
          <div className="font-mono-code mb-3 flex items-center justify-between border-b border-[#2A333E] pb-2 text-xs">
            <span className="font-semibold text-[#64D98B]">hardware_prototype.cad</span>
            <span className="text-[#F1E8CF]">3D-printed wings + servo actuation</span>
          </div>
          <svg viewBox="0 0 460 220" className="h-52 w-full" aria-hidden="true">
            <circle cx="230" cy="116" r="90" fill="none" stroke="#2A333E" strokeDasharray="4 5" />
            <path
              d="M 220 114 C 172 26, 56 18, 56 90 C 56 138, 144 152, 220 114 Z"
              fill="#64D98B"
              fillOpacity="0.16"
              stroke="#64D98B"
              strokeWidth="1.8"
            />
            <path
              d="M 220 120 C 174 152, 92 188, 118 202 C 154 212, 200 166, 220 120 Z"
              fill="#369C68"
              fillOpacity="0.14"
              stroke="#369C68"
              strokeWidth="1.4"
            />
            <path
              d="M 240 114 C 288 26, 404 18, 404 90 C 404 138, 316 152, 240 114 Z"
              fill="#F1E8CF"
              fillOpacity="0.12"
              stroke="#F1E8CF"
              strokeWidth="1.8"
            />
            <path
              d="M 240 120 C 286 152, 368 188, 342 202 C 306 212, 260 166, 240 120 Z"
              fill="#F1E8CF"
              fillOpacity="0.07"
              stroke="#F1E8CF"
              strokeWidth="1.4"
            />

            <rect x="218" y="68" width="24" height="94" rx="8" fill="#171C24" stroke="#E7E9E8" strokeWidth="1.5" />
            <circle cx="230" cy="116" r="9" fill="#0D1015" stroke="#64D98B" strokeWidth="2" />
            <circle cx="230" cy="116" r="3" fill="#F1E8CF" />

            <path d="M 150 38 A 100 100 0 0 1 310 38" fill="none" stroke="#929B9A" strokeOpacity="0.6" strokeDasharray="4 4" strokeWidth="1.3" />
            <text x="230" y="20" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="9.5">
              Servo-driven flapping wing prototype (November 2026)
            </text>
          </svg>
        </div>
      );

    case 'issue-escalation-research':
      return (
        <div className="overflow-hidden rounded-[12px] border border-dashed border-[#F1E8CF]/55 bg-[#0B0E13] p-4 sm:p-5">
          <div className="font-mono-code mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#2A333E] pb-2 text-xs">
            <span className="font-semibold text-[#64D98B]">temporal_escalation.study</span>
            <span className="text-[#F1E8CF]">535,320 reviews · 3 apps · 9 categories</span>
          </div>
          <svg viewBox="0 0 400 155" shapeRendering="crispEdges" className="h-40 w-full" aria-hidden="true">
            <rect x="8" y="14" width="114" height="58" rx="6" fill="#171C24" stroke="#2A333E" />
            <text x="65" y="38" textAnchor="middle" fill="#E7E9E8" fontFamily="JetBrains Mono, monospace" fontSize="9">Temporal signals</text>
            <text x="65" y="54" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8">Vol · Trend · Sent</text>

            <path d="M 124 43 H 148" stroke="#64D98B" strokeWidth="1.6" />

            <rect x="150" y="14" width="124" height="58" rx="6" fill="#171C24" stroke="#64D98B" strokeDasharray="3 2" />
            <text x="212" y="38" textAnchor="middle" fill="#E7E9E8" fontFamily="JetBrains Mono, monospace" fontSize="9">Chronological</text>
            <text x="212" y="54" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8">Leakage controls</text>

            <path d="M 276 43 H 302" stroke="#F1E8CF" strokeWidth="1.6" />

            <rect x="304" y="14" width="88" height="58" rx="6" fill="#171C24" stroke="#F1E8CF" />
            <text x="348" y="38" textAnchor="middle" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="9">Evaluation</text>
            <text x="348" y="54" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8">PR-AUC · TreeSHAP</text>

            <rect x="8" y="92" width="384" height="22" rx="3" fill="#171C24" stroke="#2A333E" />
            <text x="18" y="106" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="8.8">
              LogReg: higher PR-AUC · RF: stronger top-20% ranking
            </text>
            <rect x="8" y="120" width="384" height="22" rx="3" fill="#171C24" stroke="#2A333E" />
            <text x="18" y="134" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
              May 2011 – Sept 2020 · Associations, not causal claims
            </text>
          </svg>
        </div>
      );

    case 'sensor-drift-chapter':
      return (
        <div className="overflow-hidden rounded-[12px] border border-dashed border-[#F1E8CF]/55 bg-[#0B0E13] p-4 sm:p-5">
          <div className="font-mono-code mb-3 flex items-center justify-between border-b border-[#2A333E] pb-2 text-xs">
            <span className="font-semibold text-[#64D98B]">iot_sensor_drift.review</span>
            <span className="text-[#F1E8CF]">Vol. 6S3 (2026)</span>
          </div>
          <svg viewBox="0 0 400 155" className="h-40 w-full" aria-hidden="true">
            <path d="M 16 112 Q 95 108 160 66 T 274 28" fill="none" stroke="#F1E8CF" strokeWidth="2.2" />
            <path d="M 16 112 Q 120 110 274 104" fill="none" stroke="#64D98B" strokeWidth="1.8" strokeDasharray="5 4" />
            <rect x="286" y="22" width="106" height="98" rx="8" fill="#171C24" stroke="#2A333E" />
            <text x="339" y="46" textAnchor="middle" fill="#E7E9E8" fontFamily="JetBrains Mono, monospace" fontSize="9">Edge limits</text>
            <text x="339" y="66" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8">Memory / Compute</text>
            <text x="339" y="82" textAnchor="middle" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="8">Energy / Latency</text>
            <text x="339" y="104" textAnchor="middle" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="8">7 gaps / 5 dirs</text>
          </svg>
        </div>
      );

    default:
      return null;
  }
}
