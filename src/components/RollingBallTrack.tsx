import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePointer } from '../context/PointerContext';
import { useScreenMode } from '../hooks/useScreenMode';

interface RollingBallTrackProps {
  activeIndex: number;
}

const SPRITE_SIZE = 24;
const ROLL_DURATION_MS = 620;

const POSES = [
  'typing',
  'trophy',
  'blocks',
  'paper',
  'wires',
  'walking',
  'waving',
] as const;

type CompanionPose = (typeof POSES)[number];

function PixelCompanionSprite({ pose }: { pose: CompanionPose }) {
  return (
    <svg
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      className="h-6 w-6 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
      aria-hidden="true"
    >
      {/* Hair + green pixel pin */}
      <rect x="7" y="2" width="10" height="8" fill="#181D24" />
      <rect x="6" y="5" width="3" height="6" fill="#181D24" />
      <rect x="9" y="3" width="2" height="2" fill="var(--green-terminal)" />
      {/* Face */}
      <rect x="9" y="5" width="7" height="5" fill="#E6B89C" />
      <rect x="14" y="6" width="1.5" height="1.5" fill="#10151C" />
      {/* Hoodie */}
      <rect x="8" y="10" width="8" height="8" fill="var(--green-secondary)" />
      <rect x="13" y="10" width="2" height="8" fill="var(--green-terminal)" />
      {/* Legs */}
      <rect x="8" y="18" width="3" height="4" fill="#202832" />
      <rect x="13" y="18" width="3" height="4" fill="#202832" />
      <rect x="8" y="22" width="4" height="2" fill="var(--cream-contrast)" />
      <rect x="13" y="22" width="4" height="2" fill="var(--cream-contrast)" />

      {/* Section-specific handheld/prop pose */}
      {pose === 'typing' && (
        <>
          <rect x="16" y="13" width="6" height="4" fill="#202832" />
          <rect x="17" y="14" width="4" height="2" fill="var(--green-terminal)" />
        </>
      )}
      {pose === 'trophy' && (
        <>
          <rect x="17" y="9" width="5" height="4" fill="#F1C453" />
          <rect x="19" y="13" width="1.5" height="2" fill="#D9A441" />
          <rect x="18" y="15" width="3" height="1.5" fill="var(--cream-contrast)" />
        </>
      )}
      {pose === 'blocks' && (
        <>
          <rect x="17" y="12" width="3" height="3" fill="var(--green-terminal)" />
          <rect x="20" y="13" width="3" height="3" fill="var(--cream-contrast)" />
          <rect x="18" y="9" width="3" height="3" fill="var(--green-secondary)" />
        </>
      )}
      {pose === 'paper' && (
        <>
          <rect x="16" y="10" width="6" height="7" fill="var(--cream-contrast)" />
          <rect x="17" y="12" width="4" height="1" fill="var(--bg-charcoal)" />
          <rect x="17" y="14" width="3" height="1" fill="var(--green-secondary)" />
        </>
      )}
      {pose === 'wires' && (
        <>
          <rect x="16" y="13" width="4" height="1.5" fill="var(--green-terminal)" />
          <rect x="20" y="11" width="3" height="2" fill="var(--cream-contrast)" />
          <rect x="18" y="15" width="5" height="1.5" fill="var(--green-secondary)" />
        </>
      )}
      {pose === 'walking' && (
        <>
          {/* Backpack satchel + lifted stride */}
          <rect x="5" y="11" width="3" height="6" fill="var(--cream-contrast)" />
          <rect x="16" y="12" width="3" height="2" fill="#E6B89C" />
        </>
      )}
      {pose === 'waving' && (
        <>
          <rect x="16" y="6" width="3" height="5" fill="var(--green-secondary)" />
          <rect x="17" y="4" width="3" height="3" fill="#E6B89C" />
        </>
      )}
    </svg>
  );
}

export function RollingBallTrack({ activeIndex }: RollingBallTrackProps) {
  const isScreenMode = useScreenMode();
  const { prefersReducedMotion } = usePointer();

  const trackRef = useRef<HTMLDivElement>(null);
  const prevIdxRef = useRef(activeIndex);
  const [trackWidth, setTrackWidth] = useState(0);
  const [facingRight, setFacingRight] = useState(true);
  const [isMoving, setIsMoving] = useState(false);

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
  const maxTravel = Math.max(0, trackWidth - SPRITE_SIZE);
  const targetX = isRightEnd ? maxTravel : 0;
  const poseIdx = Math.max(0, Math.min(POSES.length - 1, activeIndex));
  const pose = POSES[poseIdx] ?? 'typing';

  useEffect(() => {
    if (prevIdxRef.current === activeIndex) return;
    const wasRight = prevIdxRef.current % 2 === 1;
    const nowRight = activeIndex % 2 === 1;
    prevIdxRef.current = activeIndex;

    if (prefersReducedMotion || wasRight === nowRight) return;

    setFacingRight(nowRight);
    setIsMoving(true);

    const settleTimer = window.setTimeout(() => {
      setIsMoving(false);
    }, ROLL_DURATION_MS);

    return () => {
      window.clearTimeout(settleTimer);
    };
  }, [activeIndex, prefersReducedMotion]);

  if (!isScreenMode) {
    return null;
  }

  const moveTransition = prefersReducedMotion
    ? 'none'
    : `transform ${ROLL_DURATION_MS}ms cubic-bezier(0.42, 0, 0.22, 1)`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 z-30 flex justify-center px-5 sm:px-8"
      style={{ bottom: 'calc(max(0.85rem, env(safe-area-inset-bottom)) - 2px)' }}
    >
      <div ref={trackRef} className="relative h-[24px] w-full max-w-6xl">
        {/* Subtle pixel trail dots lagging during travel */}
        {!prefersReducedMotion &&
          [0, 1, 2, 3].map((step) => {
            const lagMs = 70 * (step + 1);
            const trailScale = 1 - step * 0.16;
            const trailX = isRightEnd
              ? Math.max(0, targetX - (step + 1) * 14)
              : Math.min(maxTravel, targetX + SPRITE_SIZE + step * 14);
            return (
              <span
                key={step}
                className="absolute bottom-[3px] h-[5px] w-[5px] rounded-[1px] bg-accent"
                style={{
                  transform: `translate3d(${trailX}px, 0, 0) scale(${trailScale})`,
                  opacity: isMoving ? 0.55 - step * 0.12 : 0,
                  transition: `transform ${ROLL_DURATION_MS + lagMs}ms cubic-bezier(0.42, 0, 0.22, 1), opacity 220ms ease`,
                }}
              />
            );
          })}

        {/* Scroll-following pixel Nandita companion */}
        <div
          data-rolling-ball
          data-companion-pose={pose}
          data-end={isRightEnd ? 'right' : 'left'}
          className="absolute top-0"
          style={{
            width: `${SPRITE_SIZE}px`,
            height: `${SPRITE_SIZE}px`,
            transform: `translate3d(${targetX}px, 0, 0)`,
            transition: moveTransition,
          }}
        >
          <div
            className={isMoving && !prefersReducedMotion ? 'animate-sprite-bob' : undefined}
            style={{
              transform: `scaleX(${isRightEnd && !isMoving ? -1 : facingRight ? 1 : -1})`,
            }}
          >
            <PixelCompanionSprite pose={pose} />
          </div>
        </div>
      </div>
    </div>
  );
}
