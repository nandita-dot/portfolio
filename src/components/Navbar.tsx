import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import type { PortfolioSectionId } from '../hooks/useActiveSection';
import { Magnetic } from './Magnetic';

const NAV_ITEMS: Array<{ id: PortfolioSectionId; label: string }> = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Quests' },
  { id: 'research', label: 'Research' },
  { id: 'stack-map', label: 'Toolkit' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeId: PortfolioSectionId;
  onSelectSection: (id: PortfolioSectionId) => void;
}

export function Navbar({ activeId, onSelectSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 box-border border-b border-[#2A333E] bg-[#0D1015]/78 backdrop-blur-sm">
      <div className="mx-auto flex h-[calc(var(--nav-height)-1px)] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#hero"
          onClick={() => onSelectSection('hero')}
          className="font-pixel inline-flex min-h-[44px] items-center gap-2 text-xs tracking-tight text-[#E7E9E8] transition-colors hover:text-[#64D98B] sm:text-sm"
        >
          <span className="text-[#64D98B]" aria-hidden="true">
            &gt;
          </span>
          <span>{profile.handle}</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Magnetic key={item.id} strength={3.5} radius={60}>
                <a
                  href={`#${item.id}`}
                  onClick={() => onSelectSection(item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`font-mono-code inline-flex min-h-[44px] items-center rounded-[8px] px-3.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'border border-[#64D98B]/50 bg-[#171C24] text-[#64D98B]'
                      : 'border border-transparent text-[#929B9A] hover:text-[#F1E8CF]'
                  }`}
                >
                  {item.label}
                </a>
              </Magnetic>
            );
          })}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#2A333E] bg-[#171C24] text-[#E7E9E8] transition-colors hover:border-[#64D98B] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#2A333E] bg-[#0D1015] px-5 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => {
                      onSelectSection(item.id);
                      setMobileOpen(false);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    className={`font-mono-code flex min-h-[44px] items-center rounded-[8px] px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-[#64D98B]/40 bg-[#171C24] text-[#64D98B]'
                        : 'text-[#929B9A] hover:bg-[#171C24] hover:text-[#E7E9E8]'
                    }`}
                  >
                    &gt; {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
