import { motion, useInView } from 'framer-motion';
import { useMemo, useRef } from 'react';
import { usePointer } from '../context/PointerContext';
import { journeyItems } from '../data/journey';
import type { JourneyIconKey, JourneyItem } from '../data/types';

function MilestoneEmblem({ icon }: { icon: JourneyIconKey }) {
  switch (icon) {
    case 'education':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#8B7CFF]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 12l12-5 12 5-12 5-12-5z" />
          <path d="M9 14.5v6c0 1.8 3.1 3.3 7 3.3s7-1.5 7-3.3v-6" />
        </svg>
      );
    case 'hackathon':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#FFB86B]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M10 6h12v6a6 6 0 0 1-12 0V6z" />
          <path d="M10 8H6v2.5A3.5 3.5 0 0 0 9.5 14M22 8h4v2.5A3.5 3.5 0 0 1 22.5 14M16 18v7M11 25h10" strokeLinecap="round" />
        </svg>
      );
    case 'shortlist':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#8B7CFF]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="16" cy="16" r="10" strokeDasharray="3 3" />
          <path d="M11 16l3.5 3.5L21.5 12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'classroom':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#FFB86B]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="4" y="6" width="24" height="16" rx="3" />
          <path d="M10 26h12M16 22v4M9 12h6M9 16h10" strokeLinecap="round" />
        </svg>
      );
    case 'analytics':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#8B7CFF]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M6 25V7M6 25h20M10 20l4-6 5 3 6-8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'research':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#8B7CFF]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="7" y="4" width="18" height="24" rx="3" />
          <path d="M11 11h10M11 16h10M11 21h6" strokeLinecap="round" />
        </svg>
      );
    case 'ledger':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#FFB86B]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="5" y="6" width="9" height="8" rx="2" />
          <rect x="18" y="18" width="9" height="8" rx="2" />
          <path d="M14 10h6v8" strokeLinecap="round" strokeDasharray="3 2" />
        </svg>
      );
    case 'benchmark':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#8B7CFF]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M10 11l-5 5 5 5M22 11l5 5-5 5M18 8l-4 16" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'leadership':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#8B7CFF]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="16" cy="9" r="3.5" />
          <circle cx="8" cy="13" r="2.5" />
          <circle cx="24" cy="13" r="2.5" />
          <path d="M5 25c0-3.2 2.5-5 5.5-5M21.5 20c3 0 5.5 1.8 5.5 5M10.5 25c0-3.2 2.4-5.5 5.5-5.5s5.5 2.3 5.5 5.5" strokeLinecap="round" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#FFB86B]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M9 24h14a5 5 0 0 0 .7-9.95A7 7 0 0 0 9.4 11.5 4.5 4.5 0 0 0 9 24z" />
        </svg>
      );
    case 'future':
    default:
      return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#FFB86B]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="16" cy="16" r="10" strokeDasharray="4 3" />
          <circle cx="16" cy="16" r="3" fill="currentColor" />
        </svg>
      );
  }
}

function EditorialMilestone({ item }: { item: JourneyItem }) {
  return (
    <div
      className={`border-l-2 pl-4 ${
        item.isDashed ? 'border-dashed border-[#FFB86B]/70' : 'border-[#8B7CFF]/60'
      }`}
    >
      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#2A3052] bg-[#0B0E1B]">
          <MilestoneEmblem icon={item.icon} />
        </span>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#8B7CFF]">{item.number}</span>
            <span className="text-[11px] font-medium text-[#9AA1C4]">{item.stage}</span>
          </div>
          {item.period && (
            <span className="block text-sm font-bold text-[#FFB86B]">{item.period}</span>
          )}
        </div>
      </div>

      <h3 className="mt-3 text-base font-bold leading-snug text-[#E8EAF6]">
        {item.title}
      </h3>
      <p className="mt-1.5 text-xs leading-relaxed text-[#9AA1C4] sm:text-sm">
        {item.detail}
      </p>
    </div>
  );
}

