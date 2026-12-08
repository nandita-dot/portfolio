import { useEffect, useRef } from 'react';
import { PORTFOLIO_SECTION_IDS } from './useActiveSection';

export interface ScrollProgressState {
  /** Continuous index across slides: 0.0 (#hero) .. 6.0 (#contact). */
  progress: number;
  /** Nearest whole section index (0..6). */
  snappedIndex: number;
  /** True when aligned within ~3% of a snap point. */
  isSettled: boolean;
  /** +1 when scrolling downward, -1 when scrolling upward. */
  direction: 1 | -1;
}

const SNAP_EPSILON = 0.03;

/**
 * Measures continuous section scroll progress passively (no scroll-locking or wheel hijacking)
 * using cached section Y offsets and requestAnimationFrame coalescing.
 */
export function useScrollProgress(
  enabled: boolean,
  onUpdate: (state: ScrollProgressState) => void,
) {
  const onUpdateRef = useRef(onUpdate);
  onUpdateRef.current = onUpdate;

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    const getNavHeight = () => {
      const raw = getComputedStyle(document.documentElement).getPropertyValue('--nav-height').trim();
      const parsed = Number.parseFloat(raw);
      return Number.isFinite(parsed) && raw.endsWith('rem') ? parsed * 16 : 64;
    };

    let snapYs: number[] = [];

    const measureOffsets = () => {
      const navH = getNavHeight();
      const scrollY = window.scrollY;
      snapYs = PORTFOLIO_SECTION_IDS.map((id, idx) => {
        const el = document.getElementById(id);
        if (!el) return idx * Math.max(1, window.innerHeight - navH);
        const absTop = el.getBoundingClientRect().top + scrollY - navH;
        return Math.max(0, Math.round(absTop));
      });
    };

    let prevScrollY = window.scrollY;
    let lastDir: 1 | -1 = 1;
    let rafId = 0;

    const computeAndEmit = () => {
      rafId = 0;
      if (snapYs.length === 0) measureOffsets();

      const y = window.scrollY;
      if (Math.abs(y - prevScrollY) > 0.5) {
        lastDir = y > prevScrollY ? 1 : -1;
        prevScrollY = y;
      }

      let segIdx = 0;
      for (let i = 0; i < snapYs.length - 1; i++) {
        if (y >= snapYs[i] - 1) {
          segIdx = i;
        }
      }

      const maxIdx = Math.max(0, snapYs.length - 1);
      let progress = 0;
      if (maxIdx > 0) {
        if (y <= snapYs[0]) {
          progress = 0;
        } else if (y >= snapYs[maxIdx]) {
          progress = maxIdx;
        } else {
          const startY = snapYs[segIdx];
          const endY = snapYs[Math.min(maxIdx, segIdx + 1)];
          const span = Math.max(1, endY - startY);
          const t = Math.min(1, Math.max(0, (y - startY) / span));
          progress = segIdx + t;
        }
      }

      const snappedIndex = Math.min(maxIdx, Math.max(0, Math.round(progress)));
      const isSettled = Math.abs(progress - snappedIndex) <= SNAP_EPSILON;

      onUpdateRef.current({
        progress,
        snappedIndex,
        isSettled,
        direction: lastDir,
      });
    };

    const scheduleEmit = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(computeAndEmit);
    };

    const handleResize = () => {
      measureOffsets();
      scheduleEmit();
    };

    measureOffsets();
    computeAndEmit();

    window.addEventListener('scroll', scheduleEmit, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    const mainEl = document.getElementById('main-content');
    const ro = mainEl
      ? new ResizeObserver(() => {
          measureOffsets();
          scheduleEmit();
        })
      : null;
    if (mainEl && ro) ro.observe(mainEl);

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleEmit);
      window.removeEventListener('resize', handleResize);
      ro?.disconnect();
    };
  }, [enabled]);
}
