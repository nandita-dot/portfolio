import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { usePointer } from '../context/PointerContext';
import { profile } from '../data/profile';
import type { PortfolioItem } from '../data/types';
import { useScreenMode } from '../hooks/useScreenMode';
import { HeroBackdropGraphics } from './HeroBackdropGraphics';
import { HeroFieldCanvas } from './HeroFieldCanvas';
import { Magnetic } from './Magnetic';
import { SectionShell } from './SectionShell';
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
  const isScreenMode = useScreenMode();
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

  const backdrop = (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(42,51,62,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(42,51,62,0.35) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <HeroBackdropGraphics sectionRef={heroRef} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_55%_64%_at_22%_48%,rgba(13,16,21,0.82),rgba(13,16,21,0.42)_65%,transparent_100%)]"
      />
    </>
  );

  const textColumn = (
    <div className="min-w-0">
      <motion.p
        initial={initialAnim}
        animate={animateState}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="font-pixel mb-4 inline-flex items-center gap-2 rounded-[6px] border border-[#2A333E] bg-[#171C24] px-3 py-1.5 text-[11px] text-[#64D98B]"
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
        className="font-mono-code mt-3 text-sm font-medium text-[#64D98B] xl:text-base"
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

      {/* Two primary actions cleanly spaced */}
      <motion.div
        initial={initialAnim}
        animate={animateState}
        transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="mt-7 flex flex-wrap items-center gap-3"
      >
        <Magnetic>
          <a
            href="#work"
            className="font-mono-code inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[8px] bg-[#64D98B] px-5 py-2.5 text-sm font-semibold text-[#0D1015] transition-colors hover:bg-[#7CE39E]"
          >
            View Projects
          </a>
        </Magnetic>

        <Magnetic>
          <a
            href={`./${profile.resumeFileName}`}
            download={profile.resumeFileName}
            className="font-mono-code inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[8px] border border-[#2A333E] bg-[#0D1015]/75 px-5 py-2.5 text-sm font-medium text-[#F1E8CF] transition-colors hover:border-[#64D98B] hover:text-[#64D98B]"
          >
            Download Resume
          </a>
        </Magnetic>
      </motion.div>
    </div>
  );

  const visualColumn = (
    <motion.div
      initial={initialAnim}
      animate={animateState}
      transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-w-0"
    >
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
            className={`font-mono-code min-h-[44px] rounded-[6px] px-3 py-1 text-xs font-medium transition-colors lg:min-h-[36px] ${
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
            className={`font-mono-code min-h-[44px] rounded-[6px] px-3 py-1 text-xs font-medium transition-colors lg:min-h-[36px] ${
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
          <div className="flex items-center justify-between gap-2 border-b border-[#2A333E] bg-[#171C24] px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[#64D98B]" />
              <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[#369C68]" />
              <span className="h-2.5 w-2.5 shrink-0 rounded-[2px] bg-[#F1E8CF]" />
              <span className="font-pixel ml-1 truncate text-[10px] text-[#E7E9E8]">
                SYSTEM_GRAPH // NODES
              </span>
            </div>
            <span className="font-mono-code shrink-0 text-[11px] text-[#64D98B]">
              interactive map
            </span>
          </div>

          <div
            className={`relative w-full overflow-hidden bg-[#0D1015] ${
              isScreenMode
                ? 'h-[clamp(210px,42dvh,390px)]'
                : 'h-[320px] sm:h-[360px]'
            }`}
          >
            <HeroFieldCanvas onSelectProject={onSelectProject} />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#2A333E] bg-[#171C24] px-4 py-2.5 text-[11px] text-[#929B9A]">
            <span className="font-mono-code text-[#E7E9E8]/90">
              Click any node to jump to its case study.
            </span>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#64D98B]" />
                <span>Deployed</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full border border-dashed border-[#64D98B]" />
                <span>In progress</span>
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div
          className={
            isScreenMode
              ? '[&_svg]:mx-auto [&_svg]:max-h-[clamp(200px,40dvh,350px)] [&_svg]:w-auto'
              : undefined
          }
        >
          <WorkstationIllustration />
        </div>
      )}
    </motion.div>
  );

  return (
    <SectionShell
      id="hero"
      sectionRef={heroRef}
      ariaLabel="Introduction"
      visualFirstOnDesktop={false}
      columnsClassName="lg:grid-cols-[0.95fr_1.05fr]"
      backdrop={backdrop}
      textColumn={textColumn}
      visualColumn={visualColumn}
    />
  );
}
