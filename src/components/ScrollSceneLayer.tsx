import { useRef } from 'react';
import { usePointer } from '../context/PointerContext';
import { useScreenMode } from '../hooks/useScreenMode';
import { useScrollProgress } from '../hooks/useScrollProgress';
import type { PortfolioTheme } from '../hooks/useTheme';

interface ScrollSceneLayerProps {
  theme: PortfolioTheme;
  activeIndex: number;
  hidden?: boolean;
}

/**
 * Fixed Screen-Mode-only non-interactive 3-depth parallax layer behind section content.
 * Driven purely by scroll progress via transform: translate3d (no wheel hijacking or layout reads during scroll).
 */
export function ScrollSceneLayer({
  theme,
  activeIndex,
  hidden = false,
}: ScrollSceneLayerProps) {
  const isScreenMode = useScreenMode();
  const { prefersReducedMotion } = usePointer();

  const farSkyRef = useRef<HTMLDivElement>(null);
  const midWallRef = useRef<HTMLDivElement>(null);
  const nearFloorRef = useRef<HTMLDivElement>(null);

  useScrollProgress(isScreenMode && !prefersReducedMotion, ({ progress }) => {
    if (farSkyRef.current) {
      farSkyRef.current.style.transform = `translate3d(${(-progress * 18).toFixed(2)}px, 0, 0)`;
    }
    if (midWallRef.current) {
      midWallRef.current.style.transform = `translate3d(${(-progress * 46).toFixed(2)}px, 0, 0)`;
    }
    if (nearFloorRef.current) {
      nearFloorRef.current.style.transform = `translate3d(${(-progress * 92).toFixed(2)}px, 0, 0)`;
    }
  });

  if (!isScreenMode) {
    return null;
  }

  const staticOffset = prefersReducedMotion ? activeIndex : 0;

  return (
    <div
      data-scroll-scene-layer
      data-scene-theme={theme}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[2] overflow-hidden select-none transition-opacity duration-500 ${
        hidden ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Layer 1 (Slowest): Parallax Sky Panorama */}
      <div
        ref={farSkyRef}
        data-parallax-layer="sky"
        className="absolute inset-y-0 left-0 w-[125vw]"
        style={{
          transform: `translate3d(${(-staticOffset * 18).toFixed(2)}px, 0, 0)`,
        }}
      >
        <svg
          viewBox="0 0 960 360"
          preserveAspectRatio="xMidYMid slice"
          shapeRendering="crispEdges"
          className="h-full w-full"
          style={{ opacity: 'var(--bg-graphic-opacity)' }}
        >
          {theme === 'night' && (
            <>
              {/* Navy base sky + faint mint aurora (#6FE3C8) + crescent moon + stars */}
              <rect x="60" y="38" width="160" height="8" fill="#6FE3C8" fillOpacity="0.45" />
              <rect x="110" y="46" width="190" height="8" fill="#6FE3C8" fillOpacity="0.34" />
              <rect x="480" y="30" width="210" height="8" fill="#6FE3C8" fillOpacity="0.4" />
              <rect x="530" y="38" width="150" height="6" fill="#6FE3C8" fillOpacity="0.28" />
              <rect x="780" y="44" width="26" height="26" fill="#ECEAF4" />
              <rect x="790" y="44" width="18" height="18" fill="#0E1220" />
              {[
                [140, 92],
                [310, 28],
                [440, 76],
                [640, 88],
                [850, 108],
                [230, 152],
                [710, 140],
                [900, 62],
              ].map(([sx, sy], i) => (
                <rect
                  key={i}
                  x={sx}
                  y={sy}
                  width="4"
                  height="4"
                  fill={i % 2 === 0 ? '#ECEAF4' : '#6FE3C8'}
                />
              ))}
            </>
          )}
          {theme === 'sunset' && (
            <>
              {/* Plum-to-coral-to-gold bands + low pixel sun */}
              <rect x="0" y="0" width="960" height="130" fill="#22182E" fillOpacity="0.45" />
              <rect x="0" y="130" width="960" height="115" fill="#7D3D58" fillOpacity="0.35" />
              <rect x="0" y="245" width="960" height="115" fill="#FF9E7D" fillOpacity="0.2" />
              <rect x="700" y="202" width="68" height="38" fill="#FF9E7D" fillOpacity="0.78" />
              <rect x="714" y="210" width="40" height="22" fill="#FFCB6B" fillOpacity="0.82" />
              <rect x="90" y="58" width="90" height="12" fill="#FF9E7D" fillOpacity="0.58" />
              <rect x="110" y="48" width="52" height="10" fill="#FFCB6B" fillOpacity="0.52" />
              <rect x="420" y="76" width="112" height="12" fill="#D4746A" fillOpacity="0.52" />
              <rect x="280" y="38" width="5" height="5" fill="#FCEFE6" />
              <rect x="860" y="52" width="5" height="5" fill="#FFCB6B" />
            </>
          )}
          {theme === 'day' && (
            <>
              {/* Soft derived sky blue + cream clouds + terracotta secondary sun */}
              <rect x="0" y="0" width="960" height="180" fill="#B5CCE0" fillOpacity="0.48" />
              <rect x="0" y="180" width="960" height="180" fill="#D7E4EF" fillOpacity="0.36" />
              <rect x="740" y="36" width="36" height="36" fill="#8C2F0D" fillOpacity="0.6" />
              <rect x="747" y="43" width="22" height="22" fill="#C45329" fillOpacity="0.74" />
              <rect x="96" y="64" width="96" height="14" fill="#FFFBF2" fillOpacity="0.92" />
              <rect x="118" y="52" width="52" height="12" fill="#FFFBF2" fillOpacity="0.92" />
              <rect x="430" y="92" width="110" height="14" fill="#FFFBF2" fillOpacity="0.88" />
              <rect x="458" y="80" width="58" height="12" fill="#FFFBF2" fillOpacity="0.88" />
            </>
          )}
        </svg>
      </div>

      {/* Layer 2 (Medium): Parallax Architectural Wall Bays & Window Mullions */}
      <div
        ref={midWallRef}
        data-parallax-layer="wall"
        className="absolute inset-y-0 left-0 flex w-[150vw] items-start pt-20"
        style={{
          opacity: 'calc(var(--bg-graphic-opacity) * 1.4)',
          transform: `translate3d(${(-staticOffset * 46).toFixed(2)}px, 0, 0)`,
        }}
      >
        {[0, 1, 2, 3, 4, 5, 6].map((bay) => (
          <div
            key={bay}
            className="flex h-[56vh] w-[22vw] shrink-0 justify-between border-r border-line/70 px-6"
          >
            <div className="mt-6 h-24 w-20 rounded-[4px] border border-line/60">
              <div className="h-full w-1/2 border-r border-line/40" />
            </div>
            <div className="mt-16 h-2 w-28 bg-line/60" />
          </div>
        ))}
      </div>

      {/* Layer 3 (Fastest): Continuous Pixel Floor Strip Along Bottom Track */}
      <div
        ref={nearFloorRef}
        data-parallax-layer="floor"
        className="absolute inset-x-0 bottom-0 h-[56px] w-[180vw] border-t border-line/45 bg-deep/25"
        style={{
          transform: `translate3d(${(-staticOffset * 92).toFixed(2)}px, 0, 0)`,
        }}
      >
        <div
          className="h-full w-full opacity-40"
          style={{
            backgroundImage: 'repeating-linear-gradient(90deg, var(--border-line) 0 2px, transparent 2px 140px)',
          }}
        />
      </div>
    </div>
  );
}
