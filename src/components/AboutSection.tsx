import { profile } from '../data/profile';

const PILLARS = [
  {
    id: 'software',
    tag: '01 / Systems & Backends',
    title: 'Software engineering',
    description:
      'Local-first desktop tools for classrooms, database-enforced booking consistency, and modular payment systems with explicit state machines.',
    anchor: 'VAAYANA · MovieVerse · LedgerFlow (in progress)',
    projectsText: 'VAAYANA, MovieVerse, LedgerFlow (in progress)',
    align: 'left' as const,
  },
  {
    id: 'aiml',
    tag: '02 / Applied Intelligence',
    title: 'AI and machine learning',
    description:
      'Topic modelling over 535K+ customer reviews, cosine-similarity drift tracking, TreeSHAP interpretability, and multimodal JSON extraction.',
    anchor: 'Customer Feedback Intelligence, Revia, RoadSafe India',
    projectsText: 'Customer Feedback Intelligence, Revia, RoadSafe India',
    align: 'right' as const,
  },
  {
    id: 'research',
    tag: '03 / Empirical Rigour',
    title: 'Research and experimentation',
    description:
      'Leakage-aware chronological walk-forward cross-validation, PR-AUC benchmarking, and literature synthesis on edge IoT sensor drift.',
    anchor: 'Two submitted manuscripts (awaiting decision)',
    projectsText: 'Two submitted manuscripts (awaiting decision)',
    align: 'left' as const,
  },
  {
    id: 'hardware',
    tag: '04 / Physical Builds',
    title: 'Hardware and prototyping',
    description:
      'Translating mechanical concepts into working physical prototypes with 3D-printed linkages, servo actuation, and embedded iteration.',
    anchor: 'Butterfly claw clip (completed prototype)',
    projectsText: 'Butterfly claw clip (completed prototype)',
    align: 'right' as const,
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 overflow-hidden border-t border-[#2A3052]/70 py-24 sm:py-32"
    >
      {/* Oversized architectural watermark typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-10 hidden select-none text-[clamp(6rem,15vw,14rem)] font-bold leading-none tracking-tighter text-transparent lg:block"
        style={{
          fontFamily: 'var(--font-display)',
          WebkitTextStroke: '1px rgba(139, 124, 255, 0.14)',
        }}
      >
        Practice
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Spread Header (No dark container boxes) */}
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="text-sm font-medium text-[#8B7CFF]">Engineering practice</p>
            <h2
              id="about-heading"
              className="mt-3 text-[clamp(2.25rem,4.6vw,4rem)] font-bold leading-[1.06] tracking-tight text-[#E8EAF6]"
            >
              Building systems that hold up across code, data, and hardware.
            </h2>
          </div>

          <div className="border-l-2 border-[#8B7CFF]/60 pl-5">
            <p className="text-base leading-relaxed text-[#9AA1C4]">
              Final-year Computer Science undergraduate in {profile.location} at{' '}
              <span className="text-[#E8EAF6]">{profile.institution}</span> ({profile.studyPeriod}).
            </p>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm">
              <div>
                <span className="block text-xs text-[#9AA1C4]">Academic standing</span>
                <span className="font-semibold text-[#FFB86B]">CGPA {profile.cgpa}</span>
              </div>
              <div>
                <span className="block text-xs text-[#9AA1C4]">Active build</span>
                <span className="font-semibold text-[#E8EAF6]">LedgerFlow (target 14 Feb 2027)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Large Unified 4-Discipline Engineering Mural (Open on Canvas, NO 4 generic boxes) */}
        <div className="relative mt-16">
          {/* Desktop unified blueprint SVG backbone connecting all 4 disciplines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1120 560"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            {/* Outer blueprint frame arcs */}
            <circle cx="560" cy="280" r="210" fill="none" stroke="#2A3052" strokeWidth="1" strokeDasharray="6 6" />
            <circle cx="560" cy="280" r="92" fill="#0F1222" stroke="#8B7CFF" strokeOpacity="0.45" strokeWidth="1.4" />
            <circle cx="560" cy="280" r="14" fill="#8B7CFF" fillOpacity="0.2" stroke="#FFB86B" strokeWidth="1.5" />
            <circle cx="560" cy="280" r="4" fill="#FFB86B" />

            {/* Diagonal conduit lines radiating from central hub to the 4 disciplines */}
            <path d="M 480 210 L 350 135 H 275" fill="none" stroke="#8B7CFF" strokeOpacity="0.3" strokeWidth="1.4" />
            <path d="M 640 210 L 770 135 H 845" fill="none" stroke="#FFB86B" strokeOpacity="0.3" strokeWidth="1.4" />
            <path d="M 480 350 L 350 425 H 275" fill="none" stroke="#8B7CFF" strokeOpacity="0.3" strokeWidth="1.4" strokeDasharray="4 4" />
            <path d="M 640 350 L 770 425 H 845" fill="none" stroke="#FFB86B" strokeOpacity="0.3" strokeWidth="1.4" />

            {/* Junction dots */}
            <circle cx="350" cy="135" r="3.5" fill="#8B7CFF" />
            <circle cx="770" cy="135" r="3.5" fill="#FFB86B" />
            <circle cx="350" cy="425" r="3.5" fill="#8B7CFF" />
            <circle cx="770" cy="425" r="3.5" fill="#FFB86B" />

            {/* Center hub caption */}
            <text x="560" y="315" textAnchor="middle" fill="#9AA1C4" fontSize="11" fontWeight="600">
              Four connected tracks
            </text>
          </svg>

          {/* 4 Large Illustrated Compositions */}
          <div className="relative z-10 grid gap-12 lg:grid-cols-2 lg:gap-x-36 lg:gap-y-16">
            {/* 1. Software Engineering */}
            <div className="grid items-center gap-6 sm:grid-cols-[210px_1fr]">
              <svg viewBox="0 0 220 180" className="h-44 w-full shrink-0" aria-hidden="true">
                {/* Isometric-inspired multi-tier software architecture */}
                <polygon points="110,16 196,52 110,88 24,52" fill="#171B33" stroke="#8B7CFF" strokeWidth="1.6" />
                <text x="110" y="56" textAnchor="middle" fill="#E8EAF6" fontSize="10" fontWeight="600">Client &amp; Desktop UI</text>

                <polygon points="110,64 196,100 110,136 24,100" fill="#171B33" stroke="#2A3052" strokeWidth="1.5" />
                <text x="110" y="104" textAnchor="middle" fill="#9AA1C4" fontSize="10">FastAPI / Spring Boot</text>

                <polygon points="110,112 196,148 110,174 24,148" fill="#0F1222" stroke="#FFB86B" strokeDasharray="4 3" strokeWidth="1.4" />
                <text x="110" y="150" textAnchor="middle" fill="#FFB86B" fontSize="9.5">SQLite / MySQL / Ledger</text>

                <line x1="36" y1="52" x2="36" y2="148" stroke="#8B7CFF" strokeOpacity="0.4" strokeDasharray="3 3" />
                <line x1="184" y1="52" x2="184" y2="148" stroke="#FFB86B" strokeOpacity="0.4" strokeDasharray="3 3" />
              </svg>

              <div>
                <h3 className="text-xl font-bold text-[#E8EAF6]">{PILLARS[0].title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA1C4]">
                  {PILLARS[0].description}
                </p>
                <p className="mt-3 text-xs font-medium text-[#8B7CFF]">
                  {PILLARS[0].projectsText}
                </p>
              </div>
            </div>

            {/* 2. AI and Machine Learning */}
            <div className="grid items-center gap-6 sm:grid-cols-[210px_1fr]">
              <svg viewBox="0 0 220 180" className="h-44 w-full shrink-0" aria-hidden="true">
                {/* Large Topic Cluster + Cosine Drift Waveform */}
                <circle cx="58" cy="58" r="36" fill="#8B7CFF" fillOpacity="0.1" stroke="#8B7CFF" strokeWidth="1.4" />
                <circle cx="92" cy="48" r="22" fill="#FFB86B" fillOpacity="0.1" stroke="#FFB86B" strokeDasharray="3 2" strokeWidth="1.2" />
                <circle cx="48" cy="50" r="3.5" fill="#E8EAF6" />
                <circle cx="66" cy="68" r="3.5" fill="#8B7CFF" />
                <circle cx="94" cy="48" r="3.5" fill="#FFB86B" />

                {/* Drift threshold line */}
                <line x1="20" y1="118" x2="204" y2="118" stroke="#FFB86B" strokeOpacity="0.6" strokeDasharray="4 3" strokeWidth="1.2" />
                <text x="198" y="112" textAnchor="end" fill="#FFB86B" fontSize="8.5">0.75 drift threshold</text>

                {/* Signal curve */}
                <path
                  d="M 20 156 C 58 152, 82 110, 118 122 C 150 132, 168 86, 202 92"
                  fill="none"
                  stroke="#8B7CFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="118" cy="122" r="4" fill="#FFB86B" />
                <circle cx="202" cy="92" r="4" fill="#8B7CFF" />
              </svg>

              <div>
                <h3 className="text-xl font-bold text-[#E8EAF6]">{PILLARS[1].title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA1C4]">
                  {PILLARS[1].description}
                </p>
                <p className="mt-3 text-xs font-medium text-[#FFB86B]">
                  {PILLARS[1].projectsText}
                </p>
              </div>
            </div>

            {/* 3. Research and Experimentation */}
            <div className="grid items-center gap-6 sm:grid-cols-[210px_1fr]">
              <svg viewBox="0 0 220 180" className="h-44 w-full shrink-0" aria-hidden="true">
                {/* Walk-forward cross-validation fold stack + PR-AUC comparison */}
                <text x="16" y="24" fill="#9AA1C4" fontSize="9" fontWeight="600">Walk-forward folds + 2m purge</text>
                {[0, 1, 2].map((row) => {
                  const y = 36 + row * 24;
                  const trainW = 54 + row * 24;
                  const valX = 16 + trainW + 18;
                  return (
                    <g key={row}>
                      <rect x="16" y={y} width={trainW} height="14" rx="4" fill="#8B7CFF" fillOpacity="0.45" stroke="#8B7CFF" strokeWidth="1" />
                      <rect x={16 + trainW + 4} y={y} width="10" height="14" rx="2" fill="none" stroke="#FFB86B" strokeDasharray="2 2" />
                      <rect x={valX} y={y} width="28" height="14" rx="4" fill="#FFB86B" fillOpacity="0.85" />
                    </g>
                  );
                })}
                {/* Mini PR-AUC comparison at bottom */}
                <line x1="16" y1="120" x2="204" y2="120" stroke="#2A3052" strokeWidth="1" />
                <rect x="16" y="132" width="142" height="10" rx="5" fill="#FFB86B" />
                <text x="165" y="140" fill="#FFB86B" fontSize="8.5" fontWeight="600">LogReg 0.3739</text>
                <rect x="16" y="150" width="118" height="10" rx="5" fill="#8B7CFF" fillOpacity="0.7" />
                <text x="141" y="158" fill="#9AA1C4" fontSize="8.5">RF 0.3191</text>
              </svg>

              <div>
                <h3 className="text-xl font-bold text-[#E8EAF6]">{PILLARS[2].title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA1C4]">
                  {PILLARS[2].description}
                </p>
                <p className="mt-3 text-xs font-medium text-[#8B7CFF]">
                  {PILLARS[2].projectsText}
                </p>
              </div>
            </div>

            {/* 4. Hardware and Prototyping */}
            <div className="grid items-center gap-6 sm:grid-cols-[210px_1fr]">
              <svg viewBox="0 0 220 180" className="h-44 w-full shrink-0" aria-hidden="true">
                {/* Detailed mechanical butterfly wing + servo gear teeth */}
                <path
                  d="M 106 94 C 78 24, 16 20, 16 74 C 16 108, 68 118, 106 94 Z"
                  fill="#8B7CFF"
                  fillOpacity="0.16"
                  stroke="#8B7CFF"
                  strokeWidth="1.6"
                />
                <path
                  d="M 106 98 C 78 122, 34 146, 50 158 C 72 164, 96 130, 106 98 Z"
                  fill="#8B7CFF"
                  fillOpacity="0.09"
                  stroke="#8B7CFF"
                  strokeWidth="1.2"
                />
                <path
                  d="M 114 94 C 142 24, 204 20, 204 74 C 204 108, 152 118, 114 94 Z"
                  fill="#FFB86B"
                  fillOpacity="0.14"
                  stroke="#FFB86B"
                  strokeWidth="1.6"
                />
                <path
                  d="M 114 98 C 142 122, 186 146, 170 158 C 148 164, 124 130, 114 98 Z"
                  fill="#FFB86B"
                  fillOpacity="0.09"
                  stroke="#FFB86B"
                  strokeWidth="1.2"
                />
                {/* Servo center horn & actuation arc */}
                <rect x="102" y="64" width="16" height="58" rx="8" fill="#171B33" stroke="#E8EAF6" strokeWidth="1.4" />
                <circle cx="110" cy="94" r="7" fill="#0F1222" stroke="#FFB86B" strokeWidth="1.8" />
                <circle cx="110" cy="94" r="2.5" fill="#FFB86B" />
                <path d="M 56 34 A 66 66 0 0 1 164 34" fill="none" stroke="#9AA1C4" strokeOpacity="0.55" strokeDasharray="4 4" strokeWidth="1.2" />
              </svg>

              <div>
                <h3 className="text-xl font-bold text-[#E8EAF6]">{PILLARS[3].title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA1C4]">
                  {PILLARS[3].description}
                </p>
                <p className="mt-3 text-xs font-medium text-[#FFB86B]">
                  {PILLARS[3].projectsText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
