import { useEffect, useState } from 'react';
import { usePointer } from '../context/PointerContext';
import { profile } from '../data/profile';
import type { PortfolioTheme } from '../hooks/useTheme';
import { PixelSkyScene } from './PixelSkyScene';

const ARRIVAL_STORAGE_KEY = 'nn-arrival-played';

const TERMINAL_COMMITS = [
  'vaayana: local-first classroom SQLite sync',
  'feedback-intel: cosine drift 0.75 detector',
  'roadsafe: IBM Hackathon Top 10 UI',
  'movieverse: unique(show_id, seat_id) lock',
  'ledgerflow: SHA-256 ledger [target 2027-02]',
];

function hasPlayedArrival(): boolean {
  try {
    return window.sessionStorage.getItem(ARRIVAL_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markArrivalPlayed() {
  try {
    window.sessionStorage.setItem(ARRIVAL_STORAGE_KEY, '1');
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function WorkstationIllustration({
  theme = 'night',
  isScreenMode = false,
}: {
  theme?: PortfolioTheme;
  isScreenMode?: boolean;
}) {
  const { prefersReducedMotion } = usePointer();
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [arrivalStage, setArrivalStage] = useState<number>(() => {
    if (typeof window === 'undefined') return 4;
    if (!isScreenMode || prefersReducedMotion || hasPlayedArrival()) return 4;
    return 0;
  });

  useEffect(() => {
    if (prefersReducedMotion || !isScreenMode) {
      setArrivalStage(4);
      return;
    }
    if (hasPlayedArrival()) {
      setArrivalStage(4);
      return;
    }

    const t1 = window.setTimeout(() => setArrivalStage((s) => Math.max(s, 1)), 140);
    const t2 = window.setTimeout(() => setArrivalStage((s) => Math.max(s, 2)), 1350);
    const t3 = window.setTimeout(() => setArrivalStage((s) => Math.max(s, 3)), 2400);
    const t4 = window.setTimeout(() => {
      setArrivalStage(4);
      markArrivalPlayed();
    }, 3350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [isScreenMode, prefersReducedMotion]);

  const handleSkipArrival = () => {
    setArrivalStage(4);
    markArrivalPlayed();
  };

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setActiveLineIdx((prev) => (prev + 1) % TERMINAL_COMMITS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  const skyLabel =
    theme === 'day'
      ? 'daytime sun and clouds'
      : theme === 'sunset'
        ? 'warm sunset horizon'
        : 'night sky moon and stars';

  const deskInPlace = arrivalStage >= 1;
  const isPushing = arrivalStage <= 1 && !prefersReducedMotion;
  const isWalkingToChair = arrivalStage === 2 && !prefersReducedMotion;
  const isSeated = arrivalStage >= 3 || prefersReducedMotion;
  // Stage 0: desk + pushing sprite shifted +150px right (hand braced at monitor/desk edge)
  // Stage 1: desk + pushing sprite slide together +150px -> 0px
  // Stage 2: desk stays at 0px; standing sprite walks left across floor from x~440 -> chair x~90 (-350px)
  const standingTransformX =
    arrivalStage === 0 ? 145 : arrivalStage === 1 ? 0 : -350;
  const annotationVisible = arrivalStage >= 3;
  const isBooting = arrivalStage < 4;

  return (
    <div className="overflow-hidden rounded-[14px] border border-line bg-deep shadow-2xl">
      {/* Retro Window Chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-line bg-surface px-3 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-accent" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-accent-dim" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-heading" />
          <span className="font-pixel ml-1 truncate text-[9px] text-ink sm:ml-2 sm:text-[10px]">
            {isBooting ? '> NANDITA-NAIR // booting...' : 'WORKSTATION // NANDITA-NAIR'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {isBooting && (
            <button
              type="button"
              onClick={handleSkipArrival}
              className="font-mono-code rounded-[4px] border border-accent/60 bg-canvas px-2 py-0.5 text-[10px] font-semibold text-accent transition-colors hover:bg-accent-fill hover:text-accent-fg"
            >
              Skip intro
            </button>
          )}
          <span className="font-mono-code shrink-0 whitespace-nowrap text-[10px] text-accent sm:text-[11px]">
            {isBooting ? 'status: booting' : 'status: building'}
          </span>
        </div>
      </div>

      {/* Custom Pixel-Art Developer Workstation Scene */}
      <div className="relative bg-charcoal p-3 sm:p-4">
        <svg
          data-workstation-svg
          viewBox="0 0 640 370"
          shapeRendering="crispEdges"
          className="h-auto w-full"
          role="img"
          aria-label={`Pixel-art developer workstation showing a window with ${skyLabel}, bookshelf, clock, potted plant, hackathon trophy, sleeping cat, seated developer sprite, and glowing green terminal monitor`}
        >
          {/* Room Wall & Subtle Pixel Floor */}
          <rect x="0" y="0" width="640" height="270" fill="var(--bg-blueprint)" />
          <rect x="0" y="270" width="640" height="100" fill="var(--bg-deep)" />
          <rect x="0" y="268" width="640" height="4" fill="var(--border-line)" />

          {/* Sky Window (left) */}
          <rect x="28" y="34" width="128" height="148" fill="var(--bg-elevated)" />
          <PixelSkyScene
            theme={theme}
            variant="window"
            prefersReducedMotion={prefersReducedMotion}
          />
          {/* Window mullions */}
          <rect x="90" y="40" width="4" height="136" fill="var(--bg-elevated)" />
          <rect x="34" y="106" width="116" height="4" fill="var(--bg-elevated)" />

          {/* Wall Clock */}
          <rect x="556" y="34" width="44" height="44" fill="var(--border-line)" />
          <rect x="560" y="38" width="36" height="36" fill="#F1E8CF" />
          <rect x="576" y="46" width="4" height="12" fill="#0D1015" />
          <rect x="576" y="54" width="10" height="4" fill="#369C68" />

          {/* Bookshelf & Language Books (top right) */}
          <rect x="444" y="112" width="166" height="8" fill="var(--border-line)" />
          {/* Coloured pixel book spines */}
          <rect x="454" y="68" width="14" height="44" fill="#64D98B" />
          <rect x="470" y="74" width="12" height="38" fill="#F1E8CF" />
          <rect x="484" y="64" width="14" height="48" fill="#369C68" />
          <rect x="500" y="72" width="12" height="40" fill="#D98A4E" />
          <rect x="514" y="68" width="14" height="44" fill="#6096BA" />
          {/* Book spine labels */}
          <rect x="458" y="78" width="6" height="4" fill="#0D1015" />
          <rect x="488" y="74" width="6" height="4" fill="#0D1015" />

          {/* Potted Pixel Plant on Shelf */}
          <rect x="552" y="88" width="24" height="24" fill="#C97B4B" />
          <rect x="548" y="84" width="32" height="6" fill="#A65E34" />
          <rect x="560" y="64" width="8" height="20" fill="#369C68" />
          <rect x="550" y="68" width="12" height="8" fill="#64D98B" />
          <rect x="566" y="62" width="12" height="8" fill="#64D98B" />
          <rect x="556" y="54" width="12" height="8" fill="#64D98B" />

          {/* Pushable Workstation Desk Unit sliding in from the RIGHT */}
          <g
            style={{
              transform: deskInPlace ? 'translateX(0px)' : 'translateX(150px)',
              transition: prefersReducedMotion
                ? 'none'
                : 'transform 1100ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >

          {/* Desk Surface */}
          <rect x="130" y="252" width="484" height="18" fill="var(--border-line)" />
          <rect x="130" y="252" width="484" height="4" fill="var(--bg-elevated)" />
          <rect x="150" y="270" width="18" height="90" fill="var(--bg-elevated)" />
          <rect x="578" y="270" width="18" height="90" fill="var(--bg-elevated)" />

          {/* Desk Lamp (left of monitor) */}
          <rect x="148" y="238" width="28" height="14" fill="var(--bg-elevated)" />
          <rect x="158" y="182" width="8" height="56" fill="var(--border-line)" />
          <rect x="158" y="176" width="26" height="8" fill="var(--border-line)" />
          <rect x="178" y="172" width="24" height="16" fill="#F1E8CF" />
          <polygon points="178,188 202,188 214,252 164,252" fill="#F1E8CF" fillOpacity="0.1" />

          {/* Main CRT / Retro Developer Monitor */}
          <rect x="210" y="54" width="224" height="168" fill="#202832" />
          <rect x="216" y="60" width="212" height="152" fill="#0A0E12" />
          {/* Monitor stand */}
          <rect x="304" y="222" width="36" height="20" fill="#2A333E" />
          <rect x="282" y="242" width="80" height="10" fill="#3A4654" />

          {/* Terminal header inside pixel monitor */}
          <rect x="216" y="60" width="212" height="22" fill="#171C24" />
          <text
            x="228"
            y="75"
            fill="#64D98B"
            fontFamily="Silkscreen, monospace"
            fontSize="11"
          >
            NANDITA-NAIR
          </text>
          <rect x="406" y="67" width="8" height="8" fill="#64D98B" />

          {/* Live-scrolling commit lines inside CRT monitor */}
          <text
            x="226"
            y="102"
            fill="#369C68"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9.5"
          >
            $ git log --oneline -n 4
          </text>
          {TERMINAL_COMMITS.slice(0, 4).map((line, i) => {
            const isHighlighted = i === activeLineIdx % 4;
            const displayLine =
              line.length > 34 ? `${line.slice(0, 32)}..` : line;
            return (
              <text
                key={line}
                x="226"
                y={122 + i * 19}
                fill={isHighlighted ? '#F1E8CF' : '#64D98B'}
                fontFamily="JetBrains Mono, monospace"
                fontSize="8.8"
              >
                {isHighlighted ? `> ${displayLine}` : `  ${displayLine}`}
              </text>
            );
          })}
          <text
            x="226"
            y="202"
            fill="#64D98B"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9.5"
          >
            $ ./ready
          </text>
          <rect
            x="286"
            y="193"
            width="7"
            height="11"
            fill="#64D98B"
            className="animate-terminal-blink"
          />

          {/* Mechanical Keyboard & Mouse */}
          <rect x="256" y="242" width="128" height="10" fill="#171C24" />
          <rect x="262" y="244" width="116" height="4" fill="#64D98B" fillOpacity="0.55" />
          <rect x="402" y="242" width="22" height="10" fill="#202832" />

          {/* Gold Pixel Hackathon Trophy on Desk (right of monitor) */}
          <rect x="470" y="238" width="28" height="14" fill="#202832" />
          <rect x="478" y="226" width="12" height="12" fill="#D9A441" />
          <rect x="468" y="200" width="32" height="26" fill="#F1C453" />
          <rect x="462" y="204" width="6" height="14" fill="#D9A441" />
          <rect x="500" y="204" width="6" height="14" fill="#D9A441" />
          <rect x="474" y="204" width="6" height="12" fill="#F1E8CF" />

          {/* Coffee Mug */}
          <rect x="526" y="230" width="20" height="22" fill="#F1E8CF" />
          <rect x="546" y="234" width="6" height="12" fill="#F1E8CF" />
          <rect x="530" y="220" width="4" height="6" fill="#929B9A" fillOpacity="0.55" />
          <rect x="538" y="216" width="4" height="8" fill="#929B9A" fillOpacity="0.45" />
          </g>

          {/* Sleeping Pixel Cat on Floor Mat (bottom right) */}
          <rect x="500" y="328" width="104" height="26" fill="var(--bg-surface)" stroke="var(--border-line)" strokeWidth="2" />
          <rect x="526" y="314" width="48" height="22" fill="#202832" />
          <rect x="520" y="302" width="22" height="20" fill="#2A333E" />
          <rect x="520" y="296" width="6" height="6" fill="#2A333E" />
          <rect x="536" y="296" width="6" height="6" fill="#2A333E" />
          <rect x="574" y="324" width="16" height="8" fill="#202832" />
          <text
            x="556"
            y="296"
            fill="var(--green-terminal)"
            fontFamily="Silkscreen, monospace"
            fontSize="11"
          >
            z z
          </text>

          {/* Desk Chair on Left of Workstation */}
          <g
            style={{
              opacity: isSeated ? 1 : 0.85,
              transition: prefersReducedMotion ? 'none' : 'opacity 280ms ease',
            }}
          >
            <rect x="64" y="216" width="12" height="72" fill="#202832" />
            <rect x="76" y="278" width="54" height="10" fill="#2A333E" />
            <rect x="98" y="288" width="10" height="42" fill="#202832" />
            <rect x="74" y="330" width="56" height="6" fill="#2A333E" />
            <rect x="74" y="336" width="10" height="8" fill="#10151C" />
            <rect x="120" y="336" width="10" height="8" fill="#10151C" />
          </g>

          {/* Large Pixel Nandita Avatar (walks in from right pushing desk, sits & types) */}
          <g
            data-hero-avatar
            style={{
              transform: isSeated ? 'translateX(0px)' : `translateX(${standingTransformX}px)`,
              transition: prefersReducedMotion
                ? 'none'
                : isPushing
                  ? 'transform 1100ms cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'transform 950ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {!isSeated ? (
              /* Standing / pushing pose braced against right side of desk/monitor facing LEFT */
              <g className={isPushing || isWalkingToChair ? 'animate-sprite-bob' : undefined}>
                {/* Hair & green pixel clip (top y=176 -> bottom shoes y=334 => 158 SVG units) */}
                <rect x="462" y="176" width="44" height="40" fill="#181D24" />
                <rect x="496" y="196" width="14" height="28" fill="#181D24" />
                <rect x="484" y="182" width="8" height="6" fill="#64D98B" />
                {/* Face facing left */}
                <rect x="456" y="186" width="32" height="28" fill="#E6B89C" />
                <rect x="462" y="196" width="5" height="5" fill="#10151C" />
                {/* Green hoodie torso */}
                <rect x="462" y="216" width="42" height="62" fill="#369C68" />
                <rect x="462" y="216" width="8" height="62" fill="#64D98B" />
                {/* Braced arms pushing desk leftwards */}
                <rect x="434" y="230" width="34" height="14" fill="#369C68" />
                <rect x="424" y="232" width="12" height="12" fill="#E6B89C" />
                {/* Striding legs & sneakers */}
                <rect x="464" y="278" width="16" height="46" fill="#202832" />
                <rect x="486" y="278" width="16" height="46" fill="#202832" />
                <rect x="456" y="324" width="24" height="10" fill="#F1E8CF" />
                <rect x="482" y="324" width="24" height="10" fill="#F1E8CF" />
              </g>
            ) : (
              /* Seated typing pose on left chair facing right (158 SVG units: y=176..334) */
              <g>
                {/* Hair & clip */}
                <rect x="78" y="176" width="44" height="40" fill="#181D24" />
                <rect x="74" y="196" width="14" height="30" fill="#181D24" />
                <rect x="86" y="182" width="8" height="6" fill="#64D98B" />
                {/* Face facing right */}
                <rect x="94" y="186" width="32" height="28" fill="#E6B89C" />
                <rect x="116" y="196" width="5" height="5" fill="#10151C" />
                {/* Green hoodie torso */}
                <rect x="80" y="216" width="44" height="58" fill="#369C68" />
                <rect x="112" y="216" width="8" height="58" fill="#64D98B" />
                {/* Animated typing arms & hands over desk/keyboard */}
                <g className={!prefersReducedMotion ? 'animate-typing-hands' : undefined}>
                  <rect x="116" y="236" width="36" height="14" fill="#369C68" />
                  <rect x="150" y="238" width="14" height="12" fill="#E6B89C" />
                </g>
                {/* Seated legs & sneakers */}
                <rect x="86" y="274" width="46" height="16" fill="#202832" />
                <rect x="120" y="286" width="16" height="40" fill="#202832" />
                <rect x="120" y="324" width="24" height="10" fill="#F1E8CF" />
              </g>
            )}
          </g>
        </svg>

        {/* Handwritten-style callout pointing at pixel Nandita sprite + caption */}
        <div
          className="mt-2.5 flex flex-col gap-1.5 border-t border-line/80 pt-2.5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div
            className="flex items-center gap-2 text-heading"
            style={{
              opacity: annotationVisible ? 1 : 0,
              transition: prefersReducedMotion ? 'none' : 'opacity 320ms ease',
            }}
          >
            <svg
              viewBox="0 0 28 18"
              className="h-4 w-7 shrink-0 text-accent"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M26 14 C16 14, 9 10, 6 3"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M2 7 L6 2 L11 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-mono-code text-xs italic text-heading">
              {profile.annotation}
            </span>
          </div>

          <p className="font-mono-code text-[11px] leading-relaxed text-muted sm:text-right">
            Monitor cycles real builds; trophy marks IBM National Hackathon Top 10.
          </p>
        </div>
      </div>
    </div>
  );
}
