import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePointer } from '../context/PointerContext';
import { useScreenMode } from '../hooks/useScreenMode';

interface RollingBallTrackProps {
  activeIndex: number;
}

const BALL_SIZE = 14;
const ROLL_DURATION_MS = 620;

export function RollingBallTrack({ activeIndex }: RollingBallTrackProps) {
  const isScreenMode = useScreenMode();
  const { prefersReducedMotion } = usePointer();

  const trackRef = useRef<HTMLDivElement>(null);
  const prevIdxRef = useRef(activeIndex);
  const [trackWidth, setTrackWidth] = useState(0);
  const [cumulativeTurns, setCumulativeTurns] = useState(0);
  const [isMoving, setIsMoving] = useState(false);
  const [isSquashing, setIsSquashing] = useState(false);

  // Measure horizontal track length on mount/resize without layout work during motion
  useLayoutEffect(() => {
    if (!isScreenMode || !trackRef.current) return;
    const el = trackRef.current;

    const measure = () => {
      setTrackWidth(el.clientWidth);
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isScreenMode]);

  const isRightEnd = activeIndex % 2 === 1;
  const maxTravel = Math.max(0, trackWidth - BALL_SIZE);
  const targetX = isRightEnd ? maxTravel : 0;

  useEffect(() => {
    if (prevIdxRef.current === activeIndex) return;
    const wasRight = prevIdxRef.current % 2 === 1;
    const nowRight = activeIndex % 2 === 1;
    prevIdxRef.current = activeIndex;

    if (prefersReducedMotion || wasRight === nowRight) return;

    const circumference = Math.PI * BALL_SIZE;
    const rotations = Math.max(2, Math.round(maxTravel / circumference));
    setCumulativeTurns((prev) => prev + (nowRight ? rotations : -rotations));
    setIsMoving(true);
    setIsSquashing(false);

    const settleTimer = window.setTimeout(() => {
      setIsMoving(false);
      setIsSquashing(true);
    }, ROLL_DURATION_MS);

    const unsquashTimer = window.setTimeout(() => {
      setIsSquashing(false);
    }, ROLL_DURATION_MS + 140);

    return () => {
      window.clearTimeout(settleTimer);
      window.clearTimeout(unsquashTimer);
    };
  }, [activeIndex, maxTravel, prefersReducedMotion]);

  if (!isScreenMode) {
    return null;
  }

  const rotationDeg = prefersReducedMotion ? 0 : cumulativeTurns * 360;
  const rollTransition = prefersReducedMotion
    ? 'none'
    : `transform ${ROLL_DURATION_MS}ms cubic-bezier(0.42, 0, 0.22, 1)`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 z-30 flex justify-center px-5 sm:px-8"
      style={{ bottom: 'calc(max(0.85rem, env(safe-area-inset-bottom)) - 5px)' }}
    >
      <div ref={trackRef} className="relative h-[14px] w-full max-w-6xl">
        {/* Subtle pixel trail squares lagging behind the rolling ball */}
        {!prefersReducedMotion &&
          [0, 1, 2, 3].map((step) => {
            const lagMs = 70 * (step + 1);
            const trailScale = 1 - step * 0.16;
            const trailX = isRightEnd
              ? Math.max(0, targetX - (step + 1) * 14)
              : Math.min(maxTravel, targetX + BALL_SIZE + step * 14);
            return (
              <span
                key={step}
                className="absolute top-[4px] h-[5px] w-[5px] rounded-[1px] bg-[#64D98B]"
                style={{
                  transform: `translate3d(${trailX}px, 0, 0) scale(${trailScale})`,
                  opacity: isMoving ? 0.55 - step * 0.12 : 0,
                  transition: `transform ${ROLL_DURATION_MS + lagMs}ms cubic-bezier(0.42, 0, 0.22, 1), opacity 220ms ease`,
                }}
              />
            );
          })}

        {/* Main pixel-style rolling ball centered on the bottom divider line */}
        <div
          data-rolling-ball
          data-end={isRightEnd ? 'right' : 'left'}
          className="absolute top-0"
          style={{
            width: `${BALL_SIZE}px`,
            height: `${BALL_SIZE}px`,
            transform: `translate3d(${targetX}px, 0, 0)`,
            transition: rollTransition,
          }}
        >
          <div
            className="flex h-full w-full items-center justify-center rounded-[4px] border border-[#F1E8CF]/75 bg-[#64D98B] shadow-[0_0_8px_rgba(100,217,139,0.55)]"
            style={{
              transform: `rotate(${rotationDeg}deg) scale(${
                isSquashing ? '1.22, 0.78' : '1, 1'
              })`,
              transition: prefersReducedMotion
                ? 'none'
                : `transform ${isSquashing ? '120ms ease-out' : `${ROLL_DURATION_MS}ms cubic-bezier(0.42, 0, 0.22, 1)`}`,
            }}
          >
            <span className="h-[4px] w-[4px] -translate-x-[2px] -translate-y-[2px] rounded-[1px] bg-[#F1E8CF]" />
          </div>
        </div>
      </div>
    </div>
  );
}
