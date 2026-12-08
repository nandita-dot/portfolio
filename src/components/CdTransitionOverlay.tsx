import { useEffect, useState } from 'react';
import { usePointer } from '../context/PointerContext';
import type { PortfolioSectionId } from '../hooks/useActiveSection';

export interface CdCutState {
  key: number;
  targetId: PortfolioSectionId;
}

interface CdTransitionOverlayProps {
  cut: CdCutState | null;
}

/**
 * Brief ~500ms terminal `cd` scanline cut for multi-section jumps (distance > 1).
 * Uses transform/opacity only, respects reduced-motion, and is strictly aria-hidden & non-blocking.
 */
export function CdTransitionOverlay({ cut }: CdTransitionOverlayProps) {
  const { prefersReducedMotion } = usePointer();
  const [typedLen, setTypedLen] = useState(0);

  const commandText = cut ? `cd ./${cut.targetId}` : '';

  useEffect(() => {
    if (!cut || prefersReducedMotion) return;
    setTypedLen(4);
    const stepMs = Math.max(10, Math.floor(150 / Math.max(1, commandText.length - 4)));
    const id = window.setInterval(() => {
      setTypedLen((prev) => {
        if (prev >= commandText.length) {
          window.clearInterval(id);
          return prev;
        }
        return prev + 1;
      });
    }, stepMs);
    return () => window.clearInterval(id);
  }, [commandText, cut, prefersReducedMotion]);

  if (prefersReducedMotion || !cut) {
    return null;
  }

  return (
    <div
      key={cut.key}
      aria-hidden="true"
      data-cd-cut
      data-target={cut.targetId}
      className="pointer-events-none fixed inset-0 z-[75] overflow-hidden select-none"
    >
      {/* Theme-aware veil peaking around midpoint (240ms) while desk/avatar snap cleanly behind */}
      <div className="animate-cd-veil absolute inset-0 bg-canvas" />

      {/* Accent horizontal scanline beam sweeping top -> bottom via GPU transform */}
      <div
        data-cd-scanline
        className="animate-cd-scanline absolute inset-x-0 top-0 h-10 border-b-[3px] border-accent bg-gradient-to-b from-transparent to-accent/25"
        style={{
          boxShadow: '0 6px 28px color-mix(in srgb, var(--accent-primary) 55%, transparent)',
        }}
      />

      {/* Bottom terminal command readout */}
      <div className="absolute bottom-6 left-5 sm:left-8">
        <div
          data-cd-command
          className="font-mono-code inline-flex items-center gap-2 rounded-[8px] border border-accent bg-surface px-3.5 py-2 text-xs font-semibold text-accent shadow-xl sm:text-sm"
        >
          <span className="text-heading">&gt;</span>
          <span>{commandText.slice(0, typedLen)}</span>
          <span className="inline-block h-[1em] w-[0.55em] bg-accent" />
        </div>
      </div>
    </div>
  );
}
