import { useEffect, useState } from 'react';

export const PORTFOLIO_SECTION_IDS = [
  'hero',
  'about',
  'work',
  'research',
  'stack-map',
  'journey',
  'contact',
] as const;

export type PortfolioSectionId = (typeof PORTFOLIO_SECTION_IDS)[number];

/**
 * Tracks the currently active top-level section based on hash navigation
 * and IntersectionObserver viewport visibility.
 */
export function useActiveSection() {
  const [activeId, setActiveId] = useState<PortfolioSectionId>(() => {
    if (typeof window === 'undefined') return 'hero';
    const hash = window.location.hash.replace('#', '') as PortfolioSectionId;
    return PORTFOLIO_SECTION_IDS.includes(hash) ? hash : 'hero';
  });

  useEffect(() => {
    const elements = PORTFOLIO_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (elements.length === 0) return;

    const ratios = new Map<string, number>();

    const updateMostVisible = () => {
      let bestId: PortfolioSectionId | null = null;
      let bestRatio = 0;

      for (const id of PORTFOLIO_SECTION_IDS) {
        const r = ratios.get(id) ?? 0;
        if (r > bestRatio) {
          bestRatio = r;
          bestId = id;
        }
      }

      if (bestId && bestRatio > 0.12) {
        setActiveId(bestId);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }
        updateMostVisible();
      },
      {
        rootMargin: '-64px 0px -10% 0px',
        threshold: [0.15, 0.35, 0.55, 0.75],
      },
    );

    elements.forEach((el) => io.observe(el));

    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PortfolioSectionId;
      if (PORTFOLIO_SECTION_IDS.includes(hash)) {
        setActiveId(hash);
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => {
      io.disconnect();
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  const activeIndex = Math.max(0, PORTFOLIO_SECTION_IDS.indexOf(activeId));

  return { activeId, activeIndex, setActiveId };
}
