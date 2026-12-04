interface ProjectVisualProps {
  projectId: string;
}

export function ProjectVisual({ projectId }: ProjectVisualProps) {
  switch (projectId) {
    case 'vaayana':
      return (
        <div className="relative overflow-hidden rounded-[18px] border border-[#2A3052] bg-[#0B0E1B] shadow-2xl">
          {/* Desktop app window chrome */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2A3052] bg-[#14182E] px-4 py-3">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2A3052]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#2A3052]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#8B7CFF]" />
              <span className="ml-2 text-xs font-semibold text-[#E8EAF6]">
                VAAYANA — Class 4 Classroom Shell
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-[6px] border border-[#8B7CFF]/45 bg-[#8B7CFF]/12 px-2 py-0.5 text-[11px] font-medium text-[#E8EAF6]">
                Conceptual UI
              </span>
              <span className="rounded-[6px] border border-[#FFB86B]/45 bg-[#FFB86B]/10 px-2 py-0.5 text-[11px] font-medium text-[#FFB86B]">
                Offline local-first
              </span>
            </div>
          </div>

          {/* App interior: Sidebar + Interactive Subject Workspace */}
          <div className="grid sm:grid-cols-[165px_1fr]">
            {/* Left Sidebar */}
            <div className="border-b border-[#2A3052]/80 bg-[#0F1222] p-4 sm:border-b-0 sm:border-r">
              <p className="text-[11px] font-semibold text-[#9AA1C4]">
                Kerala Govt. School
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#E8EAF6]">
                Malayalam Medium
              </p>

              <div className="mt-4 space-y-1.5 text-xs">
                <div className="rounded-[8px] border border-[#8B7CFF]/60 bg-[#8B7CFF]/15 px-2.5 py-1.5 font-medium text-[#E8EAF6]">
                  Maths — Class 4
                </div>
                <div className="rounded-[8px] border border-[#2A3052]/70 bg-[#171B33]/60 px-2.5 py-1.5 text-[#9AA1C4]">
                  EVS — Class 4
                </div>
                <div className="rounded-[8px] border border-[#2A3052]/70 bg-[#171B33]/60 px-2.5 py-1.5 text-[#9AA1C4]">
                  English — Class 4
                </div>
              </div>

              <div className="mt-5 rounded-[8px] border border-[#2A3052] bg-[#171B33]/80 p-2.5 text-[11px] text-[#9AA1C4]">
                No student login or cloud database required
              </div>
            </div>

            {/* Main Lesson Canvas */}
            <div className="p-4 sm:p-5">
              <div className="grid gap-3 sm:grid-cols-3">
                {/* Maths Activity Tile */}
                <div className="rounded-[12px] border border-[#8B7CFF]/50 bg-[#171B33] p-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#8B7CFF]">Maths</span>
                    <span className="text-[#9AA1C4]">Activity</span>
                  </div>
                  <p className="mt-2 text-sm font-bold text-[#E8EAF6]">24 + 18</p>
                  {/* Visual block counters */}
                  <div className="mt-2 flex gap-1" aria-hidden="true">
                    <span className="h-2.5 w-5 rounded bg-[#8B7CFF]/70" />
                    <span className="h-2.5 w-4 rounded bg-[#FFB86B]/70" />
                    <span className="h-2.5 w-3 rounded bg-[#2A3052]" />
                  </div>
                </div>

                {/* EVS Activity Tile */}
                <div className="rounded-[12px] border border-[#2A3052] bg-[#171B33] p-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#FFB86B]">EVS</span>
                    <span className="text-[#9AA1C4]">Visual</span>
                  </div>
                  <svg viewBox="0 0 80 34" className="mt-2 h-8 w-full" aria-hidden="true">
                    <path d="M12 28 Q 28 8 48 22 T 72 10" fill="none" stroke="#FFB86B" strokeWidth="1.6" />
                    <circle cx="48" cy="22" r="3" fill="#8B7CFF" />
                    <circle cx="72" cy="10" r="3" fill="#FFB86B" />
                  </svg>
                </div>

                {/* English Activity Tile */}
                <div className="rounded-[12px] border border-[#2A3052] bg-[#171B33] p-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#E8EAF6]">English</span>
                    <span className="text-[#9AA1C4]">Cards</span>
                  </div>
                  <div className="mt-2 space-y-1.5" aria-hidden="true">
                    <div className="h-2.5 w-4/5 rounded bg-[#2A3052]" />
                    <div className="h-2.5 w-3/5 rounded bg-[#8B7CFF]/45" />
                  </div>
                </div>
              </div>

              {/* Local-First Storage Pipeline Strip */}
              <div className="mt-4 rounded-[12px] border border-[#2A3052] bg-[#12162B] p-3">
                <svg viewBox="0 0 460 54" className="h-12 w-full" aria-hidden="true">
                  <rect x="4" y="9" width="124" height="36" rx="8" fill="#171B33" stroke="#8B7CFF" strokeWidth="1.2" />
                  <text x="66" y="31" textAnchor="middle" fill="#E8EAF6" fontSize="10" fontWeight="600">React + Electron</text>

                  <path d="M132 27 H 164" stroke="#8B7CFF" strokeWidth="1.5" />

                  <rect x="168" y="9" width="114" height="36" rx="8" fill="#171B33" stroke="#2A3052" strokeWidth="1.2" />
                  <text x="225" y="31" textAnchor="middle" fill="#E8EAF6" fontSize="10" fontWeight="600">FastAPI Local</text>

                  <path d="M286 27 H 318" stroke="#FFB86B" strokeWidth="1.5" strokeDasharray="3 2" />

                  <rect x="322" y="9" width="134" height="36" rx="8" fill="#0F1222" stroke="#FFB86B" strokeWidth="1.2" />
                  <text x="389" y="31" textAnchor="middle" fill="#FFB86B" fontSize="10" fontWeight="600">SQLite + IndexedDB</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      );

    case 'customer-feedback-intelligence':
      return (
        <div className="overflow-hidden rounded-[16px] border border-[#2A3052] bg-[#0B0E1B] p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#2A3052]/80 pb-2.5 text-xs">
            <span className="font-semibold text-[#E8EAF6]">
              Conceptual analytics pipeline
            </span>
            <span className="text-[#FFB86B]">535K+ 1-star reviews (2011–2020)</span>
          </div>

          <svg viewBox="0 0 540 220" className="h-52 w-full sm:h-56" aria-hidden="true">
            {/* Left: BERTopic UMAP cluster map */}
            <rect x="4" y="6" width="220" height="206" rx="12" fill="#14182E" stroke="#2A3052" />
            <text x="18" y="26" fill="#9AA1C4" fontSize="10" fontWeight="600">BERTopic UMAP clusters</text>

            <circle cx="72" cy="96" r="38" fill="#8B7CFF" fillOpacity="0.14" stroke="#8B7CFF" strokeWidth="1.3" />
            <circle cx="144" cy="76" r="28" fill="#FFB86B" fillOpacity="0.14" stroke="#FFB86B" strokeWidth="1.3" />
            <circle cx="118" cy="148" r="26" fill="#E8EAF6" fillOpacity="0.06" stroke="#2A3052" strokeWidth="1.2" />
            <circle cx="174" cy="146" r="18" fill="#8B7CFF" fillOpacity="0.12" stroke="#8B7CFF" strokeDasharray="3 2" />
            <circle cx="64" cy="90" r="3" fill="#E8EAF6" />
            <circle cx="80" cy="104" r="3" fill="#8B7CFF" />
            <circle cx="146" cy="74" r="3.5" fill="#FFB86B" />
            <text x="72" y="152" fill="#9AA1C4" fontSize="9">Volume vs. Drift</text>

            {/* Right top: Temporal Cosine Drift Chart */}
            <rect x="236" y="6" width="300" height="122" rx="12" fill="#14182E" stroke="#2A3052" />
            <text x="252" y="26" fill="#9AA1C4" fontSize="10" fontWeight="600">
              Topic cosine drift (threshold 0.75)
            </text>
            <line x1="252" y1="68" x2="518" y2="68" stroke="#FFB86B" strokeOpacity="0.65" strokeDasharray="5 3" strokeWidth="1.2" />
            <path
              d="M 252 104 C 296 100, 326 76, 366 80 C 406 84, 444 42, 514 48"
              fill="none"
              stroke="#8B7CFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="366" cy="80" r="4" fill="#8B7CFF" />
            <circle cx="468" cy="46" r="4.5" fill="#FFB86B" />
            <text x="454" y="38" fill="#FFB86B" fontSize="8.5">Drift shift</text>

            {/* Right bottom: VADER + TreeSHAP SKU Prioritisation */}
            <rect x="236" y="138" width="300" height="74" rx="12" fill="#14182E" stroke="#2A3052" />
            <text x="252" y="158" fill="#9AA1C4" fontSize="10" fontWeight="600">
              VADER + Random Forest + TreeSHAP
            </text>
            <rect x="252" y="172" width="160" height="10" rx="5" fill="#8B7CFF" fillOpacity="0.8" />
            <rect x="418" y="172" width="96" height="10" rx="5" fill="#FFB86B" fillOpacity="0.85" />
            <text x="252" y="198" fill="#9AA1C4" fontSize="8.5">
              SKU severity ranking -&gt; Streamlit &amp; Plotly dashboard
            </text>
          </svg>
        </div>
      );

    case 'roadsafe':
      return (
        <div className="overflow-hidden rounded-[16px] border border-[#2A3052] bg-[#0B0E1B] p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between border-b border-[#2A3052]/80 pb-2 text-xs">
            <span className="font-semibold text-[#E8EAF6]">Station risk &amp; forecast mesh</span>
            <span className="text-[#FFB86B]">Top 10 National Team</span>
          </div>
          <svg viewBox="0 0 380 200" className="h-48 w-full" aria-hidden="true">
            {/* Abstract road corridors (no invented coordinates) */}
            <path
              d="M 24 148 L 96 90 L 182 118 L 268 54 L 352 92 M 96 90 L 140 166 L 246 154 L 182 118 M 182 118 L 204 38 L 268 54"
              fill="none"
              stroke="#2A3052"
              strokeWidth="2"
            />
            <path
              d="M 96 90 L 182 118 L 268 54"
              fill="none"
              stroke="#FFB86B"
              strokeOpacity="0.7"
              strokeWidth="2.4"
            />
            {/* Station risk rings */}
            <circle cx="96" cy="90" r="14" fill="#FFB86B" fillOpacity="0.14" stroke="#FFB86B" strokeWidth="1.4" />
            <circle cx="96" cy="90" r="4.5" fill="#FFB86B" />
            <circle cx="182" cy="118" r="18" fill="#8B7CFF" fillOpacity="0.15" stroke="#8B7CFF" strokeWidth="1.4" />
            <circle cx="182" cy="118" r="5" fill="#8B7CFF" />
            <circle cx="268" cy="54" r="15" fill="#FFB86B" fillOpacity="0.14" stroke="#FFB86B" strokeWidth="1.4" />
            <circle cx="268" cy="54" r="4.5" fill="#FFB86B" />
            <circle cx="24" cy="148" r="4" fill="#9AA1C4" />
            <circle cx="140" cy="166" r="4" fill="#9AA1C4" />
            <circle cx="246" cy="154" r="4.5" fill="#8B7CFF" />
            <circle cx="352" cy="92" r="4" fill="#9AA1C4" />

            {/* Simulation caption */}
            <rect x="14" y="12" width="160" height="32" rx="8" fill="#14182E" stroke="#2A3052" />
            <text x="26" y="32" fill="#E8EAF6" fontSize="9.5">Bengaluru traffic-police data</text>
          </svg>
        </div>
      );

    case 'movieverse':
      return (
        <div className="overflow-hidden rounded-[16px] border border-[#2A3052] bg-[#0B0E1B] p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between border-b border-[#2A3052]/80 pb-2 text-xs">
            <span className="font-semibold text-[#E8EAF6]">Transactional seat reservation</span>
            <span className="text-[#8B7CFF]">UNIQUE (show_id, seat_id)</span>
          </div>
          <svg viewBox="0 0 380 200" className="h-48 w-full" aria-hidden="true">
            {/* Curved cinema screen */}
            <path d="M 48 24 Q 190 6 332 24" fill="none" stroke="#8B7CFF" strokeWidth="2.5" strokeLinecap="round" />
            <text x="190" y="38" textAnchor="middle" fill="#9AA1C4" fontSize="8.5">SCREEN</text>

            {/* 4 rows x 8 seats */}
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
                  rx="4"
                  fill={isLocked ? 'rgba(255, 184, 107, 0.24)' : '#171B33'}
                  stroke={isLocked ? '#FFB86B' : '#2A3052'}
                  strokeWidth="1.2"
                />
              );
            })}

            {/* Layered transaction pipeline footer */}
            <rect x="20" y="158" width="340" height="32" rx="8" fill="#14182E" stroke="#2A3052" />
            <text x="190" y="178" textAnchor="middle" fill="#E8EAF6" fontSize="9.5">
              Controller -&gt; @Transactional Service -&gt; BookingSeat -&gt; MySQL 8.4
            </text>
          </svg>
        </div>
      );

    case 'revia':
      return (
        <div className="overflow-hidden rounded-[16px] border border-[#2A3052] bg-[#0B0E1B] p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between border-b border-[#2A3052]/80 pb-2 text-xs">
            <span className="font-semibold text-[#E8EAF6]">Image-to-recipe pipeline</span>
            <span className="text-[#8B7CFF]">Gemini multimodal API</span>
          </div>
          <svg viewBox="0 0 420 175" className="h-44 w-full" aria-hidden="true">
            {/* Food image preview */}
            <rect x="8" y="16" width="122" height="142" rx="12" fill="#14182E" stroke="#2A3052" />
            <circle cx="69" cy="74" r="34" fill="#171B33" stroke="#8B7CFF" strokeWidth="1.4" />
            <circle cx="58" cy="68" r="10" fill="#FFB86B" fillOpacity="0.35" stroke="#FFB86B" />
            <circle cx="78" cy="82" r="12" fill="#8B7CFF" fillOpacity="0.3" stroke="#8B7CFF" />
            <text x="69" y="136" textAnchor="middle" fill="#9AA1C4" fontSize="9.5">Base64 image input</text>

            {/* Arrow */}
            <path d="M 138 87 H 184" stroke="#8B7CFF" strokeWidth="1.8" />
            <polyline points="178,81 185,87 178,93" fill="none" stroke="#8B7CFF" strokeWidth="1.8" strokeLinecap="round" />

            {/* Structured JSON Recipe Card */}
            <rect x="194" y="16" width="218" height="142" rx="12" fill="#14182E" stroke="#FFB86B" strokeOpacity="0.55" />
            <text x="210" y="38" fill="#FFB86B" fontSize="10" fontWeight="600">Structured JSON recipe</text>
            <rect x="210" y="50" width="186" height="22" rx="6" fill="#0F1222" stroke="#2A3052" />
            <text x="220" y="65" fill="#E8EAF6" fontSize="9">Detected ingredients[]</text>
            <rect x="210" y="80" width="186" height="36" rx="6" fill="#0F1222" stroke="#2A3052" />
            <text x="220" y="96" fill="#9AA1C4" fontSize="9">Dynamic recipe cards +</text>
            <text x="220" y="109" fill="#9AA1C4" fontSize="9">async error handling</text>
            <text x="210" y="140" fill="#8B7CFF" fontSize="8.5">Theme persisted in localStorage</text>
          </svg>
        </div>
      );

    case 'ledgerflow':
      return (
        <div className="overflow-hidden rounded-[18px] border border-dashed border-[#FFB86B]/55 bg-[#0B0E1B] p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#2A3052]/80 pb-3">
            <span className="text-xs font-semibold text-[#E8EAF6]">
              System architecture blueprint (no real funds or card data)
            </span>
            <span className="rounded-[6px] border border-dashed border-[#FFB86B]/65 bg-[#FFB86B]/10 px-2.5 py-0.5 text-xs font-medium text-[#FFB86B]">
              Planned design — target 14 Feb 2027
            </span>
          </div>

          <svg viewBox="0 0 680 260" className="h-60 w-full sm:h-64" aria-hidden="true">
            {/* Modular Monolith Container */}
            <rect x="8" y="10" width="430" height="240" rx="14" fill="#14182E" stroke="#8B7CFF" strokeOpacity="0.5" strokeDasharray="5 4" strokeWidth="1.4" />
            <text x="24" y="32" fill="#9AA1C4" fontSize="10.5" fontWeight="600">
              Modular monolith (Spring Modulith + ArchUnit)
            </text>

            {/* 7 Modules */}
            <rect x="24" y="48" width="122" height="44" rx="8" fill="#0F1222" stroke="#8B7CFF" />
            <text x="85" y="68" textAnchor="middle" fill="#E8EAF6" fontSize="10" fontWeight="600">payment</text>
            <text x="85" y="82" textAnchor="middle" fill="#9AA1C4" fontSize="8">idempotency + FSM</text>

            <rect x="162" y="48" width="128" height="44" rx="8" fill="#0F1222" stroke="#FFB86B" />
            <text x="226" y="68" textAnchor="middle" fill="#FFB86B" fontSize="10" fontWeight="600">ledger</text>
            <text x="226" y="82" textAnchor="middle" fill="#9AA1C4" fontSize="8">SHA-256 hash chain</text>

            <rect x="306" y="48" width="116" height="44" rx="8" fill="#0F1222" stroke="#2A3052" />
            <text x="364" y="68" textAnchor="middle" fill="#E8EAF6" fontSize="10" fontWeight="600">settlement</text>
            <text x="364" y="82" textAnchor="middle" fill="#9AA1C4" fontSize="8">payables</text>

            <rect x="24" y="108" width="122" height="44" rx="8" fill="#0F1222" stroke="#2A3052" />
            <text x="85" y="128" textAnchor="middle" fill="#E8EAF6" fontSize="10" fontWeight="600">risk</text>
            <text x="85" y="142" textAnchor="middle" fill="#9AA1C4" fontSize="8">pre-auth checks</text>

            <rect x="162" y="108" width="128" height="44" rx="8" fill="#0F1222" stroke="#2A3052" />
            <text x="226" y="128" textAnchor="middle" fill="#E8EAF6" fontSize="10" fontWeight="600">webhook</text>
            <text x="226" y="142" textAnchor="middle" fill="#9AA1C4" fontSize="8">async callbacks</text>

            <rect x="306" y="108" width="116" height="44" rx="8" fill="#0F1222" stroke="#8B7CFF" />
            <text x="364" y="128" textAnchor="middle" fill="#E8EAF6" fontSize="10" fontWeight="600">audit</text>
            <text x="364" y="142" textAnchor="middle" fill="#9AA1C4" fontSize="8">Invariant Auditor</text>

            {/* Reconciliation + Spring AI Copilot */}
            <rect x="24" y="170" width="398" height="62" rx="10" fill="#0F1222" stroke="#8B7CFF" strokeOpacity="0.7" />
            <text x="40" y="194" fill="#E8EAF6" fontSize="10.5" fontWeight="600">
              reconciliation + Spring AI copilot
            </text>
            <text x="40" y="213" fill="#9AA1C4" fontSize="9">
              Explains breaks with evidence &amp; confidence — human decides, AI never moves money
            </text>

            {/* Internal arrows */}
            <path d="M 146 70 H 160 M 290 70 H 304 M 364 92 V 106" stroke="#8B7CFF" strokeWidth="1.4" />

            {/* External Connector to Chaos Bank */}
            <path d="M 442 130 H 484" stroke="#FFB86B" strokeWidth="2" strokeDasharray="4 3" />
            <polyline points="478,124 485,130 478,136" fill="none" stroke="#FFB86B" strokeWidth="2" />

            {/* Chaos Bank (Simulated) */}
            <rect x="490" y="42" width="182" height="176" rx="14" fill="#171B33" stroke="#FFB86B" strokeDasharray="5 4" strokeWidth="1.5" />
            <text x="581" y="68" textAnchor="middle" fill="#FFB86B" fontSize="11" fontWeight="700">
              Chaos Bank
            </text>
            <text x="581" y="84" textAnchor="middle" fill="#9AA1C4" fontSize="9">
              Separate simulated bank
            </text>

            {['Timeouts', 'Duplicate callbacks', 'Delayed settlements', 'Wrong amounts'].map((fault, i) => (
              <g key={fault}>
                <rect x="508" y={100 + i * 26} width="146" height="20" rx="6" fill="#0F1222" stroke="#2A3052" />
                <text x="581" y={113 + i * 26} textAnchor="middle" fill="#E8EAF6" fontSize="8.5">{fault}</text>
              </g>
            ))}
          </svg>
        </div>
      );

    case 'butterfly-claw-clip':
      return (
        <div className="overflow-hidden rounded-[18px] border border-[#2A3052] bg-[#0B0E1B] p-4 sm:p-6">
          <div className="mb-3 flex items-center justify-between border-b border-[#2A3052]/80 pb-2 text-xs">
            <span className="font-semibold text-[#E8EAF6]">Illustrative mechanical prototype</span>
            <span className="text-[#8B7CFF]">3D-printed wings + servo actuation</span>
          </div>
          <svg viewBox="0 0 460 230" className="h-56 w-full" aria-hidden="true">
            {/* Blueprint dimension circles */}
            <circle cx="230" cy="122" r="96" fill="none" stroke="#2A3052" strokeDasharray="4 5" />
            {/* Articulated 3D-printed wings */}
            <path
              d="M 220 120 C 172 30, 56 22, 56 96 C 56 144, 144 158, 220 120 Z"
              fill="#8B7CFF"
              fillOpacity="0.16"
              stroke="#8B7CFF"
              strokeWidth="1.8"
            />
            <path
              d="M 220 126 C 174 158, 92 194, 118 210 C 154 220, 200 172, 220 126 Z"
              fill="#8B7CFF"
              fillOpacity="0.09"
              stroke="#8B7CFF"
              strokeWidth="1.4"
            />
            <path
              d="M 240 120 C 288 30, 404 22, 404 96 C 404 144, 316 158, 240 120 Z"
              fill="#FFB86B"
              fillOpacity="0.14"
              stroke="#FFB86B"
              strokeWidth="1.8"
            />
            <path
              d="M 240 126 C 286 158, 368 194, 342 210 C 306 220, 260 172, 240 126 Z"
              fill="#FFB86B"
              fillOpacity="0.09"
              stroke="#FFB86B"
              strokeWidth="1.4"
            />

            {/* Claw spine & servo linkage */}
            <rect x="218" y="74" width="24" height="96" rx="12" fill="#171B33" stroke="#E8EAF6" strokeWidth="1.6" />
            <circle cx="230" cy="122" r="10" fill="#0F1222" stroke="#FFB86B" strokeWidth="2" />
            <circle cx="230" cy="122" r="3.5" fill="#FFB86B" />

            {/* Flapping motion arc */}
            <path d="M 150 42 A 100 100 0 0 1 310 42" fill="none" stroke="#9AA1C4" strokeOpacity="0.6" strokeDasharray="4 4" strokeWidth="1.3" />
            <text x="230" y="24" textAnchor="middle" fill="#9AA1C4" fontSize="9.5">
              Servo-driven wing flap arc (November 2026)
            </text>
          </svg>
        </div>
      );

    case 'issue-escalation-research':
      return (
        <div className="overflow-hidden rounded-[16px] border border-dashed border-[#8B7CFF]/55 bg-[#0B0E1B] p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between border-b border-[#2A3052]/80 pb-2 text-xs">
            <span className="font-semibold text-[#E8EAF6]">Walk-forward CV comparison</span>
            <span className="text-[#FFB86B]">LogReg 0.3739 vs. RF 0.3191</span>
          </div>
          <svg viewBox="0 0 400 155" className="h-40 w-full" aria-hidden="true">
            <rect x="8" y="14" width="110" height="58" rx="10" fill="#14182E" stroke="#2A3052" />
            <text x="63" y="38" textAnchor="middle" fill="#E8EAF6" fontSize="10" fontWeight="600">7 signals</text>
            <text x="63" y="54" textAnchor="middle" fill="#9AA1C4" fontSize="8.5">1,003 observations</text>

            <path d="M 122 43 H 148" stroke="#8B7CFF" strokeWidth="1.6" />

            <rect x="152" y="14" width="122" height="58" rx="10" fill="#14182E" stroke="#8B7CFF" strokeDasharray="3 2" />
            <text x="213" y="38" textAnchor="middle" fill="#E8EAF6" fontSize="10" fontWeight="600">5-fold CV</text>
            <text x="213" y="54" textAnchor="middle" fill="#9AA1C4" fontSize="8.5">2-month purge gap</text>

            <path d="M 278 43 H 304" stroke="#FFB86B" strokeWidth="1.6" />

            <rect x="308" y="14" width="84" height="58" rx="10" fill="#14182E" stroke="#FFB86B" />
            <text x="350" y="38" textAnchor="middle" fill="#FFB86B" fontSize="10" fontWeight="600">PR-AUC</text>
            <text x="350" y="54" textAnchor="middle" fill="#9AA1C4" fontSize="8.5">TreeSHAP</text>

            <rect x="8" y="92" width="290" height="14" rx="7" fill="#FFB86B" />
            <text x="306" y="103" fill="#FFB86B" fontSize="9.5" fontWeight="600">LogReg 0.3739</text>
            <rect x="8" y="116" width="246" height="14" rx="7" fill="#8B7CFF" fillOpacity="0.75" />
            <text x="262" y="127" fill="#9AA1C4" fontSize="9.5">RF 0.3191</text>
          </svg>
        </div>
      );

    case 'sensor-drift-chapter':
      return (
        <div className="overflow-hidden rounded-[16px] border border-dashed border-[#8B7CFF]/55 bg-[#0B0E1B] p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between border-b border-[#2A3052]/80 pb-2 text-xs">
            <span className="font-semibold text-[#E8EAF6]">Sensor drift &amp; edge envelope</span>
            <span className="text-[#8B7CFF]">Literature review (Vol. 6S3)</span>
          </div>
          <svg viewBox="0 0 400 155" className="h-40 w-full" aria-hidden="true">
            <path d="M 16 112 Q 95 108 160 66 T 274 28" fill="none" stroke="#FFB86B" strokeWidth="2.2" />
            <path d="M 16 112 Q 120 110 274 104" fill="none" stroke="#8B7CFF" strokeWidth="1.8" strokeDasharray="5 4" />
            <rect x="290" y="24" width="100" height="96" rx="12" fill="#14182E" stroke="#2A3052" />
            <text x="340" y="48" textAnchor="middle" fill="#E8EAF6" fontSize="9.5" fontWeight="600">Edge limits</text>
            <text x="340" y="68" textAnchor="middle" fill="#9AA1C4" fontSize="8.5">Memory / Compute</text>
            <text x="340" y="84" textAnchor="middle" fill="#9AA1C4" fontSize="8.5">Energy / Latency</text>
            <text x="340" y="104" textAnchor="middle" fill="#FFB86B" fontSize="8">7 gaps / 5 directions</text>
          </svg>
        </div>
      );

    default:
      return null;
  }
}
