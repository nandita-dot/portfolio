import { motion, useInView } from 'framer-motion';
import { useMemo, useRef } from 'react';
import { usePointer } from '../context/PointerContext';
import { journeyItems } from '../data/journey';
import type { JourneyIconKey, JourneyItem } from '../data/types';

function PixelStationSprite({ icon }: { icon: JourneyIconKey }) {
  switch (icon) {
    case 'education':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-6 w-6" aria-hidden="true">
          <rect x="4" y="8" width="16" height="3" fill="#64D98B" />
          <rect x="8" y="5" width="8" height="3" fill="#64D98B" />
          <rect x="6" y="11" width="12" height="7" fill="#369C68" />
          <rect x="18" y="11" width="2" height="7" fill="#F1E8CF" />
        </svg>
      );
    case 'hackathon':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-6 w-6" aria-hidden="true">
          <rect x="6" y="4" width="12" height="9" fill="#F1C453" />
          <rect x="3" y="5" width="3" height="5" fill="#D9A441" />
          <rect x="18" y="5" width="3" height="5" fill="#D9A441" />
          <rect x="10" y="13" width="4" height="4" fill="#D9A441" />
          <rect x="7" y="17" width="10" height="3" fill="#64D98B" />
        </svg>
      );
    case 'shortlist':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-6 w-6" aria-hidden="true">
          <rect x="5" y="12" width="3" height="3" fill="#64D98B" />
          <rect x="8" y="15" width="3" height="3" fill="#64D98B" />
          <rect x="11" y="12" width="3" height="3" fill="#64D98B" />
          <rect x="14" y="9" width="3" height="3" fill="#F1E8CF" />
          <rect x="17" y="6" width="3" height="3" fill="#F1E8CF" />
        </svg>
      );
    case 'classroom':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-6 w-6" aria-hidden="true">
          <rect x="3" y="4" width="18" height="12" fill="#64D98B" />
          <rect x="5" y="6" width="14" height="8" fill="#0D1015" />
          <rect x="7" y="8" width="6" height="2" fill="#F1E8CF" />
          <rect x="10" y="16" width="4" height="2" fill="#369C68" />
          <rect x="7" y="18" width="10" height="2" fill="#64D98B" />
        </svg>
      );
    case 'analytics':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-6 w-6" aria-hidden="true">
          <rect x="4" y="4" width="2" height="16" fill="#929B9A" />
          <rect x="4" y="18" width="16" height="2" fill="#929B9A" />
          <rect x="8" y="13" width="3" height="5" fill="#369C68" />
          <rect x="12" y="9" width="3" height="9" fill="#64D98B" />
          <rect x="16" y="6" width="3" height="12" fill="#F1E8CF" />
        </svg>
      );
    case 'research':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-6 w-6" aria-hidden="true">
          <rect x="5" y="3" width="14" height="18" fill="#171C24" stroke="#F1E8CF" strokeWidth="1.5" />
          <rect x="8" y="7" width="8" height="2" fill="#64D98B" />
          <rect x="8" y="11" width="8" height="2" fill="#929B9A" />
          <rect x="8" y="15" width="5" height="2" fill="#64D98B" />
        </svg>
      );
    case 'ledger':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-6 w-6" aria-hidden="true">
          <rect x="4" y="5" width="7" height="6" fill="#64D98B" />
          <rect x="13" y="13" width="7" height="6" fill="#F1E8CF" />
          <rect x="11" y="7" width="4" height="2" fill="#369C68" />
          <rect x="15" y="7" width="2" height="6" fill="#369C68" />
        </svg>
      );
    case 'benchmark':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-6 w-6" aria-hidden="true">
          <rect x="4" y="10" width="3" height="4" fill="#64D98B" />
          <rect x="7" y="7" width="3" height="3" fill="#64D98B" />
          <rect x="7" y="14" width="3" height="3" fill="#64D98B" />
          <rect x="17" y="10" width="3" height="4" fill="#F1E8CF" />
          <rect x="14" y="7" width="3" height="3" fill="#F1E8CF" />
          <rect x="14" y="14" width="3" height="3" fill="#F1E8CF" />
        </svg>
      );
    case 'leadership':
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-6 w-6" aria-hidden="true">
          <rect x="10" y="4" width="4" height="4" fill="#64D98B" />
          <rect x="8" y="9" width="8" height="4" fill="#369C68" />
          <rect x="4" y="15" width="4" height="4" fill="#F1E8CF" />
          <rect x="16" y="15" width="4" height="4" fill="#F1E8CF" />
        </svg>
      );
    case 'cloud':
    default:
      return (
        <svg viewBox="0 0 24 24" shapeRendering="crispEdges" className="h-6 w-6" aria-hidden="true">
          <rect x="7" y="8" width="8" height="4" fill="#F1E8CF" />
          <rect x="4" y="11" width="16" height="6" fill="#64D98B" />
        </svg>
      );
  }
}

