import { useEffect, useState } from 'react';
import { usePointer } from '../context/PointerContext';

interface PageTurnOverlayProps {
  triggerKey: number;
  direction?: 'forward' | 'backward';
}

const TURN_DURATION_MS = 580;

export function PageTurnOverlay({
  triggerKey,
  direction = 'forward',
}: PageTurnOverlayProps) {
  const { prefersReducedMotion } = usePointer();
  const [activeKey, setActiveKey] = useState(0);

  useEffect(() => {
    if (triggerKey <= 0 || prefersReducedMotion) {
      setActiveKey(0);
      return;
    }

    setActiveKey(triggerKey);
    const timer = window.setTimeout(() => {
      setActiveKey(0);
    }, TURN_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [triggerKey, prefersReducedMotion]);

  if (prefersReducedMotion || activeKey === 0) {
    return null;
  }

  return (
    <div
      key={activeKey}
      aria-hidden="true"
      data-page-turn-overlay
      data-direction={direction}
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden select-none"
    >
      {/* Dithered pixel curtain wipe */}
      <div
        className={`animate-page-turn absolute inset-0 ${
          direction === 'backward' ? 'animate-page-turn-reverse' : ''
        }`}
        style={{
          background:
            'repeating-linear-gradient(0deg, var(--bg-deep) 0px, var(--bg-deep) 4px, transparent 4px, transparent 8px), linear-gradient(90deg, transparent 0%, var(--bg-charcoal) 42%, var(--green-terminal) 50%, var(--bg-charcoal) 58%, transparent 100%)',
        }}
      />
    </div>
  );
}
