import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePointer } from '../context/PointerContext';
import { useScreenMode } from '../hooks/useScreenMode';

interface RollingBallTrackProps {
  activeIndex: number;
  hidden?: boolean;
}

const SPRITE_SIZE = 44;
const DESK_WIDTH = 40;
const GROUP_WIDTH = 84;
const BASE_TRAVEL_MS = 780;
const MAX_TRAVEL_MS = 1200;
const BUBBLE_HOLD_MS = 2500;

const POSES = [
  'typing',
  'trophy',
  'blocks',
  'paper',
  'wires',
  'walking',
  'waving',
] as const;

const SECTION_CAPTIONS = [
  'Coffee ready. Ready to explore?',
  'Always testing at the edges.',
  'Shipping it.',
  'Checking every single citation.',
  'Tracing how the pieces connect.',
  'Still leveling up every semester.',
  'Drop a message anytime.',
] as const;

type CompanionPose = (typeof POSES)[number] | 'pushing';

function CompactPixelDesk({
  isPushing,
  prefersReducedMotion,
}: {
  isPushing: boolean;
  prefersReducedMotion: boolean;
}) {
  return (
    <svg
      data-companion-desk
      viewBox="0 0 22 22"
      shapeRendering="crispEdges"
      className={`h-10 w-10 shrink-0 drop-shadow-[0_2px_5px_rgba(0,0,0,0.45)] ${
        isPushing && !prefersReducedMotion ? 'animate-desk-wobble' : ''
      }`}
      aria-hidden="true"
    >
      {/* Compact CRT monitor using CSS theme variables */}
      <rect
        x="6"
        y="3"
        width="11"
        height="8"
        fill="var(--bg-elevated)"
        stroke="var(--border-line)"
        strokeWidth="0.6"
      />
      <rect x="7" y="4" width="9" height="6" fill="var(--bg-deep)" />
      <rect x="8" y="5.2" width="5" height="1" fill="var(--green-terminal)" />
      <rect x="8" y="7" width="6.5" height="1" fill="var(--green-secondary)" />
      <rect x="10.5" y="11" width="2" height="2" fill="var(--border-line)" />

      {/* Compact pixel desk lamp */}
      <rect x="1.5" y="11.5" width="2.5" height="1.5" fill="var(--border-line)" />
      <rect x="2" y="7" width="1" height="4.5" fill="var(--border-line)" />
      <rect x="2" y="6.5" width="3" height="1" fill="var(--border-line)" />
      <rect x="3.5" y="5.5" width="2.5" height="2" fill="var(--cream-contrast)" />

      {/* Keyboard + mug */}
      <rect
        x="5"
        y="11.8"
        width="6.5"
        height="1.2"
        fill="var(--green-terminal)"
        fillOpacity="0.85"
      />
      <rect x="18" y="11" width="2" height="2" fill="var(--cream-contrast)" />

      {/* Desk surface & legs */}
      <rect x="1" y="13" width="20" height="2.5" fill="var(--border-line)" />
      <rect x="1" y="13" width="20" height="1" fill="var(--bg-elevated)" />
      <rect x="3" y="15.5" width="2" height="6.5" fill="var(--bg-elevated)" />
      <rect x="17" y="15.5" width="2" height="6.5" fill="var(--bg-elevated)" />
    </svg>
  );
}

