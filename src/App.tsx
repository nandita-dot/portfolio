import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { Hero } from './components/Hero';
import { JourneySection } from './components/JourneySection';
import { Navbar } from './components/Navbar';
import { ResearchSection } from './components/ResearchSection';
import { StackMapSection } from './components/StackMapSection';
import { WorkSection } from './components/WorkSection';
import { PointerProvider } from './context/PointerContext';
import type { PortfolioItem, ProjectCategory } from './data/types';

const ProjectDetailModal = lazy(() =>
  import('./components/ProjectDetailModal').then((m) => ({
    default: m.ProjectDetailModal,
  })),
);

function PortfolioShell() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Software');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [highlightedProjectId, setHighlightedProjectId] = useState<string | null>(null);

  useEffect(() => {
    if (!highlightedProjectId) return;
    const timer = window.setTimeout(() => setHighlightedProjectId(null), 2600);
    return () => window.clearTimeout(timer);
  }, [highlightedProjectId]);

  const handleHeroNodeSelect = (item: PortfolioItem) => {
    setActiveCategory(item.category);
    setHighlightedProjectId(item.id);

    requestAnimationFrame(() => {
      const cardEl = document.getElementById(`project-card-${item.id}`);
      const target = cardEl ?? document.getElementById('work');
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  return (
    <div className="relative min-h-[100svh] bg-[#0D1015] text-[#E7E9E8]">
      <a
        href="#main-content"
        className="font-mono-code sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded-[8px] focus:bg-[#64D98B] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-[#0D1015]"
      >
        Skip to main content
      </a>

      {/* Cursor spotlight & terminal grid texture */}
      <div className="spotlight-backdrop" aria-hidden="true" />
      <div className="spotlight-grid" aria-hidden="true" />

      <CustomCursor />
      <Navbar />

      <main id="main-content" tabIndex={-1} className="outline-none">
        <Hero onSelectProject={handleHeroNodeSelect} />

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

      <Suspense fallback={null}>
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </Suspense>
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
