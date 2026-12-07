import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { FullScreenArrivalStage } from './components/FullScreenArrivalStage';
import { Hero } from './components/Hero';
import { JourneySection } from './components/JourneySection';
import { Navbar } from './components/Navbar';
import { PixelSkyScene } from './components/PixelSkyScene';
import { ResearchSection } from './components/ResearchSection';
import { RollingBallTrack } from './components/RollingBallTrack';
import { ScrollSceneLayer } from './components/ScrollSceneLayer';
import { StackMapSection } from './components/StackMapSection';
import { WorkSection } from './components/WorkSection';
import { PointerProvider, usePointer } from './context/PointerContext';
import type { PortfolioItem, ProjectCategory } from './data/types';
import {
  PORTFOLIO_SECTION_IDS,
  useActiveSection,
  type PortfolioSectionId,
} from './hooks/useActiveSection';
import { useScreenMode } from './hooks/useScreenMode';
import { useSoundToggle } from './hooks/useSoundToggle';
import { useTheme } from './hooks/useTheme';

const ProjectDetailModal = lazy(() =>
  import('./components/ProjectDetailModal').then((m) => ({
    default: m.ProjectDetailModal,
  })),
);

const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({
    default: m.CommandPalette,
  })),
);

const ARRIVAL_STORAGE_KEY = 'nn-arrival-played';

