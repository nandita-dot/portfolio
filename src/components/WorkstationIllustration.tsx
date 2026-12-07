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
  replaySignal = 0,
}: {
  theme?: PortfolioTheme;
  isScreenMode?: boolean;
  replaySignal?: number;
}) {
  const { prefersReducedMotion } = usePointer();
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [arrivalStage, setArrivalStage] = useState<number>(() => {
    if (typeof window === 'undefined') return 7;
    if (!isScreenMode || prefersReducedMotion || hasPlayedArrival()) return 7;
    return 0;
  });

  useEffect(() => {
    if (prefersReducedMotion || !isScreenMode) {
      setArrivalStage(7);
      return;
    }

    const isForcedReplay = replaySignal > 0;
    if (!isForcedReplay && hasPlayedArrival()) {
      setArrivalStage(7);
      return;
    }

    setArrivalStage(0);

    const t1 = window.setTimeout(() => setArrivalStage((s) => Math.max(s, 1)), 750);
    const t2 = window.setTimeout(() => setArrivalStage((s) => Math.max(s, 2)), 1250);
    const t3 = window.setTimeout(() => setArrivalStage((s) => Math.max(s, 3)), 1750);
    const t4 = window.setTimeout(() => setArrivalStage((s) => Math.max(s, 4)), 2200);
    const t5 = window.setTimeout(() => setArrivalStage((s) => Math.max(s, 5)), 2800);
    const t6 = window.setTimeout(() => setArrivalStage((s) => Math.max(s, 6)), 3950);
    const t7 = window.setTimeout(() => {
      setArrivalStage(7);
      markArrivalPlayed();
    }, 4650);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(t5);
      window.clearTimeout(t6);
      window.clearTimeout(t7);
    };
  }, [isScreenMode, prefersReducedMotion, replaySignal]);

  const handleSkipArrival = () => {
    setArrivalStage(7);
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

  const showBootTerminal = arrivalStage <= 1 && !prefersReducedMotion;
  const showDeskBase = arrivalStage >= 1 || prefersReducedMotion;
  const showMonitor = arrivalStage >= 2 || prefersReducedMotion;
  const showKeyboard = arrivalStage >= 3 || prefersReducedMotion;
  const showLampAndProps = arrivalStage >= 4 || prefersReducedMotion;
  const isWalkingIn = arrivalStage === 5 && !prefersReducedMotion;
  const isSeated = arrivalStage >= 6 || prefersReducedMotion;
  const handsJustMet = arrivalStage === 6 && !prefersReducedMotion;
  // Walk-in glides from right edge (+140px) leftwards across floor to chair (-342px)
  const walkingTransformX = isWalkingIn ? -342 : 140;
  const annotationVisible = arrivalStage >= 6 || prefersReducedMotion;
  const isBooting = arrivalStage < 7;

  const chromeStatusText =
    arrivalStage <= 1
      ? '> NANDITA-NAIR'
      : arrivalStage <= 4
        ? 'ASSEMBLING // DESK'
        : arrivalStage === 5
          ? 'ARRIVING // WORKSTATION'
          : 'WORKSTATION // NANDITA-NAIR';

  return (
    <div className="overflow-hidden rounded-[14px] border border-line bg-deep shadow-2xl">
      {/* Retro Window Chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-line bg-surface px-3 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-accent" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-accent-dim" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-heading" />
          <span className="font-pixel ml-1 truncate text-[9px] text-ink sm:ml-2 sm:text-[10px]">
            {chromeStatusText}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {isBooting && (
            <button
              type="button"
              onClick={handleSkipArrival}
              data-skip-intro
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

          {/* Terminal Boot Overlay (Stage 0-1 before CRT monitor snaps in) */}
          {showBootTerminal && (
            <g data-boot-terminal>
              <rect
                x="176"
                y="84"
                width="288"
                height="118"
                fill="#0A0E12"
                stroke="#64D98B"
                strokeWidth="3"
              />
              <rect x="179" y="87" width="282" height="22" fill="#171C24" />
              <text
                x="192"
                y="102"
                fill="#64D98B"
                fontFamily="Silkscreen, monospace"
                fontSize="12"
              >
                &gt; NANDITA-NAIR
              </text>
              <rect
                x="360"
                y="93"
                width="7"
                height="10"
                fill="#64D98B"
                className="animate-terminal-blink"
              />
              <text
                x="192"
                y="134"
                fill="#F1E8CF"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10.5"
              >
                $ boot workstation.env --ok
              </text>
              <text
                x="192"
                y="156"
                fill="#64D98B"
                fontFamily="JetBrains Mono, monospace"
                fontSize="10.5"
              >
                {arrivalStage === 0
                  ? '[===       ] initializing room...'
                  : '[======    ] dropping desk frame...'}
              </text>
              <text
                x="192"
                y="180"
                fill="#A2ABA9"
                fontFamily="JetBrains Mono, monospace"
                fontSize="9.5"
              >
                next: monitor -&gt; keyboard -&gt; lamp
              </text>
            </g>
          )}

          {/* Piece 1: Desk Surface & Legs */}
          {showDeskBase && (
            <g
              data-arrival-piece="desk"
              className={!prefersReducedMotion && isBooting ? 'animate-desk-piece-drop' : undefined}
            >
              <rect x="130" y="252" width="484" height="18" fill="var(--border-line)" />
              <rect x="130" y="252" width="484" height="4" fill="var(--bg-elevated)" />
              <rect x="150" y="270" width="18" height="90" fill="var(--bg-elevated)" />
              <rect x="578" y="270" width="18" height="90" fill="var(--bg-elevated)" />
            </g>
          )}

          {/* Piece 2: CRT Monitor & Terminal Screen */}
          {showMonitor && (
            <g
              data-arrival-piece="monitor"
              className={!prefersReducedMotion && isBooting ? 'animate-desk-piece-drop' : undefined}
            >
              <rect x="204" y="54" width="224" height="168" fill="#202832" />
              <rect x="210" y="60" width="212" height="152" fill="#0A0E12" />
              {/* Monitor stand */}
              <rect x="298" y="222" width="36" height="20" fill="#2A333E" />
              <rect x="276" y="242" width="80" height="10" fill="#3A4654" />

              {/* Terminal header inside pixel monitor */}
              <rect x="210" y="60" width="212" height="22" fill="#171C24" />
              <text
                x="222"
                y="75"
                fill="#64D98B"
                fontFamily="Silkscreen, monospace"
                fontSize="11"
              >
                &gt; NANDITA-NAIR
              </text>
              <rect x="400" y="67" width="8" height="8" fill="#64D98B" />

              {/* Live-scrolling commit lines inside CRT monitor */}
              <text
                x="220"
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
                    x="220"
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
                x="220"
                y="202"
                fill="#64D98B"
                fontFamily="JetBrains Mono, monospace"
                fontSize="9.5"
              >
                $ ./ready
              </text>
              <rect
                x="280"
                y="193"
                width="7"
                height="11"
                fill="#64D98B"
                className="animate-terminal-blink"
              />
            </g>
          )}

          {/* Piece 3: Mechanical Keyboard & Mouse positioned cleanly where seated hands meet keys */}
          {showKeyboard && (
            <g
              data-arrival-piece="keyboard"
              className={!prefersReducedMotion && isBooting ? 'animate-desk-piece-drop' : undefined}
            >
              <rect x="166" y="242" width="110" height="10" fill="#171C24" />
              <rect
                x="170"
                y="244"
                width="102"
                height="4"
                fill="#64D98B"
                fillOpacity={handsJustMet ? '0.95' : '0.6'}
              />
              <rect x="284" y="242" width="22" height="10" fill="#202832" />
            </g>
          )}

          {/* Piece 4: Desk Lamp + Trophy + Coffee Mug */}
          {showLampAndProps && (
            <g
              data-arrival-piece="lamp"
              className={!prefersReducedMotion && isBooting ? 'animate-desk-piece-drop' : undefined}
            >
              {/* Desk Lamp (right of monitor, warming desk) */}
              <rect x="444" y="238" width="28" height="14" fill="var(--bg-elevated)" />
              <rect x="454" y="182" width="8" height="56" fill="var(--border-line)" />
              <rect x="436" y="176" width="26" height="8" fill="var(--border-line)" />
              <rect x="422" y="172" width="24" height="16" fill="#F1E8CF" />
              <polygon points="422,188 446,188 458,252 406,252" fill="#F1E8CF" fillOpacity="0.1" />

              {/* Gold Pixel Hackathon Trophy on Desk (right of lamp) */}
              <rect x="494" y="238" width="28" height="14" fill="#202832" />
              <rect x="502" y="226" width="12" height="12" fill="#D9A441" />
              <rect x="492" y="200" width="32" height="26" fill="#F1C453" />
              <rect x="486" y="204" width="6" height="14" fill="#D9A441" />
              <rect x="524" y="204" width="6" height="14" fill="#D9A441" />
              <rect x="498" y="204" width="6" height="12" fill="#F1E8CF" />

              {/* Coffee Mug */}
              <rect x="550" y="230" width="20" height="22" fill="#F1E8CF" />
              <rect x="570" y="234" width="6" height="12" fill="#F1E8CF" />
              <rect x="554" y="220" width="4" height="6" fill="#929B9A" fillOpacity="0.55" />
              <rect x="562" y="216" width="4" height="8" fill="#929B9A" fillOpacity="0.45" />
            </g>
          )}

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

          {/* Desk Chair on Left of Workstation (arrives with Desk Base) */}
          {showDeskBase && (
            <g
              className={!prefersReducedMotion && isBooting ? 'animate-desk-piece-drop' : undefined}
              style={{
                opacity: isSeated ? 1 : 0.9,
              }}
            >
              <rect x="64" y="216" width="12" height="72" fill="#202832" />
              <rect x="76" y="278" width="54" height="10" fill="#2A333E" />
              <rect x="98" y="288" width="10" height="42" fill="#202832" />
              <rect x="74" y="330" width="56" height="6" fill="#2A333E" />
              <rect x="74" y="336" width="10" height="8" fill="#10151C" />
              <rect x="120" y="336" width="10" height="8" fill="#10151C" />
            </g>
          )}

          {/* Approved Pixel Nandita Avatar (walks in Stage 5, sits & hands meet keyboard Stage 6-7) */}
          <g
            data-hero-avatar
            data-arrival-stage={arrivalStage}
            style={{
              opacity: isWalkingIn || isSeated ? 1 : 0,
              transform: isSeated ? 'translateX(0px)' : `translateX(${walkingTransformX}px)`,
              transition:
                prefersReducedMotion || !isWalkingIn
                  ? 'none'
                  : 'transform 1120ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease',
            }}
          >
            {!isSeated ? (
              /* Standing / walking pose moving leftwards across floor toward chair (exact approved sprite colors/proportions) */
              <g className={isWalkingIn ? 'animate-sprite-bob' : undefined}>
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
                {/* Natural walking arm by side */}
                <rect x="476" y="226" width="14" height="36" fill="#369C68" />
                <rect x="476" y="262" width="12" height="10" fill="#E6B89C" />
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
                {/* Animated typing arms & hands meeting desk/keyboard */}
                <g className={!prefersReducedMotion ? 'animate-typing-hands' : undefined}>
                  <rect x="116" y="236" width="36" height="14" fill="#369C68" />
                  <rect x="150" y="238" width="14" height="12" fill="#E6B89C" />
                  {handsJustMet && (
                    <rect x="166" y="236" width="8" height="8" fill="#64D98B" />
                  )}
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
            data-hero-annotation
            className="flex items-center gap-2 text-heading"
            style={{
              opacity: annotationVisible ? 1 : 0,
              transition:
                prefersReducedMotion || !annotationVisible
                  ? 'none'
                  : 'opacity 320ms ease',
            }}
          >
            <svg
              viewBox="0 0 32 20"
              className="h-4 w-8 shrink-0 text-accent"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M29 15 C18 16, 10 11, 7 4"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <path
                d="M3 8 L7 3 L12 7"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="inline-flex -rotate-1 flex-col">
              <span className="font-handwriting text-[13px] font-medium text-heading">
                {profile.annotation}
              </span>
              <svg
                viewBox="0 0 180 6"
                className="h-1.5 w-full text-accent"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 4 Q45 1 90 3.5 T178 3"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          <p className="font-mono-code text-[11px] leading-relaxed text-muted sm:text-right">
            Monitor cycles real builds; trophy marks IBM National Hackathon Top 10.
          </p>
        </div>
      </div>
    </div>
  );
}
