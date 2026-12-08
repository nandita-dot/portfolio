import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import type { PortfolioTheme } from '../hooks/useTheme';
import { TERMINAL_COMMITS, WorkstationSceneSvg } from './WorkstationSceneSvg';

const BOOT_TITLE = '> NANDITA-NAIR // booting...';

/**
 * Single timing & easing configuration for the Hero full-screen arrival sequence (~7.8s total desktop / ~4.3s mobile).
 * Adjust values here (all times in milliseconds except dockDurationSec) to tune pacing without touching logic.
 */
export const ARRIVAL_TIMINGS = {
  bootTypingIntervalMs: 24,
  crtLogCycleMs: 2200,
  focusDelayMs: 30,
  deskMs: 1650,
  monitorMs: 2250,
  keyboardMs: 2850,
  lampMs: 3450,
  walkMs: 4200, // 750ms pause after lamp lands so the assembled desk holds before walk-in
  walkDurationMs: 1450,
  walkEasing: 'cubic-bezier(0.42, 0, 0.2, 1)',
  seatedMs: 5700,
  dockMs: 6850, // 1150ms pause after sitting + annotation lands before docking
  dockDurationSec: 0.95,
  backdropFadeDurationSec: 0.78,
  completeMs: 7800,
  mobileSeatedMs: 1200,
  mobileDockMs: 3300,
  mobileCompleteMs: 4300,
} as const;

type StagePhase =
  | 'boot'
  | 'desk'
  | 'monitor'
  | 'keyboard'
  | 'lamp'
  | 'walk'
  | 'seated'
  | 'dock';

interface DockTargetDelta {
  x: number;
  y: number;
  scale: number;
  opacity: number;
}

interface FullScreenArrivalStageProps {
  active: boolean;
  isScreenMode: boolean;
  theme: PortfolioTheme;
  prefersReducedMotion: boolean;
  onDockStart: () => void;
  onComplete: () => void;
}

