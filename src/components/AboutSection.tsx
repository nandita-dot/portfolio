import { ExternalLink } from 'lucide-react';
import { profile } from '../data/profile';

export function AboutSection() {
  const githubUrl =
    profile.links.find((l) => l.label === 'GitHub')?.url ?? 'https://github.com/nandita-dot';
  const linkedinUrl =
    profile.links.find((l) => l.label === 'LinkedIn')?.url ??
    'https://www.linkedin.com/in/nandita-nair-n';
  const leetcodeUrl =
    profile.links.find((l) => l.label === 'LeetCode')?.url ??
    'https://leetcode.com/u/nandita1805';

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="dotted-green-divider mb-14" aria-hidden="true" />

      <div className="mb-8 flex items-center gap-3">
        <span className="font-pixel text-sm text-[#64D98B] sm:text-base">&gt; ABOUT</span>
        <span className="font-mono-code text-xs text-[#929B9A]">// developer_profile</span>
      </div>

      {/* Compact Terminal Profile Panel (Inspired by GitHub > ABOUT card) */}
      <div className="overflow-hidden rounded-[14px] border border-[#2A333E] bg-[#171C24]">
        <div className="grid items-center gap-6 p-6 sm:grid-cols-[1fr_auto] sm:p-8">
          <div>
            <h2
              id="about-heading"
              className="text-3xl font-bold tracking-tight text-[#F1E8CF] sm:text-4xl"
            >
              {profile.name}
            </h2>
            <p className="font-mono-code mt-2 text-sm font-medium text-[#64D98B]">
              {profile.roleLine}
            </p>

            <div className="mt-5 grid gap-3 border-t border-[#2A333E] pt-4 text-sm sm:grid-cols-3">
              <div>
                <span className="font-mono-code block text-[11px] text-[#929B9A]">
                  EDUCATION
                </span>
                <span className="mt-0.5 block font-medium text-[#E7E9E8]">
                  {profile.degree}
                </span>
                <span className="text-xs text-[#929B9A]">{profile.institution}</span>
              </div>
              <div>
                <span className="font-mono-code block text-[11px] text-[#929B9A]">
                  PERIOD
                </span>
                <span className="mt-0.5 block font-medium text-[#E7E9E8]">
                  {profile.studyPeriod}
                </span>
                <span className="text-xs text-[#929B9A]">{profile.location}</span>
              </div>
              <div>
                <span className="font-mono-code block text-[11px] text-[#929B9A]">
                  CGPA
                </span>
                <span className="font-mono-code mt-0.5 block text-lg font-bold text-[#64D98B]">
                  {profile.cgpa}
                </span>
              </div>
            </div>
          </div>

          {/* Pixel Sprite Emblem */}
          <div className="flex justify-start sm:justify-end">
            <svg
              viewBox="0 0 96 96"
              shapeRendering="crispEdges"
              className="h-24 w-24 rounded-[10px] border border-[#369C68]/60 bg-[#0D1015] p-2 sm:h-28 sm:w-28"
              aria-hidden="true"
            >
              <rect x="8" y="8" width="80" height="80" fill="#0D1015" />
              <rect x="20" y="22" width="16" height="16" fill="#64D98B" />
              <rect x="60" y="22" width="16" height="16" fill="#64D98B" />
              <rect x="36" y="38" width="24" height="16" fill="#64D98B" />
              <rect x="26" y="48" width="10" height="24" fill="#64D98B" />
              <rect x="60" y="48" width="10" height="24" fill="#64D98B" />
              <rect x="36" y="54" width="24" height="10" fill="#64D98B" />
            </svg>
          </div>
        </div>

        {/* Retro Stat & Connect Badges Strip */}
        <div className="flex flex-wrap items-center gap-2.5 border-t border-[#2A333E] bg-[#10151C] px-6 py-4 sm:px-8">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-code inline-flex min-h-[40px] items-center gap-2 rounded-[6px] border border-[#2A333E] bg-[#171C24] px-3 py-1.5 text-xs font-medium text-[#E7E9E8] transition-colors hover:border-[#64D98B] hover:text-[#64D98B]"
          >
            <span className="text-[#64D98B]">LINKEDIN</span>
            <span>CONNECT</span>
            <ExternalLink className="h-3 w-3 text-[#929B9A]" aria-hidden="true" />
          </a>

          <a
            href={leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-code inline-flex min-h-[40px] items-center gap-2 rounded-[6px] border border-[#2A333E] bg-[#171C24] px-3 py-1.5 text-xs font-medium text-[#F1E8CF] transition-colors hover:border-[#64D98B]"
          >
            <span className="text-[#64D98B]">LEETCODE</span>
            <span>350+ SOLVED</span>
            <ExternalLink className="h-3 w-3 text-[#929B9A]" aria-hidden="true" />
          </a>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-code inline-flex min-h-[40px] items-center gap-2 rounded-[6px] border border-[#2A333E] bg-[#171C24] px-3 py-1.5 text-xs font-medium text-[#E7E9E8] transition-colors hover:border-[#64D98B] hover:text-[#64D98B]"
          >
            <span className="text-[#64D98B]">GITHUB</span>
            <span>NANDITA-DOT</span>
            <ExternalLink className="h-3 w-3 text-[#929B9A]" aria-hidden="true" />
          </a>

          <span className="font-mono-code inline-flex min-h-[40px] items-center rounded-[6px] border border-[#2A333E] bg-[#171C24] px-3 py-1.5 text-xs text-[#929B9A]">
            COCUBES 615 (6TH RANK IN COLLEGE)
          </span>
        </div>
      </div>

      {/* Short Engineering Introduction */}
      <p className="mt-8 max-w-[68ch] text-base leading-relaxed text-[#E7E9E8]/90 sm:text-lg">
        I work at the intersection of backend engineering, applied AI/ML, algorithmic problem-solving,
        and physical prototyping—focusing on how systems fail, stay consistent under load or offline
        constraints, and hold up in real-world use.
      </p>

      {/* Four Areas Graphical Composition (Asymmetrical Terminal & Pixel-Inspired Visuals) */}
      <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-12">
        {/* 1. Software Engineering */}
        <div className="grid items-center gap-5 border-l-2 border-[#64D98B]/60 pl-5 sm:grid-cols-[200px_1fr]">
          <svg viewBox="0 0 210 150" shapeRendering="crispEdges" className="h-36 w-full" aria-hidden="true">
            <rect x="10" y="14" width="136" height="28" rx="4" fill="#171C24" stroke="#64D98B" strokeWidth="1.5" />
            <text x="24" y="32" fill="#E7E9E8" fontFamily="JetBrains Mono, monospace" fontSize="10">Controllers &amp; UI</text>
            <rect x="26" y="58" width="136" height="28" rx="4" fill="#171C24" stroke="#369C68" strokeWidth="1.5" />
            <text x="40" y="76" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="10">@Transactional</text>
            <rect x="42" y="102" width="136" height="28" rx="4" fill="#0D1015" stroke="#F1E8CF" strokeDasharray="4 3" strokeWidth="1.4" />
            <text x="56" y="120" fill="#F1E8CF" fontFamily="JetBrains Mono, monospace" fontSize="10">SQLite / MySQL</text>
            <rect x="156" y="24" width="6" height="28" fill="#369C68" />
            <rect x="172" y="68" width="6" height="28" fill="#64D98B" />
          </svg>
          <div>
            <span className="font-pixel text-[10px] text-[#64D98B]">01 // SOFTWARE ENGINEERING</span>
            <h3 className="mt-1.5 text-xl font-bold text-[#F1E8CF]">
              Local-first &amp; transactional systems
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#929B9A]">
              Classroom desktop apps with offline SQLite/IndexedDB storage, seat-consistent Spring Boot backends, and fault-tolerant ledger design.
            </p>
          </div>
        </div>

        {/* 2. AI and Machine Learning */}
        <div className="grid items-center gap-5 border-l-2 border-[#369C68]/60 pl-5 sm:grid-cols-[200px_1fr]">
          <svg viewBox="0 0 210 150" className="h-36 w-full" aria-hidden="true">
            <rect x="6" y="10" width="198" height="130" rx="8" fill="#171C24" stroke="#2A333E" />
            <circle cx="52" cy="56" r="26" fill="#64D98B" fillOpacity="0.12" stroke="#64D98B" strokeWidth="1.4" />
            <circle cx="78" cy="48" r="16" fill="#F1E8CF" fillOpacity="0.1" stroke="#F1E8CF" strokeDasharray="3 2" />
            <line x1="18" y1="98" x2="190" y2="98" stroke="#F1E8CF" strokeOpacity="0.5" strokeDasharray="4 3" />
            <path d="M 18 124 C 58 120, 88 86, 124 94 C 154 100, 170 62, 190 68" fill="none" stroke="#64D98B" strokeWidth="2.2" />
            <circle cx="124" cy="94" r="4" fill="#F1E8CF" />
            <circle cx="190" cy="68" r="4" fill="#64D98B" />
          </svg>
          <div>
            <span className="font-pixel text-[10px] text-[#64D98B]">02 // AI &amp; MACHINE LEARNING</span>
            <h3 className="mt-1.5 text-xl font-bold text-[#F1E8CF]">
              Explainable NLP &amp; drift analytics
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#929B9A]">
              BERTopic clustering, VADER sentiment, cosine-similarity drift tracking, TreeSHAP feature attribution, and multimodal Gemini extraction.
            </p>
          </div>
        </div>

        {/* 3. Research and Experimentation */}
        <div className="grid items-center gap-5 border-l-2 border-[#F1E8CF]/45 pl-5 sm:grid-cols-[200px_1fr]">
          <svg viewBox="0 0 210 150" shapeRendering="crispEdges" className="h-36 w-full" aria-hidden="true">
            <rect x="6" y="10" width="198" height="130" rx="8" fill="#171C24" stroke="#2A333E" />
            <text x="18" y="30" fill="#929B9A" fontFamily="JetBrains Mono, monospace" fontSize="9">WALK-FORWARD + PURGE</text>
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <rect x="18" y={42 + i * 20} width={54 + i * 22} height="11" fill="#369C68" />
                <rect x={76 + i * 22} y={42 + i * 20} width="10" height="11" fill="none" stroke="#F1E8CF" strokeDasharray="2 2" />
                <rect x={90 + i * 22} y={42 + i * 20} width="24" height="11" fill="#64D98B" />
              </g>
            ))}
            <rect x="18" y="110" width="132" height="10" fill="#64D98B" />
            <text x="156" y="119" fill="#64D98B" fontFamily="JetBrains Mono, monospace" fontSize="9">0.3739</text>
          </svg>
          <div>
            <span className="font-pixel text-[10px] text-[#F1E8CF]">03 // RESEARCH &amp; LABS</span>
            <h3 className="mt-1.5 text-xl font-bold text-[#F1E8CF]">
              Honest validation &amp; edge synthesis
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#929B9A]">
              Chronological walk-forward evaluation on imbalanced escalation signals and literature synthesis on IoT sensor drift (awaiting decision).
            </p>
          </div>
        </div>

        {/* 4. Hardware and Prototyping */}
        <div className="grid items-center gap-5 border-l-2 border-[#64D98B]/60 pl-5 sm:grid-cols-[200px_1fr]">
          <svg viewBox="0 0 210 150" className="h-36 w-full" aria-hidden="true">
            <rect x="6" y="10" width="198" height="130" rx="8" fill="#171C24" stroke="#2A333E" />
            <path d="M 101 76 C 74 26, 22 24, 22 64 C 22 92, 68 100, 101 76 Z" fill="#64D98B" fillOpacity="0.16" stroke="#64D98B" strokeWidth="1.5" />
            <path d="M 109 76 C 136 26, 188 24, 188 64 C 188 92, 142 100, 109 76 Z" fill="#F1E8CF" fillOpacity="0.12" stroke="#F1E8CF" strokeWidth="1.5" />
            <rect x="98" y="50" width="14" height="54" rx="7" fill="#0D1015" stroke="#E7E9E8" strokeWidth="1.3" />
            <circle cx="105" cy="76" r="5" fill="#64D98B" />
          </svg>
          <div>
            <span className="font-pixel text-[10px] text-[#64D98B]">04 // HARDWARE PROTOTYPING</span>
            <h3 className="mt-1.5 text-xl font-bold text-[#F1E8CF]">
              Physical mechanisms &amp; actuation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#929B9A]">
              3D-printed assemblies, servo-driven motion, and iterative electronics prototyping translating digital concepts into working hardware.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
