import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { usePointer } from '../context/PointerContext';

interface TiltCardProps {
  layoutId?: string;
  onClick: () => void;
  highlighted?: boolean;
  isDashed?: boolean;
  compact?: boolean;
  variant?: 'panel' | 'open' | 'featured' | 'blueprint';
  children: React.ReactNode;
  ariaLabel: string;
}

export function TiltCard({
  layoutId,
  onClick,
  highlighted = false,
  isDashed = false,
  compact = false,
  variant = 'panel',
  children,
  ariaLabel,
}: TiltCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const { isFinePointer, prefersReducedMotion } = usePointer();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const canTilt = isFinePointer && !prefersReducedMotion;

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 6.5;
    const rx = (0.5 - py) * 6.5;
    setTilt({
      rx: Math.max(-3.5, Math.min(3.5, rx)),
      ry: Math.max(-3.5, Math.min(3.5, ry)),
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    if (!canTilt) return;
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const variantClasses = compact
    ? variant === 'blueprint'
      ? 'rounded-[14px] border border-dashed bg-blueprint p-2.5 xl:p-3.5'
      : 'rounded-[14px] border bg-surface p-2.5 xl:p-3.5'
    : variant === 'featured'
      ? 'rounded-[16px] border bg-gradient-to-br from-surface via-deep to-charcoal p-6 sm:p-9'
      : variant === 'open'
        ? 'rounded-[14px] border border-line/60 bg-charcoal/55 p-4 sm:p-6 hover:bg-surface/65'
        : variant === 'blueprint'
          ? 'rounded-[16px] border border-dashed bg-blueprint p-6 sm:p-8'
          : 'rounded-[14px] border bg-surface p-6 sm:p-7';

  return (
    <motion.button
      ref={cardRef}
      type="button"
      layoutId={prefersReducedMotion ? undefined : layoutId}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="view"
      aria-label={ariaLabel}
      style={{
        transformPerspective: 1200,
        rotateX: canTilt ? tilt.rx : 0,
        rotateY: canTilt ? tilt.ry : 0,
        y: canTilt && tilt.active ? -2 : 0,
        boxShadow:
          canTilt && tilt.active
            ? '0 18px 36px -22px rgba(4, 8, 12, 0.9)'
            : 'none',
        transition: tilt.active
          ? 'transform 110ms ease-out, border-color 180ms ease, background-color 200ms ease'
          : 'transform 300ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease, background-color 220ms ease',
      }}
      className={`group relative flex h-full w-full flex-col justify-between overflow-hidden text-left transition-colors ${variantClasses} ${
        isDashed && variant !== 'blueprint' ? 'border-dashed' : ''
      } ${
        highlighted
          ? 'border-accent'
          : variant === 'open'
            ? 'hover:border-accent-dim/70'
            : 'border-line hover:border-accent/75'
      }`}
    >
      {canTilt && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, var(--spotlight-core), transparent 65%)`,
          }}
        />
      )}

      <div className="relative z-10 flex h-full w-full flex-col justify-between">
        {children}
      </div>
    </motion.button>
  );
}
