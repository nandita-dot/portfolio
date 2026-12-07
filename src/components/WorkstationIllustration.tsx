import { useEffect, useState } from 'react';
import { usePointer } from '../context/PointerContext';
import { profile } from '../data/profile';
import type { PortfolioTheme } from '../hooks/useTheme';
import { TERMINAL_COMMITS, WorkstationSceneSvg } from './WorkstationSceneSvg';

export function WorkstationIllustration({
  theme = 'night',
}: {
  theme?: PortfolioTheme;
}) {
  const { prefersReducedMotion } = usePointer();
  const [activeLineIdx, setActiveLineIdx] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setActiveLineIdx((prev) => (prev + 1) % TERMINAL_COMMITS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  return (
    <div
      data-workstation-dock-target
      className="overflow-hidden rounded-[14px] border border-line bg-deep shadow-2xl"
    >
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
        <WorkstationSceneSvg
          theme={theme}
          prefersReducedMotion={prefersReducedMotion}
          activeLineIdx={activeLineIdx}
          pieces={{
            showDeskBase: true,
            showMonitor: true,
            showKeyboard: true,
            showLampAndProps: true,
            avatarMode: 'seated',
          }}
        />

        {/* Handwritten-style callout pointing at pixel Nandita sprite + caption */}
        <div className="mt-2.5 flex flex-col gap-1.5 border-t border-line/80 pt-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div data-hero-annotation className="flex items-center gap-2 text-heading">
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
