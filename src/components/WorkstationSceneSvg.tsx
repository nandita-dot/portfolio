import type { PortfolioTheme } from '../hooks/useTheme';
import { PixelSkyScene } from './PixelSkyScene';

export const TERMINAL_COMMITS = [
  'vaayana: local-first classroom SQLite sync',
  'feedback-intel: cosine drift 0.75 detector',
  'roadsafe: IBM Hackathon Top 10 UI',
  'movieverse: unique(show_id, seat_id) lock',
  'ledgerflow: SHA-256 ledger [target 2027-02]',
];

export interface WorkstationScenePieces {
  showDeskBase: boolean;
  showMonitor: boolean;
  showKeyboard: boolean;
  showLampAndProps: boolean;
  avatarMode: 'hidden' | 'walking' | 'seated';
  avatarWalkIn?: boolean;
  handsJustMet?: boolean;
  isAnimatingDrop?: boolean;
}

interface WorkstationSceneSvgProps {
  theme: PortfolioTheme;
  prefersReducedMotion: boolean;
  activeLineIdx: number;
  pieces: WorkstationScenePieces;
  arrivalStage?: number;
  walkDurationMs?: number;
  walkEasing?: string;
  className?: string;
}

export function WorkstationSceneSvg({
  theme,
  prefersReducedMotion,
  activeLineIdx,
  pieces,
  arrivalStage = 7,
  walkDurationMs = 1450,
  walkEasing = 'cubic-bezier(0.42, 0, 0.2, 1)',
  className = 'h-auto w-full',
}: WorkstationSceneSvgProps) {
  const skyLabel =
    theme === 'day'
      ? 'daytime blue sky and clouds'
      : theme === 'sunset'
        ? 'warm dusk sunset sky'
        : 'night sky moon, stars, and aurora';

  const lampOn = theme !== 'day';
  const crtPrimary =
    theme === 'sunset' ? '#FF9E7D' : theme === 'day' ? '#B9D3EA' : '#FFB454';
  const crtSecondary =
    theme === 'sunset' ? '#FFCB6B' : theme === 'day' ? '#E9A286' : '#6FE3C8';
  const hairClipFill = theme === 'day' ? '#5C96C9' : 'var(--accent-primary)';

  const {
    showDeskBase,
    showMonitor,
    showKeyboard,
    showLampAndProps,
    avatarMode,
    avatarWalkIn = false,
    handsJustMet = false,
    isAnimatingDrop = false,
  } = pieces;

  const isWalking = avatarMode === 'walking' && !prefersReducedMotion;
  const isSeated = avatarMode === 'seated' || prefersReducedMotion;
  const walkingTransformX = isWalking && avatarWalkIn ? -342 : 140;

  return (
    <svg
      data-workstation-svg
      viewBox="0 0 640 370"
      shapeRendering="crispEdges"
      className={className}
      role="img"
      aria-label={`Pixel-art developer workstation showing a window with ${skyLabel}, bookshelf, clock, potted plant, hackathon trophy, sleeping cat, seated developer sprite, and glowing terminal monitor`}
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
      <rect x="576" y="46" width="4" height="12" fill="#0E1220" />
      <rect x="576" y="54" width="10" height="4" fill="var(--accent-primary)" />

      {/* Bookshelf & Language Books (top right) */}
      <rect x="444" y="112" width="166" height="8" fill="var(--border-line)" />
      <rect x="454" y="68" width="14" height="44" fill="var(--accent-primary)" />
      <rect x="470" y="74" width="12" height="38" fill="#F1E8CF" />
      <rect x="484" y="64" width="14" height="48" fill="var(--accent-secondary)" />
      <rect x="500" y="72" width="12" height="40" fill="#D98A4E" />
      <rect x="514" y="68" width="14" height="44" fill="#6096BA" />
      <rect x="458" y="78" width="6" height="4" fill="#0E1220" />
      <rect x="488" y="74" width="6" height="4" fill="#0E1220" />

      {/* Potted Pixel Plant on Shelf (botanical sage greens retained intentionally) */}
      <rect x="552" y="88" width="24" height="24" fill="#C97B4B" />
      <rect x="548" y="84" width="32" height="6" fill="#A65E34" />
      <rect x="560" y="64" width="8" height="20" fill="#3D7A5A" />
      <rect x="550" y="68" width="12" height="8" fill="#5D9C76" />
      <rect x="566" y="62" width="12" height="8" fill="#5D9C76" />
      <rect x="556" y="54" width="12" height="8" fill="#5D9C76" />

      {/* Piece 1: Desk Surface & Legs */}
      {showDeskBase && (
        <g
          data-arrival-piece="desk"
          className={isAnimatingDrop && !prefersReducedMotion ? 'animate-desk-piece-drop' : undefined}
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
          className={isAnimatingDrop && !prefersReducedMotion ? 'animate-desk-piece-drop' : undefined}
        >
          <rect x="204" y="54" width="224" height="168" fill="#212844" />
          <rect x="210" y="60" width="212" height="152" fill="#0A0E19" />
          <rect x="298" y="222" width="36" height="20" fill="#2E3659" />
          <rect x="276" y="242" width="80" height="10" fill="#3A4668" />

          {/* Terminal header inside pixel monitor */}
          <rect x="210" y="60" width="212" height="22" fill="#171C30" />
          <text
            x="222"
            y="75"
            fill={crtPrimary}
            fontFamily="Silkscreen, monospace"
            fontSize="11"
          >
            &gt; NANDITA-NAIR
          </text>
          <rect x="400" y="67" width="8" height="8" fill={crtPrimary} />

          {/* Live-scrolling commit lines inside CRT monitor */}
          <text
            x="220"
            y="102"
            fill={crtSecondary}
            fontFamily="JetBrains Mono, monospace"
            fontSize="9.5"
          >
            $ git log --oneline -n 4
          </text>
          {TERMINAL_COMMITS.slice(0, 4).map((line, i) => {
            const isHighlighted = i === activeLineIdx % 4;
            const displayLine = line.length > 34 ? `${line.slice(0, 32)}..` : line;
            return (
              <text
                key={line}
                x="220"
                y={122 + i * 19}
                fill={isHighlighted ? '#ECEAF4' : crtPrimary}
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
            fill={crtPrimary}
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
            fill={crtPrimary}
            className="animate-terminal-blink"
          />
        </g>
      )}

      {/* Piece 3: Mechanical Keyboard & Mouse */}
      {showKeyboard && (
        <g
          data-arrival-piece="keyboard"
          className={isAnimatingDrop && !prefersReducedMotion ? 'animate-desk-piece-drop' : undefined}
        >
          <rect x="166" y="242" width="110" height="10" fill="#171C30" />
          <rect
            x="170"
            y="244"
            width="102"
            height="4"
            fill="var(--accent-primary)"
            fillOpacity={handsJustMet ? '0.95' : '0.68'}
          />
          <rect x="284" y="242" width="22" height="10" fill="#212844" />
        </g>
      )}

      {/* Piece 4: Desk Lamp (glows amber in night & sunset; off in day) + Trophy + Coffee Mug */}
      {showLampAndProps && (
        <g
          data-arrival-piece="lamp"
          className={isAnimatingDrop && !prefersReducedMotion ? 'animate-desk-piece-drop' : undefined}
        >
          <rect x="444" y="238" width="28" height="14" fill="var(--bg-elevated)" />
          <rect x="454" y="182" width="8" height="56" fill="var(--border-line)" />
          <rect x="436" y="176" width="26" height="8" fill="var(--border-line)" />
          <rect
            x="422"
            y="172"
            width="24"
            height="16"
            fill={lampOn ? '#FFB454' : '#B5ACA0'}
          />
          {lampOn && (
            <polygon
              points="422,188 446,188 458,252 406,252"
              fill="#FFB454"
              fillOpacity={theme === 'night' ? '0.15' : '0.13'}
            />
          )}

          {/* Gold Hackathon Trophy */}
          <rect x="494" y="238" width="28" height="14" fill="#212844" />
          <rect x="502" y="226" width="12" height="12" fill="#D9A441" />
          <rect x="492" y="200" width="32" height="26" fill="#F1C453" />
          <rect x="486" y="204" width="6" height="14" fill="#D9A441" />
          <rect x="524" y="204" width="6" height="14" fill="#D9A441" />
          <rect x="498" y="204" width="6" height="12" fill="#F1E8CF" />

          {/* Coffee Mug */}
          <rect x="550" y="230" width="20" height="22" fill="#F1E8CF" />
          <rect x="570" y="234" width="6" height="12" fill="#F1E8CF" />
          <rect x="554" y="220" width="4" height="6" fill="var(--text-muted)" fillOpacity="0.55" />
          <rect x="562" y="216" width="4" height="8" fill="var(--text-muted)" fillOpacity="0.45" />
        </g>
      )}

      {/* Sleeping Pixel Cat on Floor Mat */}
      <rect
        x="500"
        y="328"
        width="104"
        height="26"
        fill="var(--bg-surface)"
        stroke="var(--border-line)"
        strokeWidth="2"
      />
      <rect x="526" y="314" width="48" height="22" fill="#212844" />
      <rect x="520" y="302" width="22" height="20" fill="#2E3659" />
      <rect x="520" y="296" width="6" height="6" fill="#2E3659" />
      <rect x="536" y="296" width="6" height="6" fill="#2E3659" />
      <rect x="574" y="324" width="16" height="8" fill="#212844" />
      <text
        x="556"
        y="296"
        fill="var(--accent-primary)"
        fontFamily="Silkscreen, monospace"
        fontSize="11"
      >
        z z
      </text>

      {/* Desk Chair */}
      {showDeskBase && (
        <g
          className={isAnimatingDrop && !prefersReducedMotion ? 'animate-desk-piece-drop' : undefined}
          style={{ opacity: isSeated ? 1 : 0.9 }}
        >
          <rect x="64" y="216" width="12" height="72" fill="#212844" />
          <rect x="76" y="278" width="54" height="10" fill="#2E3659" />
          <rect x="98" y="288" width="10" height="42" fill="#212844" />
          <rect x="74" y="330" width="56" height="6" fill="#2E3659" />
          <rect x="74" y="336" width="10" height="8" fill="#0E1220" />
          <rect x="120" y="336" width="10" height="8" fill="#0E1220" />
        </g>
      )}

      {/* Pixel Nandita Avatar (approved skin/hair/trousers/sneakers; slate-teal hoodie; theme-matched hair clip) */}
      <g
        data-hero-avatar
        data-arrival-stage={arrivalStage}
        style={{
          opacity: isWalking || isSeated ? 1 : 0,
          transform: isSeated ? 'translateX(0px)' : `translateX(${walkingTransformX}px)`,
          transition:
            prefersReducedMotion || !isWalking
              ? 'none'
              : `transform ${walkDurationMs}ms ${walkEasing}, opacity 280ms ease-in-out`,
        }}
      >
        {!isSeated ? (
          <g className={isWalking ? 'animate-sprite-bob' : undefined}>
            <rect x="462" y="176" width="44" height="40" fill="#181D24" />
            <rect x="496" y="196" width="14" height="28" fill="#181D24" />
            <rect x="484" y="182" width="8" height="6" fill={hairClipFill} />
            <rect x="456" y="186" width="32" height="28" fill="#E6B89C" />
            <rect x="462" y="196" width="5" height="5" fill="#10151C" />
            <rect x="462" y="216" width="42" height="62" fill="#2E5E6E" />
            <rect x="462" y="216" width="8" height="62" fill="#4C8C9E" />
            <rect x="476" y="226" width="14" height="36" fill="#2E5E6E" />
            <rect x="476" y="262" width="12" height="10" fill="#E6B89C" />
            <rect x="464" y="278" width="16" height="46" fill="#202832" />
            <rect x="486" y="278" width="16" height="46" fill="#202832" />
            <rect x="456" y="324" width="24" height="10" fill="#F1E8CF" />
            <rect x="482" y="324" width="24" height="10" fill="#F1E8CF" />
          </g>
        ) : (
          <g>
            <rect x="78" y="176" width="44" height="40" fill="#181D24" />
            <rect x="74" y="196" width="14" height="30" fill="#181D24" />
            <rect x="86" y="182" width="8" height="6" fill={hairClipFill} />
            <rect x="94" y="186" width="32" height="28" fill="#E6B89C" />
            <rect x="116" y="196" width="5" height="5" fill="#10151C" />
            <rect x="80" y="216" width="44" height="58" fill="#2E5E6E" />
            <rect x="112" y="216" width="8" height="58" fill="#4C8C9E" />
            <g className={!prefersReducedMotion ? 'animate-typing-hands' : undefined}>
              <rect x="116" y="236" width="36" height="14" fill="#2E5E6E" />
              <rect x="150" y="238" width="14" height="12" fill="#E6B89C" />
              {handsJustMet && (
                <rect x="166" y="236" width="8" height="8" fill="var(--accent-primary)" />
              )}
            </g>
            <rect x="86" y="274" width="46" height="16" fill="#202832" />
            <rect x="120" y="286" width="16" height="40" fill="#202832" />
            <rect x="120" y="324" width="24" height="10" fill="#F1E8CF" />
          </g>
        )}
      </g>
    </svg>
  );
}