export function JourneySection() {
  const { prefersReducedMotion } = usePointer();
  const mapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(mapRef, { once: true, amount: 0.05 });

  const visibleJourney = useMemo(
    () => journeyItems.filter((item) => item.visibility === 'public'),
    [],
  );

  // 3 serpentine rows of 4 stops for Desktop (lg+)
  const desktopRows = useMemo(() => {
    const r1 = visibleJourney.slice(0, 4); // L -> R
    const r2 = visibleJourney.slice(4, 8).reverse(); // R -> L
    const r3 = visibleJourney.slice(8, 12); // L -> R
    return [
      { items: r1, direction: 'ltr' as const },
      { items: r2, direction: 'rtl' as const },
      { items: r3, direction: 'ltr' as const },
    ];
  }, [visibleJourney]);

  // Pairs for Tablet (md) zigzag
  const tabletPairs = useMemo(() => {
    const pairs: JourneyItem[][] = [];
    for (let i = 0; i < visibleJourney.length; i += 2) {
      pairs.push(visibleJourney.slice(i, i + 2));
    }
    return pairs;
  }, [visibleJourney]);

  const drawProgress = prefersReducedMotion || inView ? 1 : 0;

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative z-10 overflow-hidden border-t border-[#2A3052]/70 py-24 sm:py-32"
    >
      {/* Oversized architectural watermark typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-10 hidden select-none text-[clamp(6rem,14vw,13rem)] font-bold leading-none tracking-tighter text-transparent lg:block"
        style={{
          fontFamily: 'var(--font-display)',
          WebkitTextStroke: '1px rgba(139, 124, 255, 0.14)',
        }}
      >
        Journey
      </div>

      <div ref={mapRef} className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative max-w-2xl">
          <p className="text-sm font-medium text-[#8B7CFF]">Chronological route</p>
          <h2
            id="journey-heading"
            className="mt-2 text-[clamp(2.25rem,4.6vw,4rem)] font-bold leading-[1.06] tracking-tight text-[#E8EAF6]"
          >
            Engineering journey map
          </h2>
          <p className="mt-3 text-base text-[#9AA1C4]">
            A winding progression from classroom foundations and hackathons to deployed software, submitted research, leadership, and ongoing distributed-systems work.
          </p>
        </div>

        {/* DESKTOP (lg+): Continuous Winding Serpentine Route (NO uniform card boxes) */}
        <div className="mt-16 hidden space-y-12 lg:block">
          {desktopRows.map((row, rowIdx) => (
            <div key={rowIdx} className="relative px-12">
              {/* Horizontal Winding Track SVG centered at y=28 inside h-14 */}
              <div className="relative h-14">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1000 56"
                  preserveAspectRatio="none"
                  className="pointer-events-none h-full w-full"
                >
                  <path
                    d="M 0 28 C 125 6, 250 50, 375 28 C 500 6, 625 50, 750 28 C 875 6, 940 36, 1000 28"
                    fill="none"
                    stroke="#2A3052"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                  />
                  <motion.path
                    d={
                      row.direction === 'ltr'
                        ? 'M 0 28 C 125 6, 250 50, 375 28 C 500 6, 625 50, 750 28 C 875 6, 940 36, 1000 28'
                        : 'M 1000 28 C 940 36, 875 6, 750 28 C 625 50, 500 6, 375 28 C 250 50, 125 6, 0 28'
                    }
                    fill="none"
                    stroke="#8B7CFF"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray="100"
                    initial={{ strokeDashoffset: prefersReducedMotion ? 0 : 100 }}
                    animate={{ strokeDashoffset: drawProgress ? 0 : 100 }}
                    transition={{
                      duration: 0.65,
                      delay: prefersReducedMotion ? 0 : rowIdx * 0.15,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </svg>
              </div>

              {/* Seamless U-turn SVG connecting end of this track directly into next row's track */}
              {rowIdx < desktopRows.length - 1 && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 48 100"
                  preserveAspectRatio="none"
                  className={`pointer-events-none absolute top-[28px] bottom-[-76px] w-12 ${
                    row.direction === 'ltr' ? 'right-0' : 'left-0'
                  }`}
                >
                  <path
                    d={
                      row.direction === 'ltr'
                        ? 'M 0 0 C 46 0, 46 100, 0 100'
                        : 'M 48 0 C 2 0, 2 100, 48 100'
                    }
                    fill="none"
                    stroke="#8B7CFF"
                    strokeOpacity="0.8"
                    strokeWidth="2.5"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              )}

              {/* 4 Milestone Stops anchored directly onto the horizontal winding road */}
              <div className="relative z-10 -mt-9 grid grid-cols-4 gap-7">
                {row.items.map((item, colIdx) => {
                  const staggerDown = (rowIdx + colIdx) % 2 === 1;
                  return (
                    <div key={item.id} className="flex flex-col">
                      <div aria-hidden="true" className="mx-auto flex flex-col items-center">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                            item.isDashed
                              ? 'border-dashed border-[#FFB86B] bg-[#0F1222]'
                              : 'border-[#8B7CFF] bg-[#171B33]'
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full ${
                              item.isDashed ? 'bg-[#FFB86B]' : 'bg-[#E8EAF6]'
                            }`}
                          />
                        </span>
                        <span
                          className={`w-[2px] bg-[#8B7CFF]/45 ${
                            staggerDown ? 'h-12' : 'h-5'
                          }`}
                        />
                      </div>

                      <EditorialMilestone item={item} />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* TABLET (md only): Compact 2-Column Zigzag Route */}
        <div className="mt-12 hidden space-y-10 md:block lg:hidden">
          {tabletPairs.map((pair, pairIdx) => (
            <div key={pairIdx} className="relative">
              <svg
                aria-hidden="true"
                viewBox="0 0 680 42"
                preserveAspectRatio="none"
                className="pointer-events-none h-10 w-full"
              >
                <path
                  d="M 140 22 C 260 2, 420 40, 540 22"
                  fill="none"
                  stroke="#8B7CFF"
                  strokeOpacity="0.75"
                  strokeWidth="2.2"
                  strokeDasharray="5 4"
                />
              </svg>
              <div className="grid grid-cols-2 gap-8">
                {pair.map((item, idx) => (
                  <div key={item.id} className={idx === 1 ? 'pt-6' : ''}>
                    <EditorialMilestone item={item} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* MOBILE (< md): Winding S-Curve Route on Left with Milestones Alongside */}
        <div className="relative mt-12 pl-14 md:hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 52 1200"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-4 left-0 top-4 h-[calc(100%-2rem)] w-12"
          >
            <path
              d="M 26 0 C 48 60, 4 120, 26 180 C 48 240, 4 300, 26 360 C 48 420, 4 480, 26 540 C 48 600, 4 660, 26 720 C 48 780, 4 840, 26 900 C 48 960, 4 1020, 26 1080 C 48 1140, 26 1180, 26 1200"
              fill="none"
              stroke="#2A3052"
              strokeWidth="2.2"
              strokeDasharray="4 4"
            />
            <motion.path
              d="M 26 0 C 48 60, 4 120, 26 180 C 48 240, 4 300, 26 360 C 48 420, 4 480, 26 540 C 48 600, 4 660, 26 720 C 48 780, 4 840, 26 900 C 48 960, 4 1020, 26 1080 C 48 1140, 26 1180, 26 1200"
              fill="none"
              stroke="#8B7CFF"
              strokeWidth="2.6"
              pathLength={100}
              strokeDasharray="100"
              initial={{ strokeDashoffset: prefersReducedMotion ? 0 : 100 }}
              animate={{ strokeDashoffset: drawProgress ? 0 : 100 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          <ol className="space-y-8">
            {visibleJourney.map((item) => (
              <li key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[40px] top-4 flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                    item.isDashed
                      ? 'border-dashed border-[#FFB86B] bg-[#0F1222]'
                      : 'border-[#8B7CFF] bg-[#171B33]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      item.isDashed ? 'bg-[#FFB86B]' : 'bg-[#E8EAF6]'
                    }`}
                  />
                </span>
                <EditorialMilestone item={item} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