function ProgressionStationCard({ item }: { item: JourneyItem }) {
  return (
    <div
      className={`rounded-[10px] border bg-[#171C24] p-4 transition-colors hover:border-[#64D98B] ${
        item.isDashed ? 'border-dashed border-[#F1E8CF]/55' : 'border-[#2A333E]'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[#2A333E] bg-[#0D1015]">
            <PixelStationSprite icon={item.icon} />
          </span>
          <div>
            <span className="font-pixel block text-[10px] text-[#64D98B]">
              LV.{item.number}
            </span>
            <span className="font-mono-code text-[11px] text-[#929B9A]">{item.stage}</span>
          </div>
        </div>
        {item.period && (
          <span className="font-mono-code shrink-0 whitespace-nowrap rounded-[4px] border border-[#2A333E] bg-[#0D1015] px-2 py-0.5 text-[11px] font-semibold text-[#F1E8CF]">
            {item.period}
          </span>
        )}
      </div>

      <h3 className="mt-3 text-sm font-bold leading-snug text-[#F1E8CF] sm:text-base">
        {item.title}
      </h3>
      <p className="mt-1.5 text-xs leading-relaxed text-[#929B9A]">{item.detail}</p>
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

  // 3 serpentine rows of 4 stations for Desktop (lg+)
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
      className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="dotted-green-divider mb-14" aria-hidden="true" />

      <div ref={mapRef}>
        <div className="max-w-2xl">
          <div className="mb-2 flex items-center gap-3">
            <span className="font-pixel text-sm text-[#64D98B] sm:text-base">
              &gt; PROGRESSION_MAP
            </span>
            <span className="font-mono-code text-xs text-[#929B9A]">// milestones_route</span>
          </div>
          <h2 id="journey-heading" className="text-section-title font-bold text-[#F1E8CF]">
            Developer progression map
          </h2>
          <p className="mt-3 text-base text-[#929B9A]">
            A winding progression route from university foundations and hackathons to classroom software deployment, research submissions, leadership, and active systems engineering.
          </p>
        </div>

        {/* DESKTOP (lg+): Stepped Pixel-Inspired Winding Route */}
        <div className="mt-14 hidden space-y-10 lg:block">
          {desktopRows.map((row, rowIdx) => (
            <div key={rowIdx} className="relative px-12">
              {/* Horizontal Retro Game Stepped Route SVG */}
              <div className="relative h-14">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1000 56"
                  preserveAspectRatio="none"
                  className="pointer-events-none h-full w-full"
                >
                  <path
                    d="M 0 28 H 180 L 210 14 H 420 L 450 42 H 680 L 710 14 H 900 L 930 28 H 1000"
                    fill="none"
                    stroke="#2A333E"
                    strokeWidth="3"
                    strokeDasharray="6 6"
                  />
                  <motion.path
                    d={
                      row.direction === 'ltr'
                        ? 'M 0 28 H 180 L 210 14 H 420 L 450 42 H 680 L 710 14 H 900 L 930 28 H 1000'
                        : 'M 1000 28 H 930 L 900 14 H 710 L 680 42 H 450 L 420 14 H 210 L 180 28 H 0'
                    }
                    fill="none"
                    stroke="#64D98B"
                    strokeWidth="3"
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

              {/* Seamless Pixel Stepped U-Turn Connector */}
              {rowIdx < desktopRows.length - 1 && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 48 100"
                  preserveAspectRatio="none"
                  className={`pointer-events-none absolute top-[28px] bottom-[-68px] w-12 ${
                    row.direction === 'ltr' ? 'right-0' : 'left-0'
                  }`}
                >
                  <path
                    d={
                      row.direction === 'ltr'
                        ? 'M 0 0 H 38 V 100 H 0'
                        : 'M 48 0 H 10 V 100 H 48'
                    }
                    fill="none"
                    stroke="#64D98B"
                    strokeOpacity="0.85"
                    strokeWidth="2.8"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              )}

              {/* 4 Milestone Stations connected onto the stepped path */}
              <div className="relative z-10 -mt-9 grid grid-cols-4 gap-6">
                {row.items.map((item, colIdx) => {
                  const staggerDown = (rowIdx + colIdx) % 2 === 1;
                  return (
                    <div key={item.id} className="flex flex-col">
                      <div aria-hidden="true" className="mx-auto flex flex-col items-center">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-[3px] border-2 ${
                            item.isDashed
                              ? 'border-dashed border-[#F1E8CF] bg-[#0D1015]'
                              : 'border-[#64D98B] bg-[#171C24]'
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-[1px] ${
                              item.isDashed ? 'bg-[#F1E8CF]' : 'bg-[#64D98B]'
                            }`}
                          />
                        </span>
                        <span
                          className={`w-[2px] bg-[#369C68] ${
                            staggerDown ? 'h-11' : 'h-4'
                          }`}
                        />
                      </div>
                      <ProgressionStationCard item={item} />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* TABLET (md only): Zigzag Route */}
        <div className="mt-12 hidden space-y-8 md:block lg:hidden">
          {tabletPairs.map((pair, pairIdx) => (
            <div key={pairIdx} className="relative">
              <svg
                aria-hidden="true"
                viewBox="0 0 680 40"
                preserveAspectRatio="none"
                className="pointer-events-none h-9 w-full"
              >
                <path
                  d="M 140 20 H 310 L 370 30 H 540"
                  fill="none"
                  stroke="#64D98B"
                  strokeOpacity="0.75"
                  strokeWidth="2.5"
                />
              </svg>
              <div className="grid grid-cols-2 gap-6">
                {pair.map((item, idx) => (
                  <div key={item.id} className={idx === 1 ? 'pt-6' : ''}>
                    <ProgressionStationCard item={item} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* MOBILE (< md): Vertical Connected Pixel Route */}
        <div className="relative mt-10 pl-12 md:hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 48 1200"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-4 left-0 top-4 h-[calc(100%-2rem)] w-10"
          >
            <path
              d="M 20 0 V 140 L 34 170 V 320 L 10 350 V 500 L 34 530 V 680 L 10 710 V 860 L 34 890 V 1040 L 20 1070 V 1200"
              fill="none"
              stroke="#2A333E"
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />
            <motion.path
              d="M 20 0 V 140 L 34 170 V 320 L 10 350 V 500 L 34 530 V 680 L 10 710 V 860 L 34 890 V 1040 L 20 1070 V 1200"
              fill="none"
              stroke="#64D98B"
              strokeWidth="2.8"
              pathLength={100}
              strokeDasharray="100"
              initial={{ strokeDashoffset: prefersReducedMotion ? 0 : 100 }}
              animate={{ strokeDashoffset: drawProgress ? 0 : 100 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          <ol className="space-y-6">
            {visibleJourney.map((item) => (
              <li key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[35px] top-5 flex h-5 w-5 items-center justify-center rounded-[3px] border-2 ${
                    item.isDashed
                      ? 'border-dashed border-[#F1E8CF] bg-[#0D1015]'
                      : 'border-[#64D98B] bg-[#171C24]'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-[1px] ${
                      item.isDashed ? 'bg-[#F1E8CF]' : 'bg-[#64D98B]'
                    }`}
                  />
                </span>
                <ProgressionStationCard item={item} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
