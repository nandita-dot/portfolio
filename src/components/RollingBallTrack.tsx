import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePointer } from '../context/PointerContext';
import { useScreenMode } from '../hooks/useScreenMode';
import { useScrollProgress } from '../hooks/useScrollProgress';
import type { PortfolioTheme } from '../hooks/useTheme';

interface RollingBallTrackProps {
  activeIndex: number;
  theme?: PortfolioTheme;
  hidden?: boolean;
}

const SPRITE_SIZE = 44;
const DESK_WIDTH = 40;
const GROUP_WIDTH = 84;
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
  theme,
}: {
  isPushing: boolean;
  prefersReducedMotion: boolean;
  theme: PortfolioTheme;
}) {
  const lampOn = theme !== 'day';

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
      <rect x="8" y="5.2" width="5" height="1" fill="var(--accent-primary)" />
      <rect x="8" y="7" width="6.5" height="1" fill="var(--accent-secondary)" />
      <rect x="10.5" y="11" width="2" height="2" fill="var(--border-line)" />

      {/* Compact pixel desk lamp (amber glow in night & sunset; off in day) */}
      <rect x="1.5" y="11.5" width="2.5" height="1.5" fill="var(--border-line)" />
      <rect x="2" y="7" width="1" height="4.5" fill="var(--border-line)" />
      <rect x="2" y="6.5" width="3" height="1" fill="var(--border-line)" />
      <rect
        x="3.5"
        y="5.5"
        width="2.5"
        height="2"
        fill={lampOn ? '#FFB454' : 'var(--border-line)'}
      />

      {/* Keyboard + mug */}
      <rect
        x="5"
        y="11.8"
        width="6.5"
        height="1.2"
        fill="var(--accent-primary)"
        fillOpacity="0.85"
      />
      <rect x="18" y="11" width="2" height="2" fill="#F1E8CF" />

      {/* Desk surface & legs */}
      <rect x="1" y="13" width="20" height="2.5" fill="var(--border-line)" />
      <rect x="1" y="13" width="20" height="1" fill="var(--bg-elevated)" />
      <rect x="3" y="15.5" width="2" height="6.5" fill="var(--bg-elevated)" />
      <rect x="17" y="15.5" width="2" height="6.5" fill="var(--bg-elevated)" />
    </svg>
  );
}