export function FullScreenArrivalStage({
  active,
  isScreenMode,
  theme,
  prefersReducedMotion,
  onDockStart,
  onComplete,
}: FullScreenArrivalStageProps) {
  const [phase, setPhase] = useState<StagePhase>('boot');
  const [typedCount, setTypedCount] = useState(0);
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [walkTriggered, setWalkTriggered] = useState(false);
  const [dockDelta, setDockDelta] = useState<DockTargetDelta | null>(null);

  const stageFrameRef = useRef<HTMLDivElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);
  const completedRef = useRef(false);

  const finishStage = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
    requestAnimationFrame(() => {
      document.getElementById('main-content')?.focus({ preventScroll: true });
    });
  }, [onComplete]);

  // Lock document scroll strictly while stage is active; restore unconditionally on cleanup/unmount
  useEffect(() => {
    if (!active || prefersReducedMotion) return;

    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const prevHtmlOverflow = htmlEl.style.overflow;
    const prevBodyOverflow = bodyEl.style.overflow;

    htmlEl.style.overflow = 'hidden';
    bodyEl.style.overflow = 'hidden';

    return () => {
      htmlEl.style.overflow = prevHtmlOverflow;
      bodyEl.style.overflow = prevBodyOverflow;
    };
  }, [active, prefersReducedMotion]);

  // Move focus onto Skip button on stage start; support Escape & Space to skip immediately
  useEffect(() => {
    if (!active || prefersReducedMotion) return;

    const focusTimer = window.setTimeout(() => {
      skipBtnRef.current?.focus();
    }, ARRIVAL_TIMINGS.focusDelayMs);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        finishStage();
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [active, finishStage, prefersReducedMotion]);

  // Typing animation during initial terminal boot beat
  useEffect(() => {
    if (!active || prefersReducedMotion) return;
    setTypedCount(0);
    const id = window.setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= BOOT_TITLE.length) {
          window.clearInterval(id);
          return prev;
        }
        return prev + 1;
      });
    }, ARRIVAL_TIMINGS.bootTypingIntervalMs);
    return () => window.clearInterval(id);
  }, [active, prefersReducedMotion]);

  // Live CRT log cycle
  useEffect(() => {
    if (!active || prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setActiveLineIdx((prev) => (prev + 1) % TERMINAL_COMMITS.length);
    }, ARRIVAL_TIMINGS.crtLogCycleMs);
    return () => window.clearInterval(id);
  }, [active, prefersReducedMotion]);

  // Master timeline (~7.8s desktop / ~4.3s lightweight mobile fallback)
  useEffect(() => {
    if (!active || prefersReducedMotion) return;
    completedRef.current = false;
    setPhase('boot');
    setWalkTriggered(false);
    setDockDelta(null);

    if (!isScreenMode) {
      const m1 = window.setTimeout(() => setPhase('seated'), ARRIVAL_TIMINGS.mobileSeatedMs);
      const m2 = window.setTimeout(() => {
        onDockStart();
        setPhase('dock');
      }, ARRIVAL_TIMINGS.mobileDockMs);
      const m3 = window.setTimeout(finishStage, ARRIVAL_TIMINGS.mobileCompleteMs);
      return () => {
        window.clearTimeout(m1);
        window.clearTimeout(m2);
        window.clearTimeout(m3);
      };
    }

    const tDesk = window.setTimeout(() => setPhase('desk'), ARRIVAL_TIMINGS.deskMs);
    const tMon = window.setTimeout(() => setPhase('monitor'), ARRIVAL_TIMINGS.monitorMs);
    const tKb = window.setTimeout(() => setPhase('keyboard'), ARRIVAL_TIMINGS.keyboardMs);
    const tLamp = window.setTimeout(() => setPhase('lamp'), ARRIVAL_TIMINGS.lampMs);
    const tWalk = window.setTimeout(() => {
      setPhase('walk');
      requestAnimationFrame(() => setWalkTriggered(true));
    }, ARRIVAL_TIMINGS.walkMs);
    const tSeated = window.setTimeout(() => setPhase('seated'), ARRIVAL_TIMINGS.seatedMs);
    const tDock = window.setTimeout(() => {
      onDockStart();
      setPhase('dock');
    }, ARRIVAL_TIMINGS.dockMs);
    const tEnd = window.setTimeout(finishStage, ARRIVAL_TIMINGS.completeMs);

    return () => {
      window.clearTimeout(tDesk);
      window.clearTimeout(tMon);
      window.clearTimeout(tKb);
      window.clearTimeout(tLamp);
      window.clearTimeout(tWalk);
      window.clearTimeout(tSeated);
      window.clearTimeout(tDock);
      window.clearTimeout(tEnd);
    };
  }, [active, finishStage, isScreenMode, onDockStart, prefersReducedMotion]);

  // Measure target hero workstation card rect cleanly right when docking begins
  useLayoutEffect(() => {
    if (phase !== 'dock') return;
    const frameEl = stageFrameRef.current;
    const targetEl = document.querySelector<HTMLElement>('[data-workstation-dock-target]');

    if (!frameEl || !targetEl) {
      setDockDelta({ x: 0, y: 0, scale: 0.72, opacity: 0 });
      return;
    }

    const fromRect = frameEl.getBoundingClientRect();
    const toRect = targetEl.getBoundingClientRect();
    if (fromRect.width === 0 || toRect.width === 0) {
      setDockDelta({ x: 0, y: 0, scale: 0.72, opacity: 0 });
      return;
    }

    const scale = toRect.width / fromRect.width;
    const x = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
    const y = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);
    setDockDelta({ x, y, scale, opacity: 1 });
  }, [phase]);

  if (!active || prefersReducedMotion) {
    return null;
  }

  const isBoot = phase === 'boot';
  const isDocking = phase === 'dock';
  const showRoom = !isBoot;

  const phaseOrder: StagePhase[] = [
    'boot',
    'desk',
    'monitor',
    'keyboard',
    'lamp',
    'walk',
    'seated',
    'dock',
  ];
  const idx = phaseOrder.indexOf(phase);
  const showDeskBase = idx >= 1;
  const showMonitor = idx >= 2;
  const showKeyboard = idx >= 3;
  const showLampAndProps = idx >= 4;
  const avatarMode = idx === 5 ? 'walking' : idx >= 6 ? 'seated' : 'hidden';
  const handsJustMet = phase === 'seated';
  const annotationVisible = idx >= 6;

  return (
    <div
      data-arrival-stage-overlay
      data-arrival-phase={phase}
      role="region"
      aria-label="Workstation intro animation"
      className="fixed inset-0 z-[80] overflow-hidden select-none"
    >
      <p className="sr-only" aria-live="polite">
        Workstation intro playing for Nandita Nair. Press Escape, Space, or activate Skip intro to jump straight to the Hero section.
      </p>

      {/* Layer 1: Full-viewport themed backdrop fading out cleanly during dock */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: isDocking ? 0 : 1 }}
        transition={{ duration: ARRIVAL_TIMINGS.backdropFadeDurationSec, ease: [0.42, 0, 0.2, 1] }}
        className="absolute inset-0 bg-canvas"
      >
        {showRoom && (
          <div data-stage-room className="relative h-full w-full">
            {/* Seamless edge-to-edge full-screen room wall + floor matching WorkstationSceneSvg */}
            <div className="h-[72%] w-full bg-blueprint" />
            <div className="h-[4px] w-full bg-line" />
            <div className="h-[calc(28%-4px)] w-full bg-deep" />
          </div>
        )}
      </motion.div>

      {/* Top Skip bar — accessible from frame 1 */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: isDocking ? 0 : 1 }}
        transition={{ duration: 0.25 }}
        className="relative z-20 flex items-center justify-between px-4 py-3 sm:px-8 sm:py-4"
      >
        <span className="font-pixel text-[10px] tracking-wider text-accent sm:text-xs">
          &gt; NANDITA-NAIR // {isBoot ? 'BOOT' : isDocking ? 'DOCK' : 'WORKSTATION'}
        </span>

        <button
          ref={skipBtnRef}
          type="button"
          onClick={finishStage}
          data-stage-skip
          className="font-mono-code inline-flex min-h-[40px] items-center gap-2 rounded-[8px] border border-accent bg-accent-fill px-3.5 py-1.5 text-xs font-semibold text-accent-fg shadow-md transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading"
        >
          <span>Skip intro</span>
          <span className="hidden opacity-85 sm:inline">(Esc / Space)</span>
        </button>
      </motion.div>

      {/* Layer 2: Centered Terminal Boot OR Large Staging Card + Framer Motion Shared Dock */}
      <div className="relative z-10 flex h-[calc(100dvh-68px)] w-full items-center justify-center px-4 pb-6 sm:px-8">
        {isBoot ? (
          <div
            data-stage-boot
            className="w-full max-w-2xl rounded-[14px] border border-accent/60 bg-surface p-6 shadow-2xl sm:p-10"
          >
            <div className="mb-4 flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-accent" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-accent-dim" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-heading" />
            </div>

            <p className="font-pixel text-lg leading-snug text-accent sm:text-2xl lg:text-[28px]">
              {BOOT_TITLE.slice(0, typedCount)}
              <span
                aria-hidden="true"
                className="animate-terminal-blink ml-1.5 inline-block h-[1em] w-[0.55em] bg-accent align-middle"
              />
            </p>

            <div className="font-mono-code mt-5 space-y-2 text-xs sm:text-sm">
              <p className="text-ink">$ init workstation.env --ok</p>
              <p className="text-accent">
                $ mount pixel_room --sky={theme}
              </p>
              <p className="text-ink">
                {isScreenMode
                  ? '$ stage desk -> monitor -> keyboard -> lamp'
                  : '$ prepare workstation dock'}
              </p>
            </div>
          </div>
        ) : (
          <motion.div
            ref={stageFrameRef}
            data-stage-dock-frame
            initial={{ opacity: 0.9, scale: 0.97 }}
            animate={
              isDocking && dockDelta
                ? {
                    x: dockDelta.x,
                    y: dockDelta.y,
                    scale: dockDelta.scale,
                    opacity: dockDelta.opacity,
                  }
                : { x: 0, y: 0, scale: 1, opacity: 1 }
            }
            transition={{ duration: ARRIVAL_TIMINGS.dockDurationSec, ease: [0.42, 0, 0.2, 1] }}
            style={{ transformOrigin: 'center center' }}
            className={`w-full overflow-hidden rounded-[14px] border border-line bg-deep shadow-2xl ${
              isScreenMode
                ? 'max-w-[min(86vw,calc(58dvh*1.55))] lg:max-w-[min(78vw,calc(58dvh*1.55))]'
                : 'max-w-[min(94vw,460px)]'
            }`}
          >
            {/* Matching Workstation Card Chrome */}
            <div className="flex items-center justify-between gap-2 border-b border-line bg-surface px-3 py-2 sm:px-4 sm:py-2.5">
              <div className="flex min-w-0 items-center gap-1.5 sm:gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-accent" />
                <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-accent-dim" />
                <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-heading" />
                <span className="font-pixel ml-1 truncate text-[9px] text-ink sm:ml-2 sm:text-[10px]">
                  {phase === 'desk' ||
                  phase === 'monitor' ||
                  phase === 'keyboard' ||
                  phase === 'lamp'
                    ? 'ASSEMBLING // DESK'
                    : phase === 'walk'
                      ? 'ARRIVING // WORKSTATION'
                      : 'WORKSTATION // NANDITA-NAIR'}
                </span>
              </div>
              <span className="font-mono-code shrink-0 whitespace-nowrap text-[10px] text-accent sm:text-[11px]">
                {idx >= 6 ? 'status: building' : 'status: assembling'}
              </span>
            </div>

            <div className="relative bg-charcoal p-3 sm:p-4">
              <div className="mx-auto max-h-[54dvh] w-full">
                <WorkstationSceneSvg
                  theme={theme}
                  prefersReducedMotion={prefersReducedMotion}
                  activeLineIdx={activeLineIdx}
                  arrivalStage={idx}
                  walkDurationMs={ARRIVAL_TIMINGS.walkDurationMs}
                  walkEasing={ARRIVAL_TIMINGS.walkEasing}
                  className={`mx-auto h-auto w-full ${
                    isScreenMode ? 'max-h-[clamp(220px,50dvh,430px)] w-auto' : ''
                  }`}
                  pieces={{
                    showDeskBase,
                    showMonitor,
                    showKeyboard,
                    showLampAndProps,
                    avatarMode,
                    avatarWalkIn: walkTriggered,
                    handsJustMet,
                    isAnimatingDrop: isScreenMode && !isDocking,
                  }}
                />
              </div>

              {/* Handwritten-style annotation beside/beneath pixel Nandita sprite */}
              <div className="mt-2.5 flex flex-col gap-1.5 border-t border-line/80 pt-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div
                  data-stage-annotation
                  className="flex items-center gap-2 text-heading transition-opacity duration-300"
                  style={{ opacity: annotationVisible ? 1 : 0 }}
                >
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
                    <span className="font-handwriting text-xs font-medium text-heading sm:text-[13px]">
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
          </motion.div>
        )}
      </div>
    </div>
  );
}