function PixelCompanionSprite({ pose }: { pose: CompanionPose }) {
  const isPushing = pose === 'pushing';

  return (
    <svg
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      className="h-11 w-11 shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
      aria-hidden="true"
    >
      <g transform={isPushing ? 'rotate(6 12 22)' : undefined}>
        {/* Approved Pixel Nandita Hair + green pixel pin */}
        <rect x="7" y="2" width="10" height="8" fill="#181D24" />
        <rect x="6" y="5" width="3" height="6" fill="#181D24" />
        <rect x="9" y="3" width="2" height="2" fill="var(--green-terminal)" />
        {/* Face */}
        <rect x="9" y="5" width="7" height="5" fill="#E6B89C" />
        <rect x="14" y="6" width="1.5" height="1.5" fill="#10151C" />
        {/* Hoodie */}
        <rect x="8" y="10" width="8" height="8" fill="var(--green-secondary)" />
        <rect x="13" y="10" width="2" height="8" fill="var(--green-terminal)" />
        {/* Legs & sneakers (striding stance when pushing) */}
        <rect x={isPushing ? 7 : 8} y="18" width="3" height="4" fill="#202832" />
        <rect x={isPushing ? 14 : 13} y="18" width="3" height="4" fill="#202832" />
        <rect x={isPushing ? 7 : 8} y="22" width="4" height="2" fill="var(--cream-contrast)" />
        <rect x={isPushing ? 14 : 13} y="22" width="4" height="2" fill="var(--cream-contrast)" />

        {/* Pushing pose frame (arms forward gripping desk) */}
        {isPushing && (
          <>
            <rect x="14" y="12" width="7" height="2.6" fill="var(--green-secondary)" />
            <rect x="20" y="11.5" width="3" height="2.6" fill="#E6B89C" />
          </>
        )}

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
      </g>
    </svg>
  );
}

