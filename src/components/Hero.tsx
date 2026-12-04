import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { usePointer } from '../context/PointerContext';
import { profile } from '../data/profile';
import type { PortfolioItem } from '../data/types';
import { HeroFieldCanvas } from './HeroFieldCanvas';
import { Magnetic } from './Magnetic';

interface HeroProps {
  onSelectProject: (item: PortfolioItem) => void;
}

export function Hero({ onSelectProject }: HeroProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const titleRectRef = useRef({ cx: 0, cy: 0, dirty: true });
  const currentAxesRef = useRef({ wght: 680, wdth: 97 });
  const { isFinePointer, prefersReducedMotion, subscribeFrame } = usePointer();

  // Subtle variable weight and width response on her name to cursor proximity
  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) {
      if (titleRef.current) {
        titleRef.current.style.fontVariationSettings = "'wght' 700, 'wdth' 98";
      }
      return;
    }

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

      let targetWght = 680;
      let targetWdth = 97;

      if (active) {
        const dist = Math.hypot(rawX - titleRectRef.current.cx, rawY - titleRectRef.current.cy);
        const radius = 320;
        if (dist < radius) {
          const t = 1 - dist / radius;
          targetWght = 680 + t * 65;
          targetWdth = 97 + t * 3;
        }
      }

      currentAxesRef.current.wght += (targetWght - currentAxesRef.current.wght) * 0.14;
      currentAxesRef.current.wdth += (targetWdth - currentAxesRef.current.wdth) * 0.14;

      el.style.fontVariationSettings = `'wght' ${currentAxesRef.current.wght.toFixed(0)}, 'wdth' ${currentAxesRef.current.wdth.toFixed(1)}`;
    });

    return () => {
      unsub();
      window.removeEventListener('scroll', markDirty);
      window.removeEventListener('resize', markDirty);
    };
  }, [isFinePointer, prefersReducedMotion, subscribeFrame]);

  const initialAnim = prefersReducedMotion ? false : { opacity: 0, y: 14 };
  const animateState = { opacity: 1, y: 0 };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20"
      style={{
        paddingBottom: 'max(4rem, env(safe-area-inset-bottom))',
      }}
    >
      {/* Subtle static blueprint grid & editorial geometric backdrop (character even when motion is off) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(42,48,82,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(42,48,82,0.28) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse 85% 75% at 62% 50%, black 20%, transparent 90%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 62% 50%, black 20%, transparent 90%)',
        }}
      />

      {/* Oversized architectural display wordmark in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-6 z-0 hidden select-none overflow-hidden px-6 lg:block"
      >
        <p
          className="text-[clamp(6rem,14vw,13rem)] font-bold leading-none tracking-tight text-[#E8EAF6]/[0.028]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Systems
        </p>
      </div>

      {/* Abstract technical blueprint framing SVG behind the node field */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 760"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-60"
      >
        {/* Subtle orbital guides around desktop right-half clusters */}
        <circle
          cx="880"
          cy="380"
          r="250"
          fill="none"
          stroke="#2A3052"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="880" cy="380" r="155" fill="none" stroke="#2A3052" strokeWidth="0.8" />
        {/* Delicate crosshair reticles */}
        <path
          d="M520 110h16M528 102v16M1110 130h16M1118 122v16M550 660h16M558 652v16"
          stroke="#8B7CFF"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Connecting blueprint rule line */}
        <path
          d="M 88 150 L 340 150 L 380 190"
          fill="none"
          stroke="#2A3052"
          strokeWidth="1"
        />
      </svg>

      {/* Preserved Living Data Field Canvas */}
      <HeroFieldCanvas onSelectProject={onSelectProject} />

      {/* Subtle radial vignette behind text block so copy remains effortless to read */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_48%_56%_at_24%_50%,rgba(15,18,34,0.86),rgba(15,18,34,0.38)_58%,transparent_100%)] max-md:bg-[radial-gradient(ellipse_92%_40%_at_50%_46%,rgba(15,18,34,0.88),rgba(15,18,34,0.44)_62%,transparent_100%)]"
      />

      {/* Floating technical annotations (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-24 z-10 hidden items-center gap-3 rounded-full border border-[#2A3052]/85 bg-[#171B33]/80 px-3.5 py-1.5 text-xs text-[#9AA1C4] lg:inline-flex"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#FFB86B]" />
        <span>Interactive system graph — hover or click nodes</span>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl py-8 sm:py-12">
          <motion.p
            initial={initialAnim}
            animate={animateState}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 inline-flex items-center gap-2.5 text-xs font-medium text-[#9AA1C4]"
          >
            <span className="inline-block h-[1px] w-6 bg-[#8B7CFF]" aria-hidden="true" />
            <span>{profile.location} — AI/ML, backend &amp; hardware prototyping</span>
          </motion.p>

          <motion.h1
            ref={titleRef}
            initial={initialAnim}
            animate={animateState}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-hero-title font-bold tracking-tight text-[#E8EAF6]"
            style={{ fontVariationSettings: "'wght' 680, 'wdth' 97" }}
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={initialAnim}
            animate={animateState}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-lead mt-5 max-w-[38ch] text-[#E8EAF6]"
          >
            {profile.heroHeadline}
          </motion.p>

          <motion.div
            initial={initialAnim}
            animate={animateState}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a
                href="#work"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#8B7CFF] px-6 py-3 text-sm font-semibold text-[#0F1222] transition-colors hover:bg-[#9E91FF] focus-visible:outline-2 focus-visible:outline-[#8B7CFF]"
              >
                See my work
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={`./${profile.resumeFileName}`}
                download={profile.resumeFileName}
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#2A3052] bg-[#171B33]/90 px-6 py-3 text-sm font-medium text-[#E8EAF6] transition-colors hover:border-[#8B7CFF]/70 hover:bg-[#1E2340]"
              >
                Download resume
              </a>
            </Magnetic>
          </motion.div>

          <motion.p
            initial={initialAnim}
            animate={animateState}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-[54ch] text-sm text-[#9AA1C4]"
          >
            {profile.heroSubline}
          </motion.p>

          <motion.div
            initial={initialAnim}
            animate={animateState}
            transition={{ duration: 0.5, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#9AA1C4]"
          >
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-full bg-[#8B7CFF]"
              />
              Deployed or implemented work
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 rounded-full border border-dashed border-[#8B7CFF] bg-[#0F1222]"
              />
              In progress or submitted
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
