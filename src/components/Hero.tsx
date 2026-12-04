import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { usePointer } from '../context/PointerContext';
import { profile } from '../data/profile';
import type { PortfolioItem } from '../data/types';
import { HeroBackdropGraphics } from './HeroBackdropGraphics';
import { HeroFieldCanvas } from './HeroFieldCanvas';
import { Magnetic } from './Magnetic';
import { WorkstationIllustration } from './WorkstationIllustration';

interface HeroProps {
  onSelectProject: (item: PortfolioItem) => void;
}

export function Hero({ onSelectProject }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const titleRectRef = useRef({ cx: 0, cy: 0, dirty: true });
  const currentAxesRef = useRef({ wght: 700 });
  const { isFinePointer, prefersReducedMotion, subscribeFrame } = usePointer();
  const [heroMode, setHeroMode] = useState<'workstation' | 'graph'>('graph');

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) return;

    const markDirty = () => {
      titleRectRef.current.dirty = true;
    };

    window.addEventListener('scroll', markDirty, { passive: true });
    window.addEventListener('resize', markDirty, { passive: true });

    const unsub = subscribeFrame(({ rawX, rawY, active }) => {
      const el = titleRef.current;
      if (!el) return;

      if (titleRectRef.current.dirty) {
        const r = el.getBoundingClientRect();
        titleRectRef.current.cx = r.left + r.width / 2;
        titleRectRef.current.cy = r.top + r.height / 2;
        titleRectRef.current.dirty = false;
      }

      let targetWght = 700;
      if (active) {
        const dist = Math.hypot(rawX - titleRectRef.current.cx, rawY - titleRectRef.current.cy);
        if (dist < 300) {
          targetWght = 700 + (1 - dist / 300) * 60;
        }
      }
      currentAxesRef.current.wght += (targetWght - currentAxesRef.current.wght) * 0.14;
      el.style.fontWeight = `${Math.round(currentAxesRef.current.wght)}`;
    });

    return () => {
      unsub();
      window.removeEventListener('scroll', markDirty);
      window.removeEventListener('resize', markDirty);
    };
  }, [isFinePointer, prefersReducedMotion, subscribeFrame]);

  const initialAnim = prefersReducedMotion ? false : { opacity: 0, y: 12 };
  const animateState = { opacity: 1, y: 0 };

  const githubUrl =
    profile.links.find((l) => l.label === 'GitHub')?.url ?? 'https://github.com/nandita-dot';
  const linkedinUrl =
    profile.links.find((l) => l.label === 'LinkedIn')?.url ??
    'https://www.linkedin.com/in/nandita-nair-n';

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20"
      style={{
        paddingBottom: 'max(4rem, env(safe-area-inset-bottom))',
      }}
    >
      {/* Subtle static pixel/terminal grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(42,51,62,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(42,51,62,0.35) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Atmospheric translucent background blueprints & pixel motifs */}
      <HeroBackdropGraphics sectionRef={heroRef} />

      {/* Subtle radial readability glow behind intro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_55%_64%_at_22%_48%,rgba(13,16,21,0.92),rgba(13,16,21,0.52)_65%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:gap-9 xl:grid-cols-[1.06fr_1fr] xl:gap-12">
          {/* Left: Developer Identity, Role & Primary CTAs */}
          <div className="min-w-0">
            <motion.p
              initial={initialAnim}
              animate={animateState}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="font-pixel mb-3 inline-flex items-center gap-2 rounded-[6px] border border-[#2A333E] bg-[#171C24] px-3 py-1.5 text-[11px] text-[#64D98B]"
            >
              <span className="h-2 w-2 rounded-[1px] bg-[#64D98B]" aria-hidden="true" />
              <span>{profile.location}</span>
            </motion.p>

            <motion.h1
              ref={titleRef}
              initial={initialAnim}
              animate={animateState}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-hero-title font-bold tracking-tight text-[#F1E8CF]"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              initial={initialAnim}
              animate={animateState}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono-code mt-3 text-sm font-medium text-[#64D98B] sm:text-base"
            >
              {profile.roleLine}
            </motion.p>

            <motion.p
              initial={initialAnim}
              animate={animateState}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="text-lead mt-4 max-w-[44ch] text-[#E7E9E8]"
            >
              {profile.heroHeadline}
            </motion.p>

            {/* Primary & Profile Actions: single row on 768px & >=1280px; paired cleanly on 390px & 1024px */}
            <motion.div
              initial={initialAnim}
              animate={animateState}
              transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center"
            >
              <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
                <Magnetic>
                  <a
                    href="#work"
                    className="font-mono-code inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[8px] bg-[#64D98B] px-4 py-2 text-xs font-semibold text-[#0D1015] transition-colors hover:bg-[#7CE39E] sm:px-4.5 sm:text-[13px]"
                  >
                    View Projects
                  </a>
                </Magnetic>

                <Magnetic>
                  <a
                    href={`./${profile.resumeFileName}`}
                    download={profile.resumeFileName}
                    className="font-mono-code inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[8px] border border-[#2A333E] bg-[#171C24] px-4 py-2 text-xs font-medium text-[#F1E8CF] transition-colors hover:border-[#64D98B] hover:text-[#64D98B] sm:px-4.5 sm:text-[13px]"
                  >
                    Download Resume
                  </a>
                </Magnetic>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-code inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[8px] border border-[#2A333E] bg-[#0D1015]/85 px-3.5 py-2 text-xs font-medium text-[#E7E9E8] transition-colors hover:border-[#64D98B] hover:text-[#64D98B]"
                >
                  GitHub
                </a>

                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-code inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[8px] border border-[#2A333E] bg-[#0D1015]/85 px-3.5 py-2 text-xs font-medium text-[#E7E9E8] transition-colors hover:border-[#64D98B] hover:text-[#64D98B]"
                >
                  LinkedIn
                </a>
              </div>
            </motion.div>

            <motion.p
              initial={initialAnim}
              animate={animateState}
              transition={{ duration: 0.45, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono-code mt-6 text-xs text-[#929B9A]"
            >
              $ status: {profile.heroSubline}
            </motion.p>
          </div>

          {/* Right: Dedicated Visual Panel (Bounded Interactive System Graph <-> Pixel Workstation) */}
          <motion.div
            initial={initialAnim}
            animate={animateState}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-w-0"
          >
            {/* Panel Switcher Header (always separated above panel content, zero overlap) */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-code text-xs text-[#929B9A]">
                {heroMode === 'graph'
                  ? 'interactive_node_field.canvas'
                  : 'pixel_workstation.svg'}
              </span>
              <div
                role="group"
                aria-label="Hero visual mode"
                className="inline-flex rounded-[8px] border border-[#2A333E] bg-[#171C24] p-1"
              >
                <button
                  type="button"
                  onClick={() => setHeroMode('workstation')}
                  aria-pressed={heroMode === 'workstation'}
                  className={`font-mono-code min-h-[36px] rounded-[6px] px-3 py-1 text-xs font-medium transition-colors ${
                    heroMode === 'workstation'
                      ? 'bg-[#64D98B] text-[#0D1015]'
                      : 'text-[#929B9A] hover:text-[#E7E9E8]'
                  }`}
                >
                  Workstation
                </button>
                <button
                  type="button"
                  onClick={() => setHeroMode('graph')}
                  aria-pressed={heroMode === 'graph'}
                  className={`font-mono-code min-h-[36px] rounded-[6px] px-3 py-1 text-xs font-medium transition-colors ${
                    heroMode === 'graph'
                      ? 'bg-[#64D98B] text-[#0D1015]'
                      : 'text-[#929B9A] hover:text-[#E7E9E8]'
                  }`}
                >
                  System Graph
                </button>
              </div>
            </div>

            {heroMode === 'graph' ? (
              <div className="flex flex-col overflow-hidden rounded-[14px] border border-[#2A333E] bg-[#10151C] shadow-2xl">
                {/* Panel Chrome Bar */}
                <div className="flex items-center justify-between gap-2 border-b border-[#2A333E] bg-[#171C24] px-3.5 py-2.5 sm:px-4">
                  <div className="flex min-w-0 items-center gap-1.5 sm:gap-2" aria-hidden="true">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[#64D98B]" />
                    <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[#369C68]" />
                    <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[#F1E8CF]" />
                    <span className="font-pixel ml-1 truncate text-[9px] text-[#E7E9E8] sm:ml-2 sm:text-[10px]">
                      SYSTEM_GRAPH // NODES
                    </span>
                  </div>
                  <span className="font-mono-code shrink-0 whitespace-nowrap text-[10px] text-[#64D98B] sm:text-[11px]">
                    interactive map
                  </span>
                </div>

                {/* Strictly Bounded & Clipped Node Network Viewport */}
                <div className="relative h-[330px] w-full overflow-hidden bg-[#0D1015] sm:h-[370px] lg:h-[390px]">
                  <HeroFieldCanvas onSelectProject={onSelectProject} />
                </div>

                {/* Dedicated Panel Footer (Explanatory Text + Legend, never overlapping canvas) */}
                <div className="border-t border-[#2A333E] bg-[#171C24] px-3.5 py-3 sm:px-4">
                  <p className="font-mono-code text-[11px] leading-relaxed text-[#E7E9E8]/90">
                    Hover or tap any project node to inspect its status, or click to jump directly to its case study.
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] text-[#929B9A]">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#64D98B]" />
                      <span>Deployed or implemented</span>
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-dashed border-[#64D98B] bg-[#0D1015]" />
                      <span>In progress or submitted</span>
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <WorkstationIllustration />
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
