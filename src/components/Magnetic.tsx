import React, { useEffect, useRef } from 'react';
import { usePointer } from '../context/PointerContext';

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  radius?: number;
}

export function Magnetic({
  children,
  className = '',
  strength = 4.5,
  radius = 72,
}: MagneticProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef({ x: 0, y: 0 });
  const rectRef = useRef<{ cx: number; cy: number; dirty: boolean }>({
    cx: 0,
    cy: 0,
    dirty: true,
  });
  const { isFinePointer, prefersReducedMotion, subscribeFrame } = usePointer();

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) {
      if (wrapperRef.current) {
        wrapperRef.current.style.transform = '';
      }
      return;
    }

    const markDirty = () => {
      rectRef.current.dirty = true;
    };

    window.addEventListener('scroll', markDirty, { passive: true });
    window.addEventListener('resize', markDirty, { passive: true });

    const unsub = subscribeFrame(({ rawX, rawY, active }) => {
      const el = wrapperRef.current;
      if (!el) return;

      if (rectRef.current.dirty) {
        const rect = el.getBoundingClientRect();
        rectRef.current.cx = rect.left + rect.width / 2 - offsetRef.current.x;
        rectRef.current.cy = rect.top + rect.height / 2 - offsetRef.current.y;
        rectRef.current.dirty = false;
      }

      let targetX = 0;
      let targetY = 0;

      if (active) {
        const dx = rawX - rectRef.current.cx;
        const dy = rawY - rectRef.current.cy;
        const dist = Math.hypot(dx, dy);

        if (dist < radius) {
          const pull = (1 - dist / radius) * strength;
          const norm = dist > 0.001 ? 1 / dist : 0;
          targetX = dx * norm * pull;
          targetY = dy * norm * pull;
        }
      }

      offsetRef.current.x += (targetX - offsetRef.current.x) * 0.18;
      offsetRef.current.y += (targetY - offsetRef.current.y) * 0.18;

      if (Math.abs(offsetRef.current.x) < 0.04 && Math.abs(offsetRef.current.y) < 0.04) {
        if (el.style.transform !== '') {
          el.style.transform = '';
        }
      } else {
        el.style.transform = `translate3d(${offsetRef.current.x.toFixed(2)}px, ${offsetRef.current.y.toFixed(2)}px, 0)`;
      }
    });

    return () => {
      unsub();
      window.removeEventListener('scroll', markDirty);
      window.removeEventListener('resize', markDirty);
    };
  }, [isFinePointer, prefersReducedMotion, radius, strength, subscribeFrame]);

  return (
    <div ref={wrapperRef} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}