export function RollingBallTrack({ activeIndex, hidden = false }: RollingBallTrackProps) {
  const isScreenMode = useScreenMode();
  const { prefersReducedMotion } = usePointer();

  const trackRef = useRef<HTMLDivElement>(null);
  const prevIdxRef = useRef(activeIndex);
  const [trackWidth, setTrackWidth] = useState(0);
  const [facingRight, setFacingRight] = useState(true);
  const [isMoving, setIsMoving] = useState(false);
  const [travelDurationMs, setTravelDurationMs] = useState(BASE_TRAVEL_MS);
  const [bubbleVisible, setBubbleVisible] = useState(() => !prefersReducedMotion);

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
  const maxTravel = Math.max(0, trackWidth - GROUP_WIDTH);
  const targetX = isRightEnd ? maxTravel : 0;
  const poseIdx = Math.max(0, Math.min(POSES.length - 1, activeIndex));
  const settledPose = POSES[poseIdx] ?? 'typing';
  const activePose: CompanionPose =
    isMoving && !prefersReducedMotion ? 'pushing' : settledPose;
  const caption = SECTION_CAPTIONS[poseIdx] ?? SECTION_CAPTIONS[0];

  // Auto-hide initial hero speech bubble after ~2.5s ONLY while still at initial index 0
  useEffect(() => {
    if (prefersReducedMotion || !isScreenMode) {
      setBubbleVisible(false);
      return;
    }
    const initialFade = window.setTimeout(() => {
      if (prevIdxRef.current === 0) {
        setBubbleVisible(false);
      }
    }, BUBBLE_HOLD_MS);
    return () => window.clearTimeout(initialFade);
  }, [isScreenMode, prefersReducedMotion]);

  useEffect(() => {
    if (prevIdxRef.current === activeIndex) return;
    const delta = Math.abs(activeIndex - prevIdxRef.current);
    const wasRight = prevIdxRef.current % 2 === 1;
    const nowRight = activeIndex % 2 === 1;
    prevIdxRef.current = activeIndex;

    if (prefersReducedMotion) {
      setIsMoving(false);
      setBubbleVisible(false);
      return;
    }

    setBubbleVisible(false);
    const scaledDuration =
      delta <= 1
        ? BASE_TRAVEL_MS
        : Math.min(MAX_TRAVEL_MS, BASE_TRAVEL_MS + (delta - 1) * 140);
    setTravelDurationMs(scaledDuration);

    const arrivalDelay = wasRight === nowRight ? 90 : scaledDuration;

    let settleTimer: number | undefined;
    if (wasRight !== nowRight) {
      setFacingRight(nowRight);
      setIsMoving(true);
      settleTimer = window.setTimeout(() => {
        setIsMoving(false);
      }, scaledDuration);
    }

    const showBubbleTimer = window.setTimeout(() => {
      setBubbleVisible(true);
    }, arrivalDelay);

    const hideBubbleTimer = window.setTimeout(() => {
      setBubbleVisible(false);
    }, arrivalDelay + BUBBLE_HOLD_MS);

    return () => {
      if (settleTimer !== undefined) window.clearTimeout(settleTimer);
      window.clearTimeout(showBubbleTimer);
      window.clearTimeout(hideBubbleTimer);
    };
  }, [activeIndex, prefersReducedMotion]);

  if (!isScreenMode) {
    return null;
  }

  const moveTransition = prefersReducedMotion
    ? 'none'
    : `transform ${travelDurationMs}ms cubic-bezier(0.42, 0, 0.22, 1)`;

  const showDeskFirst = isMoving ? !facingRight : isRightEnd;
  const spriteFacesRight = isMoving ? facingRight : !isRightEnd;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 z-30 flex justify-center px-5 transition-opacity duration-300 sm:px-8 ${
        hidden ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ bottom: 'calc(max(0.75rem, env(safe-area-inset-bottom)) - 2px)' }}
    >
      <div
        ref={trackRef}
        className="relative w-full max-w-6xl"
        style={{ height: `${SPRITE_SIZE}px` }}
      >
        {/* Subtle pixel trail dots lagging behind pushed desk during travel */}
        {!prefersReducedMotion &&
          [0, 1, 2, 3].map((step) => {
            const lagMs = 70 * (step + 1);
            const trailScale = 1 - step * 0.16;
            const trailX = isRightEnd
              ? Math.max(0, targetX - (step + 1) * 16)
              : Math.min(maxTravel + DESK_WIDTH, targetX + GROUP_WIDTH + step * 16);
            return (
              <span
                key={step}
                className="absolute bottom-[3px] h-[6px] w-[6px] rounded-[1px] bg-accent"
                style={{
                  transform: `translate3d(${trailX}px, 0, 0) scale(${trailScale})`,
                  opacity: isMoving ? 0.55 - step * 0.12 : 0,
                  transition: `transform ${travelDurationMs + lagMs}ms cubic-bezier(0.42, 0, 0.22, 1), opacity 220ms ease`,
                }}
              />
            );
          })}

        {/* Scroll-following Nandita sprite pushing compact pixel workstation desk */}
        <div
          data-rolling-ball
          data-companion-pose={activePose}
          data-companion-moving={isMoving ? 'true' : 'false'}
          data-companion-dir={spriteFacesRight ? 'right' : 'left'}
          data-end={isRightEnd ? 'right' : 'left'}
          className={`absolute top-0 flex items-end gap-0 ${
            showDeskFirst ? 'flex-row-reverse' : 'flex-row'
          }`}
          style={{
            width: `${GROUP_WIDTH}px`,
            height: `${SPRITE_SIZE}px`,
            transform: `translate3d(${targetX}px, 0, 0)`,
            transition: moveTransition,
          }}
        >
          <div
            className={isMoving && !prefersReducedMotion ? 'animate-sprite-bob' : undefined}
            style={{
              transform: `scaleX(${spriteFacesRight ? 1 : -1})`,
            }}
          >
            <PixelCompanionSprite pose={activePose} />
          </div>

          <CompactPixelDesk
            isPushing={isMoving}
            prefersReducedMotion={prefersReducedMotion}
          />

          {!prefersReducedMotion && (
            <div
              data-companion-bubble
              className={`font-mono-code absolute bottom-[8px] whitespace-nowrap rounded-[8px] border border-accent bg-canvas px-2.5 py-1 text-[11px] font-medium text-accent shadow-lg transition-opacity duration-200 ${
                isRightEnd ? 'right-[90px]' : 'left-[90px]'
              } ${bubbleVisible ? 'opacity-100' : 'opacity-0'}`}
            >
              {caption}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