function PixelCompanionSprite({
  pose,
  theme,
}: {
  pose: CompanionPose;
  theme: PortfolioTheme;
}) {
  const isPushing = pose === 'pushing';
  const hairClipFill = theme === 'day' ? '#5C96C9' : 'var(--accent-primary)';

  return (
    <svg
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      className="h-11 w-11 shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
      aria-hidden="true"
    >
      <g transform={isPushing ? 'rotate(6 12 22)' : undefined}>
        {/* Hair + theme-matched pixel hair clip */}
        <rect x="7" y="2" width="10" height="8" fill="#181D24" />
        <rect x="6" y="5" width="3" height="6" fill="#181D24" />
        <rect x="9" y="3" width="2" height="2" fill={hairClipFill} />
        {/* Face */}
        <rect x="9" y="5" width="7" height="5" fill="#E6B89C" />
        <rect x="14" y="6" width="1.5" height="1.5" fill="#10151C" />
        {/* Harmonious slate-teal hoodie */}
        <rect x="8" y="10" width="8" height="8" fill="#2E5E6E" />
        <rect x="13" y="10" width="2" height="8" fill="#4C8C9E" />
        {/* Legs & sneakers */}
        <rect x={isPushing ? 7 : 8} y="18" width="3" height="4" fill="#202832" />
        <rect x={isPushing ? 14 : 13} y="18" width="3" height="4" fill="#202832" />
        <rect x={isPushing ? 7 : 8} y="22" width="4" height="2" fill="#F1E8CF" />
        <rect x={isPushing ? 14 : 13} y="22" width="4" height="2" fill="#F1E8CF" />

        {/* Pushing pose frame */}
        {isPushing && (
          <>
            <rect x="14" y="12" width="7" height="2.6" fill="#2E5E6E" />
            <rect x="20" y="11.5" width="3" height="2.6" fill="#E6B89C" />
          </>
        )}

        {/* Section-specific handheld/prop pose */}
        {pose === 'typing' && (
          <>
            <rect x="16" y="13" width="6" height="4" fill="#212844" />
            <rect x="17" y="14" width="4" height="2" fill="var(--accent-primary)" />
          </>
        )}
        {pose === 'trophy' && (
          <>
            <rect x="17" y="9" width="5" height="4" fill="#F1C453" />
            <rect x="19" y="13" width="1.5" height="2" fill="#D9A441" />
            <rect x="18" y="15" width="3" height="1.5" fill="#F1E8CF" />
          </>
        )}
        {pose === 'blocks' && (
          <>
            <rect x="17" y="12" width="3" height="3" fill="var(--accent-primary)" />
            <rect x="20" y="13" width="3" height="3" fill="#F1E8CF" />
            <rect x="18" y="9" width="3" height="3" fill="var(--accent-secondary)" />
          </>
        )}
        {pose === 'paper' && (
          <>
            <rect x="16" y="10" width="6" height="7" fill="#F1E8CF" />
            <rect x="17" y="12" width="4" height="1" fill="#0E1220" />
            <rect x="17" y="14" width="3" height="1" fill="var(--accent-primary)" />
          </>
        )}
        {pose === 'wires' && (
          <>
            <rect x="16" y="13" width="4" height="1.5" fill="var(--accent-primary)" />
            <rect x="20" y="11" width="3" height="2" fill="#F1E8CF" />
            <rect x="18" y="15" width="5" height="1.5" fill="var(--accent-secondary)" />
          </>
        )}
        {pose === 'walking' && (
          <>
            <rect x="5" y="11" width="3" height="6" fill="#F1E8CF" />
            <rect x="16" y="12" width="3" height="2" fill="#E6B89C" />
          </>
        )}
        {pose === 'waving' && (
          <>
            <rect x="16" y="6" width="3" height="5" fill="#2E5E6E" />
            <rect x="17" y="4" width="3" height="3" fill="#E6B89C" />
          </>
        )}
      </g>
    </svg>
  );
}