function hasPlayedArrival(): boolean {
  try {
    return window.sessionStorage.getItem(ARRIVAL_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markArrivalPlayed() {
  try {
    window.sessionStorage.setItem(ARRIVAL_STORAGE_KEY, '1');
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function PortfolioShell() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Software');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [highlightedProjectId, setHighlightedProjectId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteHasLoaded, setPaletteHasLoaded] = useState(false);
  const { prefersReducedMotion } = usePointer();
  const isScreenMode = useScreenMode();
  const { activeId, activeIndex, setActiveId } = useActiveSection();
  const { theme, setTheme } = useTheme();
  const { soundEnabled, toggleSound, playJumpTone } = useSoundToggle(prefersReducedMotion);
  const [arrivalReplaySignal, setArrivalReplaySignal] = useState(0);
  const [introState, setIntroState] = useState<'playing' | 'docking' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    if (prefersReducedMotion || hasPlayedArrival()) return 'done';
    return 'playing';
  });
  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;

  useEffect(() => {
    if (prefersReducedMotion) {
      setIntroState('done');
    }
  }, [prefersReducedMotion]);

  const handleDockStart = useCallback(() => {
    setIntroState((prev) => (prev === 'playing' ? 'docking' : prev));
  }, []);

  const handleArrivalComplete = useCallback(() => {
    markArrivalPlayed();
    setIntroState('done');
  }, []);

  // Placeholder extension hook for an upcoming section transition (no visual behavior attached yet)
  const onSectionJump = (_from: PortfolioSectionId, _to: PortfolioSectionId) => {};

  const performSectionJump = (
    targetId: PortfolioSectionId,
    options?: { updateHash?: boolean; scrollEl?: HTMLElement | null },
  ) => {
    const { updateHash = true, scrollEl = null } = options ?? {};
    const targetEl = scrollEl ?? document.getElementById(targetId);
    const fromId = activeIdRef.current;

    const fromIdx = PORTFOLIO_SECTION_IDS.indexOf(fromId);
    const toIdx = PORTFOLIO_SECTION_IDS.indexOf(targetId);
    const jumpDistance =
      fromIdx !== -1 && toIdx !== -1 ? Math.abs(toIdx - fromIdx) : 0;

    onSectionJump(fromId, targetId);
    setActiveId(targetId);
    if (updateHash && window.location.hash !== `#${targetId}`) {
      window.history.pushState(null, '', `#${targetId}`);
    }

    targetEl?.scrollIntoView({
      behavior: prefersReducedMotion
        ? 'auto'
        : jumpDistance === 1
          ? 'smooth'
          : 'instant',
      block: 'start',
    });
    if (!prefersReducedMotion) {
      playJumpTone();
    }
  };

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PortfolioSectionId;
      if (PORTFOLIO_SECTION_IDS.includes(hash)) {
        performSectionJump(hash, { updateHash: false });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!highlightedProjectId) return;
    const timer = window.setTimeout(() => setHighlightedProjectId(null), 2600);
    return () => window.clearTimeout(timer);
  }, [highlightedProjectId]);

  // Align deep-linked hash URLs (e.g. /#research) after React mounts and fonts settle
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    let cancelled = false;

    const align = () => {
      if (cancelled) return;
      const target = document.getElementById(hash);
      if (!target) return;
      requestAnimationFrame(() => {
        if (!cancelled) {
          target.scrollIntoView({ behavior: 'instant', block: 'start' });
        }
      });
    };

    align();
    if (document.fonts?.ready) {
      document.fonts.ready.then(align);
    }

    return () => {
      cancelled = true;
    };
  }, []);

  // Terminal Command Palette global shortcut: Ctrl/Cmd+K or ?
  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inForm = Boolean(
        target?.closest('input, textarea, select, [contenteditable="true"]'),
      );

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteHasLoaded(true);
        setPaletteOpen((prev) => !prev);
        return;
      }

      if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key === '?' && !inForm && !selectedProject) {
        e.preventDefault();
        setPaletteHasLoaded(true);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [selectedProject]);

  // Keyboard slide navigation (PageDown/PageUp/Space/ArrowUp/ArrowDown) in Screen Mode
  useEffect(() => {
    if (!isScreenMode || selectedProject || paletteOpen || introState !== 'done') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;

      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;

      let step: number | 'home' | 'end' | null = null;
      if (e.key === 'PageDown' || e.key === 'ArrowDown') step = 1;
      else if (e.key === 'PageUp' || e.key === 'ArrowUp') step = -1;
      else if (e.key === ' ') {
        if (target?.closest('a, button, [role="button"], [role="tab"]')) return;
        step = e.shiftKey ? -1 : 1;
      } else if (e.key === 'Home' && !target?.closest('[role="tablist"]')) {
        step = 'home';
      } else if (e.key === 'End' && !target?.closest('[role="tablist"]')) {
        step = 'end';
      }

      if (step === null) return;

      const sections = PORTFOLIO_SECTION_IDS.map((id) => document.getElementById(id)).filter(
        (el): el is HTMLElement => Boolean(el),
      );
      if (sections.length === 0) return;

      // Determine current snapped slide by distance from navbar bottom (~64px)
      let currentIdx = 0;
      let bestDist = Infinity;
      sections.forEach((sec, idx) => {
        const d = Math.abs(sec.getBoundingClientRect().top - 64);
        if (d < bestDist) {
          bestDist = d;
          currentIdx = idx;
        }
      });

      const nextIdx =
        step === 'home'
          ? 0
          : step === 'end'
            ? sections.length - 1
            : Math.max(0, Math.min(sections.length - 1, currentIdx + step));

      e.preventDefault();
      const targetId = PORTFOLIO_SECTION_IDS[nextIdx];
      performSectionJump(targetId, { scrollEl: sections[nextIdx] });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [introState, isScreenMode, paletteOpen, prefersReducedMotion, selectedProject]);

  const jumpToSection = (id: PortfolioSectionId) => {
    performSectionJump(id);
  };

  const handleReplayIntro = () => {
    if (prefersReducedMotion) return;
    if (activeIdRef.current !== 'hero') {
      performSectionJump('hero');
    } else {
      document.getElementById('hero')?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
    setArrivalReplaySignal((n) => n + 1);
    setIntroState('playing');
  };

  const handleHeroNodeSelect = (item: PortfolioItem) => {
    setActiveCategory(item.category);
    setHighlightedProjectId(item.id);
    requestAnimationFrame(() => {
      const target = isScreenMode
        ? document.getElementById('work')
        : (document.getElementById(`project-card-${item.id}`) ?? document.getElementById('work'));
      performSectionJump('work', { scrollEl: target });
    });
  };

  return (
    <div className="relative min-h-[100svh] bg-charcoal text-ink">
      <a
        href="#main-content"
        className="font-mono-code sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded-[8px] focus:bg-accent-fill focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-accent-fg"
      >
        Skip to main content
      </a>

      {/* Cursor spotlight, Screen Mode parallax screenplay (desktop) or subtle sky backdrop (mobile) */}
      {isScreenMode ? (
        <ScrollSceneLayer
          theme={theme}
          activeIndex={activeIndex}
          hidden={introState !== 'done'}
        />
      ) : (
        <PixelSkyScene
          theme={theme}
          variant="backdrop"
          prefersReducedMotion={prefersReducedMotion}
        />
      )}
      <div className="spotlight-backdrop" aria-hidden="true" />
      <div className="spotlight-grid" aria-hidden="true" />

      <CustomCursor />
      <FullScreenArrivalStage
        active={introState !== 'done'}
        isScreenMode={isScreenMode}
        theme={theme}
        prefersReducedMotion={prefersReducedMotion}
        onDockStart={handleDockStart}
        onComplete={handleArrivalComplete}
      />
      <Navbar
        activeId={activeId}
        onSelectSection={(id) => performSectionJump(id)}
        theme={theme}
        onThemeChange={setTheme}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
      />

      <main id="main-content" tabIndex={-1} className="relative z-10 outline-none">
        <Hero
          theme={theme}
          onSelectProject={handleHeroNodeSelect}
          introState={introState}
          replaySignal={arrivalReplaySignal}
          onReplayIntro={handleReplayIntro}
        />

        <AboutSection />

        <WorkSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          highlightedProjectId={highlightedProjectId}
          onSelectProject={setSelectedProject}
        />

        <ResearchSection onSelectProject={setSelectedProject} />

        <StackMapSection />

        <JourneySection />

        <ContactSection />
      </main>

      <RollingBallTrack activeIndex={activeIndex} hidden={introState !== 'done'} />

      <Suspense fallback={null}>
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </Suspense>

      {paletteHasLoaded && (
        <Suspense fallback={null}>
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onJumpSection={jumpToSection}
            onSelectProject={setSelectedProject}
            onReplayIntro={handleReplayIntro}
          />
        </Suspense>
      )}
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PointerProvider>
        <PortfolioShell />
      </PointerProvider>
    </MotionConfig>
  );
}

export default App;
