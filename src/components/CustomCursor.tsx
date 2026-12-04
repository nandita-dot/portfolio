import { useEffect, useRef, useState } from 'react';
import { usePointer, type CursorMode } from '../context/PointerContext';

function resolveModeFromElement(target: HTMLElement | null): CursorMode {
  if (!target) return 'default';

  if (target.closest('input, textarea, select, option, [contenteditable="true"]')) {
    return 'native';
  }

  const explicit = target.closest<HTMLElement>('[data-cursor]');
  if (explicit?.dataset.cursor) {
    return explicit.dataset.cursor as CursorMode;
  }

  if (target.closest('a, button, [role="tab"], [role="button"]')) {
    return 'link';
  }

  return 'default';
}

export function CustomCursor() {
  const { isFinePointer, prefersReducedMotion, cursorMode, pointerRef, subscribeFrame } =
    usePointer();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hoverMode, setHoverMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(false);

  const ringPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      setVisible(true);
      setHoverMode(resolveModeFromElement(e.target as HTMLElement | null));
    };

    const handleScroll = () => {
      const { rawX, rawY, active } = pointerRef.current;
      if (!active) {
        setHoverMode('default');
        return;
      }
      const el = document.elementFromPoint(rawX, rawY) as HTMLElement | null;
      setHoverMode(resolveModeFromElement(el));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isFinePointer, prefersReducedMotion, pointerRef]);

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) return;

    return subscribeFrame(({ rawX, rawY, active }) => {
      if (!active) return;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${rawX}px, ${rawY}px, 0) translate(-50%, -50%)`;
      }

      ringPos.current.x += (rawX - ringPos.current.x) * 0.18;
      ringPos.current.y += (rawY - ringPos.current.y) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }
    });
  }, [isFinePointer, prefersReducedMotion, subscribeFrame]);

  if (!isFinePointer || prefersReducedMotion || !visible) return null;

  const effectiveMode: CursorMode = cursorMode !== 'default' ? cursorMode : hoverMode;
  if (effectiveMode === 'native') return null;

  const isView = effectiveMode === 'view';
  const isLink = effectiveMode === 'link';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Terminal pixel dot over ordinary content */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 rounded-[2px] transition-[width,height,opacity,background-color] duration-150 ${
          isView
            ? 'h-0 w-0 opacity-0'
            : isLink
              ? 'h-1.5 w-1.5 bg-[#64D98B]'
              : 'h-1.5 w-1.5 bg-[#E7E9E8]'
        }`}
      />

      {/* Restrained trailing ring: green over links, View label over project cards */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,border-color,background-color,opacity] duration-150 ${
          isView
            ? 'font-pixel h-9 w-16 rounded-[6px] border-[#64D98B] bg-[#171C24] text-[10px] text-[#64D98B] shadow-md'
            : isLink
              ? 'h-9 w-9 border-[#64D98B]/85 bg-[#64D98B]/10'
              : 'h-5 w-5 border-[#369C68]/45 opacity-65'
        }`}
      >
        {isView ? <span>VIEW</span> : null}
      </div>
    </div>
  );
}
