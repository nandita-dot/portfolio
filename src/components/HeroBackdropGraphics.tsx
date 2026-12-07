import type { RefObject } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePointer } from '../context/PointerContext';

interface HeroBackdropGraphicsProps {
  sectionRef: RefObject<HTMLElement | null>;
}

export function HeroBackdropGraphics({ sectionRef }: HeroBackdropGraphicsProps) {
  const { prefersReducedMotion } = usePointer();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const slowParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 34],
  );
  const reverseParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -24],
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] select-none overflow-hidden"
    >
      {/* Layer A: Large Partially Cropped Hardware & Engineering Blueprints */}
      <motion.div
        style={{ y: slowParallaxY }}
        className="absolute inset-0 will-change-transform"
      >
        {/* Top-Left: Cropped Microchip Package & Orthogonal PCB Traces */}
        <svg
          viewBox="0 0 420 360"
          fill="none"
          className="hidden sm:block absolute -left-20 top-8 w-[330px] md:w-[380px] lg:w-[440px] -rotate-6 opacity-[0.075]"
        >
          {/* Chip outer & die cavity */}
          <rect
            x="32"
            y="36"
            width="184"
            height="184"
            rx="8"
            stroke="var(--green-terminal)"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
          <rect x="64" y="68" width="120" height="120" stroke="var(--cream-contrast)" strokeWidth="1.2" />
          <rect x="92" y="96" width="64" height="64" stroke="var(--green-terminal)" strokeWidth="1" />
          {/* Internal die pixel grid */}
          <rect x="104" y="108" width="12" height="12" fill="var(--green-terminal)" />
          <rect x="122" y="108" width="12" height="12" fill="var(--green-secondary)" />
          <rect x="104" y="126" width="12" height="12" fill="var(--green-secondary)" />
          <rect x="122" y="126" width="12" height="12" fill="var(--cream-contrast)" />
          {/* Pin stubs */}
          <path
            d="M216 74H272L304 106H374M216 102H258L298 142H352M216 130H244L276 162H396M216 158H264L306 200H360M124 220V272L166 314H284M92 220V292L134 334H238"
            stroke="var(--green-secondary)"
            strokeWidth="1.4"
          />
          {/* Open vias & solder pads */}
          <circle cx="374" cy="106" r="5" stroke="var(--green-terminal)" strokeWidth="1.5" />
          <circle cx="352" cy="142" r="4" stroke="var(--cream-contrast)" strokeWidth="1.3" />
          <circle cx="396" cy="162" r="5" stroke="var(--green-terminal)" strokeWidth="1.5" />
          <circle cx="284" cy="314" r="4.5" stroke="var(--green-terminal)" strokeWidth="1.5" />
          <circle cx="238" cy="334" r="3.5" stroke="var(--cream-contrast)" strokeWidth="1.2" />
        </svg>

        {/* Top-Right: Cropped Pixel CRT Wireframe & Arc Calibration */}
        <svg
          viewBox="0 0 460 360"
          fill="none"
          className="absolute -right-20 top-4 w-[250px] sm:w-[360px] lg:w-[460px] rotate-6 opacity-[0.06] sm:opacity-[0.085]"
        >
          {/* Large retro monitor chassis silhouette */}
          <rect x="96" y="28" width="320" height="232" rx="14" stroke="var(--green-terminal)" strokeWidth="1.5" />
          <rect x="118" y="50" width="276" height="174" rx="6" stroke="var(--cream-contrast)" strokeWidth="1.1" />
          {/* Faint CRT scanline bars */}
          <path
            d="M138 82H318M138 106H268M138 130H344M138 154H236M138 178H298"
            stroke="var(--green-secondary)"
            strokeWidth="2"
            strokeDasharray="10 6"
          />
          {/* Monitor stand geometry */}
          <path d="M214 260L202 298H310L298 260" stroke="var(--green-terminal)" strokeWidth="1.4" />
          <rect x="172" y="298" width="168" height="16" stroke="var(--cream-contrast)" strokeWidth="1.1" />
          {/* Calibration orbital ring around top corner */}
          <circle
            cx="116"
            cy="242"
            r="74"
            stroke="var(--green-terminal)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          {/* Pixel 4-point star */}
          <rect x="52" y="96" width="6" height="6" fill="var(--cream-contrast)" />
          <rect x="46" y="102" width="6" height="6" fill="var(--cream-contrast)" />
          <rect x="58" y="102" width="6" height="6" fill="var(--cream-contrast)" />
          <rect x="52" y="108" width="6" height="6" fill="var(--cream-contrast)" />
        </svg>

        {/* Bottom-Left: Cropped Terminal / Pixel Register Array */}
        <svg
          viewBox="0 0 360 220"
          fill="none"
          className="absolute -left-10 bottom-2 w-[210px] sm:w-[300px] lg:w-[360px] rotate-3 opacity-[0.055] sm:opacity-[0.07]"
        >
          {/* Terminal prompt >_ vector */}
          <path d="M44 46L82 76L44 106" stroke="var(--green-terminal)" strokeWidth="3.5" />
          <rect x="96" y="98" width="44" height="8" fill="var(--cream-contrast)" />
          {/* Memory block stack lines */}
          <rect x="42" y="136" width="210" height="24" stroke="var(--green-secondary)" strokeWidth="1.3" />
          <rect x="42" y="168" width="154" height="24" stroke="var(--green-terminal)" strokeWidth="1.1" strokeDasharray="5 4" />
          <rect x="206" y="168" width="46" height="24" stroke="var(--cream-contrast)" strokeWidth="1.1" />
          {/* Pixel dots */}
          <rect x="276" y="64" width="6" height="6" fill="var(--green-terminal)" />
          <rect x="292" y="80" width="6" height="6" fill="var(--cream-contrast)" />
          <rect x="308" y="64" width="6" height="6" fill="var(--green-terminal)" />
        </svg>
      </motion.div>

      {/* Layer B: Geometric Grids, Pixel Stars, Terminal Symbols & Fine Traces */}
      <motion.div
        style={{ y: reverseParallaxY }}
        className="absolute inset-0 will-change-transform"
      >
        {/* Top-Center Subtle Bracket Motif & Dotted Engineering Matrix */}
        <svg
          viewBox="0 0 320 140"
          fill="none"
          className="hidden md:block absolute left-[42%] top-6 w-[250px] lg:w-[300px] -translate-x-1/2 -rotate-2 opacity-[0.065]"
        >
          {/* Large thin { } braces */}
          <path
            d="M84 22C74 22 70 28 70 38V56C70 64 64 68 56 70C64 72 70 76 70 84V102C70 112 74 118 84 118"
            stroke="var(--cream-contrast)"
            strokeWidth="1.8"
          />
          <path
            d="M178 22C188 22 192 28 192 38V56C192 64 198 68 206 70C198 72 192 76 192 84V102C192 112 188 118 178 118"
            stroke="var(--green-terminal)"
            strokeWidth="1.8"
          />
          {/* Inner pixel bar ticks */}
          <rect x="104" y="54" width="54" height="4" fill="var(--green-terminal)" />
          <rect x="114" y="68" width="34" height="4" fill="var(--cream-contrast)" />
          <rect x="104" y="82" width="44" height="4" fill="var(--green-secondary)" />
          {/* Registration crosshair */}
          <path d="M256 36V60M244 48H268" stroke="var(--green-terminal)" strokeWidth="1.3" />
          <circle cx="256" cy="48" r="14" stroke="var(--green-secondary)" strokeWidth="1" strokeDasharray="3 3" />
        </svg>

        {/* Bottom-Right: Stepped Circuit Bus, Isometric Logic Cube & Pixel Stars */}
        <svg
          viewBox="0 0 440 240"
          fill="none"
          className="hidden md:block absolute right-2 bottom-2 w-[320px] lg:w-[420px] -rotate-3 opacity-[0.08]"
        >
          {/* Stepped PCB traces converging from bottom-right */}
          <path
            d="M420 206H306L266 166H188M420 184H324L284 144H224M420 162H344L312 130H264M132 224V174L168 138"
            stroke="var(--green-terminal)"
            strokeWidth="1.4"
          />
          <circle cx="188" cy="166" r="4.5" stroke="var(--cream-contrast)" strokeWidth="1.4" />
          <circle cx="224" cy="144" r="4" stroke="var(--green-terminal)" strokeWidth="1.4" />
          <circle cx="264" cy="130" r="4" stroke="var(--green-terminal)" strokeWidth="1.4" />

          {/* Isometric wireframe cube */}
          <path
            d="M116 44L154 66V110L116 132L78 110V66L116 44Z"
            stroke="var(--cream-contrast)"
            strokeWidth="1.2"
          />
          <path d="M78 66L116 88L154 66M116 88V132" stroke="var(--green-terminal)" strokeWidth="1.1" />

          {/* Sparse dotted coordinate matrix */}
          {[0, 1, 2, 3, 4].map((row) =>
            [0, 1, 2, 3, 4].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={308 + col * 18}
                y={34 + row * 18}
                width="3"
                height="3"
                fill={(row + col) % 3 === 0 ? 'var(--cream-contrast)' : 'var(--green-terminal)'}
              />
            )),
          )}
        </svg>

        {/* Sparse Ambient Pixel Sparkles / Crosshairs (Desktop + Subtle Mobile Corners) */}
        <svg
          viewBox="0 0 1200 760"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full opacity-[0.09]"
        >
          {/* Left-top pixel star */}
          <rect x="86" y="138" width="5" height="5" fill="var(--cream-contrast)" />
          <rect x="81" y="143" width="5" height="5" fill="var(--green-terminal)" />
          <rect x="91" y="143" width="5" height="5" fill="var(--green-terminal)" />
          <rect x="86" y="148" width="5" height="5" fill="var(--cream-contrast)" />

          {/* Upper-mid crosshair */}
          <path d="M560 92V108M552 100H568" stroke="var(--cream-contrast)" strokeWidth="1.4" />

          {/* Right-edge pixel sparkle */}
          <rect x="1118" y="346" width="5" height="5" fill="var(--green-terminal)" />
          <rect x="1113" y="351" width="5" height="5" fill="var(--cream-contrast)" />
          <rect x="1123" y="351" width="5" height="5" fill="var(--cream-contrast)" />
          <rect x="1118" y="356" width="5" height="5" fill="var(--green-terminal)" />

          {/* Lower-mid tiny pixel diamonds */}
          <rect x="524" y="652" width="6" height="6" fill="var(--green-terminal)" />
          <rect x="540" y="668" width="4" height="4" fill="var(--cream-contrast)" />
        </svg>
      </motion.div>
    </div>
  );
}