export function RollingBallTrack({
  activeIndex,
  theme = 'night',
  hidden = false,
}: RollingBallTrackProps) {
  const isScreenMode = useScreenMode();
  const { prefersReducedMotion } = usePointer();

  const trackRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const trailDotRefs = useRef<Array<HTMLSpanElement | null>>([]);

  const trackWidthRef = useRef(0);
  const lastProgressRef = useRef(activeIndex);
  const prevXRef = useRef(0);
  const isMovingRef = useRef(false);
  const facingRightRef = useRef(activeIndex % 2 === 0);
  const settledIdxRef = useRef(activeIndex);
  const lastBubbleIdxRef = useRef(0);
  const bubbleTimerRef = useRef<number | undefined>(undefined);

  const [settledIdx, setSettledIdx] = useState(activeIndex);
  const [facingRight, setFacingRight] = useState(() => activeIndex % 2 === 0);
  const [isMoving, setIsMoving] = useState(false);
  const [bubbleVisible, setBubbleVisible] = useState(false);

  const applyTrackDom = useCallback(
    (progress: number, isSettled: boolean, snappedIndex: number, moveFacingRight: boolean) => {
      const maxTravel = Math.max(0, trackWidthRef.current - GROUP_WIDTH);
      const maxSeg = Math.max(0, POSES.length - 2);
      const segIdx = Math.min(maxSeg, Math.max(0, Math.floor(progress)));
      const t = Math.min(1, Math.max(0, progress - segIdx));
      const x0 = segIdx % 2 === 1 ? maxTravel : 0;
      const x1 = (segIdx + 1) % 2 === 1 ? maxTravel : 0;
      const x = isSettled ? (snappedIndex % 2 === 1 ? maxTravel : 0) : x0 + (x1 - x0) * t;

      if (ballRef.current) {
        ballRef.current.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
      }

      for (let step = 0; step < 4; step++) {
        const dot = trailDotRefs.current[step];
        if (!dot) continue;
        const scale = 1 - step * 0.16;
        const trailX = moveFacingRight
          ? Math.max(0, x - (step + 1) * 14)
          : Math.min(maxTravel + DESK_WIDTH, x + GROUP_WIDTH + (step + 1) * 14);
        dot.style.transform = `translate3d(${trailX.toFixed(1)}px, 0, 0) scale(${scale})`;
        dot.style.opacity = !isSettled ? (0.55 - step * 0.12).toFixed(2) : '0';
      }

      return x;
    },
    [],
  );

  // Measure horizontal track length on mount/resize without layout thrash during scroll
  useLayoutEffect(() => {
    if (!isScreenMode || !trackRef.current) return;
    const el = trackRef.current;

    const measure = () => {
      trackWidthRef.current = el.clientWidth;
      const idx = prefersReducedMotion ? activeIndex : settledIdxRef.current;
      const snapped = Math.abs(lastProgressRef.current - Math.round(lastProgressRef.current)) <= 0.03;
      applyTrackDom(
        prefersReducedMotion ? activeIndex : lastProgressRef.current,
        prefersReducedMotion || snapped,
        idx,
        facingRightRef.current,
      );
    };
    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [activeIndex, applyTrackDom, isScreenMode, prefersReducedMotion]);

  const scheduleBubbleHide = useCallback(() => {
    if (bubbleTimerRef.current !== undefined) {
      window.clearTimeout(bubbleTimerRef.current);
    }
    bubbleTimerRef.current = window.setTimeout(() => {
      setBubbleVisible(false);
    }, BUBBLE_HOLD_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current !== undefined) {
        window.clearTimeout(bubbleTimerRef.current);
      }
    };
  }, []);

  // Show Hero initial bubble cleanly once intro finishes docking
  useEffect(() => {
    if (prefersReducedMotion || !isScreenMode || hidden) {
      setBubbleVisible(false);
      return;
    }
    lastBubbleIdxRef.current = settledIdxRef.current;
    setBubbleVisible(true);
    scheduleBubbleHide();
  }, [hidden, isScreenMode, prefersReducedMotion, scheduleBubbleHide]);

  // Pure scroll-driven choreography between snap points (zero wheel hijacking, zero timers for motion)
  useScrollProgress(isScreenMode && !prefersReducedMotion, ({ progress, snappedIndex, isSettled, direction }) => {
    lastProgressRef.current = progress;
    const maxTravel = Math.max(0, trackWidthRef.current - GROUP_WIDTH);
    const maxSeg = Math.max(0, POSES.length - 2);
    const segIdx = Math.min(maxSeg, Math.max(0, Math.floor(progress)));
    const t = Math.min(1, Math.max(0, progress - segIdx));
    const x0 = segIdx % 2 === 1 ? maxTravel : 0;
    const x1 = (segIdx + 1) % 2 === 1 ? maxTravel : 0;
    const nextX = isSettled ? (snappedIndex % 2 === 1 ? maxTravel : 0) : x0 + (x1 - x0) * t;

    let nextFacingRight: boolean;
    if (!isSettled) {
      const dx = nextX - prevXRef.current;
      if (Math.abs(dx) > 0.25) {
        nextFacingRight = dx > 0;
      } else {
        nextFacingRight = (x1 - x0) * direction >= 0;
      }
    } else {
      // Settled at left end faces inward right; settled at right end faces inward left
      nextFacingRight = snappedIndex % 2 === 0;
    }

    applyTrackDom(progress, isSettled, snappedIndex, nextFacingRight);
    prevXRef.current = nextX;

    const movingNow = !isSettled;
    if (movingNow !== isMovingRef.current) {
      isMovingRef.current = movingNow;
      setIsMoving(movingNow);
      if (movingNow) {
        setBubbleVisible(false);
      }
    }

    if (nextFacingRight !== facingRightRef.current) {
      facingRightRef.current = nextFacingRight;
      setFacingRight(nextFacingRight);
    }

    if (!movingNow && snappedIndex !== settledIdxRef.current) {
      settledIdxRef.current = snappedIndex;
      setSettledIdx(snappedIndex);
      if (bubbleRef.current && snappedIndex % 2 === 1) {
        // Ensure bubble never flashes off-screen right on instant snap before React state commits
        bubbleRef.current.style.opacity = '0';
      }
      if (!hidden && snappedIndex !== lastBubbleIdxRef.current) {
        lastBubbleIdxRef.current = snappedIndex;
        setBubbleVisible(true);
        scheduleBubbleHide();
      }
    } else if (bubbleRef.current) {
      bubbleRef.current.style.opacity = '';
    }
  });

  if (!isScreenMode) {
    return null;
  }

  const effectiveIdx = prefersReducedMotion ? activeIndex : settledIdx;
  const poseIdx = Math.max(0, Math.min(POSES.length - 1, effectiveIdx));
  const settledPose = POSES[poseIdx] ?? 'typing';
  const activePose: CompanionPose =
    isMoving && !prefersReducedMotion ? 'pushing' : settledPose;
  const caption = SECTION_CAPTIONS[poseIdx] ?? SECTION_CAPTIONS[0];
  const isRightEnd = effectiveIdx % 2 === 1;
  const spriteFacesRight = prefersReducedMotion ? !isRightEnd : facingRight;
  const showDeskFirst = isMoving ? !spriteFacesRight : isRightEnd;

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
        {/* Subtle pixel trail dots lagging behind pushed desk during scroll travel */}
        {!prefersReducedMotion &&
          [0, 1, 2, 3].map((step) => (
            <span
              key={step}
              ref={(el) => {
                trailDotRefs.current[step] = el;
              }}
              className="absolute bottom-[3px] h-[6px] w-[6px] rounded-[1px] bg-accent opacity-0"
            />
          ))}

        {/* Scroll-driven Nandita sprite pushing compact pixel workstation desk */}
        <div
          ref={ballRef}
          data-rolling-ball
          data-companion-pose={activePose}
          data-companion-moving={isMoving && !prefersReducedMotion ? 'true' : 'false'}
          data-companion-dir={spriteFacesRight ? 'right' : 'left'}
          data-end={isRightEnd ? 'right' : 'left'}
          className={`absolute top-0 flex items-end gap-0 ${
            showDeskFirst ? 'flex-row-reverse' : 'flex-row'
          }`}
          style={{
            width: `${GROUP_WIDTH}px`,
            height: `${SPRITE_SIZE}px`,
          }}
        >
          <div
            className={isMoving && !prefersReducedMotion ? 'animate-sprite-bob' : undefined}
            style={{
              transform: `scaleX(${spriteFacesRight ? 1 : -1})`,
            }}
          >
            <PixelCompanionSprite pose={activePose} theme={theme} />
          </div>

          <CompactPixelDesk
            isPushing={isMoving && !prefersReducedMotion}
            prefersReducedMotion={prefersReducedMotion}
            theme={theme}
          />

          {!prefersReducedMotion && (
            <div
              ref={bubbleRef}
              data-companion-bubble
              className={`font-mono-code absolute bottom-[8px] whitespace-nowrap rounded-[8px] border border-accent bg-canvas px-2.5 py-1 text-[11px] font-medium text-accent shadow-lg transition-opacity duration-200 ${
                isRightEnd ? 'right-[90px]' : 'left-[90px]'
              } ${bubbleVisible && !isMoving ? 'opacity-100' : 'opacity-0'}`}
            >
              {caption}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
