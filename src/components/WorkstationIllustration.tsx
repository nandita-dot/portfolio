import { useEffect, useState } from 'react';
import { usePointer } from '../context/PointerContext';
import type { PortfolioTheme } from '../hooks/useTheme';
import { PixelSkyScene } from './PixelSkyScene';

const TERMINAL_COMMITS = [
  'vaayana: local-first classroom SQLite sync',
  'feedback-intel: cosine drift 0.75 detector',
  'roadsafe: IBM Hackathon Top 10 UI',
  'movieverse: unique(show_id, seat_id) lock',
  'ledgerflow: SHA-256 ledger [target 2027-02]',
];

export function WorkstationIllustration({ theme = 'night' }: { theme?: PortfolioTheme }) {
  const { prefersReducedMotion } = usePointer();
  const [activeLineIdx, setActiveLineIdx] = useState(0);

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

  return (
    <div className="overflow-hidden rounded-[14px] border border-line bg-deep shadow-2xl">
      {/* Retro Window Chrome */}
      <div className="flex items-center justify-between gap-2 border-b border-line bg-surface px-3 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-accent" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-accent-dim" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-heading" />
          <span className="font-pixel ml-1 truncate text-[9px] text-ink sm:ml-2 sm:text-[10px]">
            WORKSTATION // NANDITA-NAIR
          </span>
        </div>
        <span className="font-mono-code shrink-0 whitespace-nowrap text-[10px] text-accent sm:text-[11px]">
          status: building
        </span>
      </div>

      {/* Custom Pixel-Art Developer Workstation Scene */}
      <div className="relative bg-charcoal p-3 sm:p-4">
        <svg
          viewBox="0 0 640 370"
          shapeRendering="crispEdges"
          className="h-auto w-full"
          role="img"
          aria-label={`Pixel-art developer workstation showing a window with ${skyLabel}, bookshelf, clock, potted plant, hackathon trophy, sleeping cat, and glowing green terminal monitor`}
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
        </svg>

        {/* Caption echoing her GitHub profile note (truthfully grounded) */}
        <p className="font-mono-code mt-2.5 border-t border-line/80 pt-2.5 text-[11px] leading-relaxed text-muted">
          The monitor cycles real builds, the shelf holds books for the languages I write, and the trophy marks Top 10 at IBM National Hackathon 2026.
        </p>
      </div>
    </div>
  );
}
