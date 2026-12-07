import { usePointer } from '../context/PointerContext';

export interface PageTurnState {
  key: number;
  direction: 'forward' | 'backward';
  label: string;
}

interface PageTurnOverlayProps {
  turn: PageTurnState | null;
}

export function PageTurnOverlay({ turn }: PageTurnOverlayProps) {
  const { prefersReducedMotion } = usePointer();

  if (prefersReducedMotion || !turn) {
    return null;
  }

  const isForward = turn.direction === 'forward';

  return (
    <div
      key={turn.key}
      aria-hidden="true"
      data-page-turn-overlay
      data-direction={turn.direction}
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden select-none"
    >
      {/* Dimming fold shadow over incoming target section */}
      <div className="animate-page-flip-scrim absolute inset-0 bg-charcoal/80" />

      {/* 3D CSS perspective turning paper sheet */}
      <div
        data-page-turn-leaf
        className={`absolute inset-0 border-line bg-elevated shadow-2xl ${
          isForward
            ? 'animate-page-flip-forward border-r-[6px] border-r-accent'
            : 'animate-page-flip-backward border-l-[6px] border-l-accent'
        }`}
        style={{
          backgroundColor: 'var(--bg-elevated)',
          backgroundImage:
            'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          boxShadow: isForward
            ? 'inset 28px 0 48px rgba(0, 0, 0, 0.38), 24px 0 60px rgba(0, 0, 0, 0.55)'
            : 'inset -28px 0 48px rgba(0, 0, 0, 0.38), -24px 0 60px rgba(0, 0, 0, 0.55)',
        }}
      >
        {/* Spine crease highlight/shadow gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: isForward
              ? 'linear-gradient(90deg, rgba(0,0,0,0.42) 0%, transparent 16%, transparent 78%, rgba(0,0,0,0.22) 100%)'
              : 'linear-gradient(270deg, rgba(0,0,0,0.42) 0%, transparent 16%, transparent 78%, rgba(0,0,0,0.22) 100%)',
          }}
        />

        {/* Pixel-art perforated outer edge notches */}
        <div
          className={`absolute top-6 bottom-6 flex flex-col justify-between ${
            isForward ? 'right-3' : 'left-3'
          }`}
        >
          {Array.from({ length: 14 }).map((_, i) => (
            <span
              key={i}
              className={`block h-2 w-2 rounded-[1px] ${
                i % 3 === 0 ? 'bg-accent' : 'bg-line'
              }`}
            />
          ))}
        </div>

        {/* Pixel dog-ear fold notch at top corner */}
        <svg
          viewBox="0 0 36 36"
          shapeRendering="crispEdges"
          className={`absolute top-4 h-9 w-9 ${
            isForward ? 'right-8' : 'left-8 -scale-x-100'
          }`}
        >
          <rect x="0" y="0" width="12" height="36" fill="var(--bg-deep)" />
          <rect x="12" y="12" width="12" height="24" fill="var(--bg-elevated)" />
          <rect x="24" y="24" width="12" height="12" fill="var(--green-terminal)" />
          <rect x="0" y="32" width="36" height="4" fill="var(--cream-contrast)" />
        </svg>

        {/* Corner page stamp */}
        <div
          className={`font-pixel absolute bottom-8 text-xs text-accent ${
            isForward ? 'right-10' : 'left-10'
          }`}
        >
          &gt; FLIP // {turn.label}
        </div>
      </div>
    </div>
  );
}
