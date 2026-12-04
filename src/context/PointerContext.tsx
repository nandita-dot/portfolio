import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

export type CursorMode = 'default' | 'link' | 'view' | 'text' | 'native';

export interface PointerFrame {
  mx: number;
  my: number;
  rawX: number;
  rawY: number;
  active: boolean;
  now: number;
  dt: number;
}

type FrameListener = (frame: PointerFrame) => void;

interface PointerContextValue {
  isFinePointer: boolean;
  prefersReducedMotion: boolean;
  cursorMode: CursorMode;
  setCursorMode: (mode: CursorMode) => void;
  subscribeFrame: (fn: FrameListener) => () => void;
  pointerRef: React.MutableRefObject<{
    rawX: number;
    rawY: number;
    mx: number;
    my: number;
    active: boolean;
  }>;
}

const PointerContext = createContext<PointerContextValue | null>(null);

export function PointerProvider({ children }: { children: React.ReactNode }) {
  const [isFinePointer, setIsFinePointer] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(pointer: fine)').matches;
  });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [cursorMode, setCursorMode] = useState<CursorMode>('default');

  const pointerRef = useRef({
    rawX: typeof window !== 'undefined' ? window.innerWidth * 0.5 : 640,
    rawY: typeof window !== 'undefined' ? window.innerHeight * 0.38 : 360,
    mx: typeof window !== 'undefined' ? window.innerWidth * 0.5 : 640,
    my: typeof window !== 'undefined' ? window.innerHeight * 0.38 : 360,
    active: false,
  });

  const listenersRef = useRef<Set<FrameListener>>(new Set());

  useEffect(() => {
    const pointerQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncFlags = () => {
      setIsFinePointer(pointerQuery.matches);
      setPrefersReducedMotion(motionQuery.matches);
    };

    syncFlags();
    pointerQuery.addEventListener('change', syncFlags);
    motionQuery.addEventListener('change', syncFlags);
    return () => {
      pointerQuery.removeEventListener('change', syncFlags);
      motionQuery.removeEventListener('change', syncFlags);
    };
  }, []);

  // Enable custom cursor class on <html> only when fine pointer & motion allowed
  useEffect(() => {
    const html = document.documentElement;
    if (isFinePointer && !prefersReducedMotion) {
      html.classList.add('custom-cursor-enabled');
    } else {
      html.classList.remove('custom-cursor-enabled');
    }
    return () => html.classList.remove('custom-cursor-enabled');
  }, [isFinePointer, prefersReducedMotion]);

  // Single shared requestAnimationFrame loop for spotlight, cursor, magnetic & hero field
  useEffect(() => {
    if (prefersReducedMotion) {
      document.documentElement.style.setProperty('--spotlight-opacity', '0');
      return;
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerRef.current.rawX = e.clientX;
      pointerRef.current.rawY = e.clientY;
      if (!pointerRef.current.active) {
        pointerRef.current.mx = e.clientX;
        pointerRef.current.my = e.clientY;
      }
      pointerRef.current.active = true;
      document.documentElement.style.setProperty('--spotlight-opacity', '1');
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
      document.documentElement.style.setProperty('--spotlight-opacity', '0');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      if (document.hidden) {
        lastTime = now;
        rafId = requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(32, Math.max(8, now - lastTime));
      lastTime = now;

      const p = pointerRef.current;
      const ease = 0.16;
      p.mx += (p.rawX - p.mx) * ease;
      p.my += (p.rawY - p.my) * ease;

      if (isFinePointer) {
        document.documentElement.style.setProperty('--mx', `${p.mx.toFixed(1)}px`);
        document.documentElement.style.setProperty('--my', `${p.my.toFixed(1)}px`);
      }

      const frame: PointerFrame = {
        mx: p.mx,
        my: p.my,
        rawX: p.rawX,
        rawY: p.rawY,
        active: p.active,
        now,
        dt,
      };

      listenersRef.current.forEach((fn) => fn(frame));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [isFinePointer, prefersReducedMotion]);

  const subscribeFrame = (fn: FrameListener) => {
    listenersRef.current.add(fn);
    return () => {
      listenersRef.current.delete(fn);
    };
  };

  return (
    <PointerContext.Provider
      value={{
        isFinePointer,
        prefersReducedMotion,
        cursorMode,
        setCursorMode,
        subscribeFrame,
        pointerRef,
      }}
    >
      {children}
    </PointerContext.Provider>
  );
}

export function usePointer() {
  const ctx = useContext(PointerContext);
  if (!ctx) throw new Error('usePointer must be used inside PointerProvider');
  return ctx;
}
