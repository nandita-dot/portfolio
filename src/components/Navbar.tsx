import { Menu, Moon, Sun, Sunset, Volume2, VolumeX, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import type { PortfolioSectionId } from '../hooks/useActiveSection';
import type { PortfolioTheme } from '../hooks/useTheme';
import { Magnetic } from './Magnetic';

const NAV_ITEMS: Array<{ id: PortfolioSectionId; label: string }> = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Quests' },
  { id: 'research', label: 'Research' },
  { id: 'stack-map', label: 'Toolkit' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

const THEME_OPTIONS: Array<{
  id: PortfolioTheme;
  label: string;
  Icon: typeof Sun;
}> = [
  { id: 'day', label: 'Day', Icon: Sun },
  { id: 'sunset', label: 'Sunset', Icon: Sunset },
  { id: 'night', label: 'Night', Icon: Moon },
];

interface NavbarProps {
  activeId: PortfolioSectionId;
  onSelectSection: (id: PortfolioSectionId) => void;
  theme: PortfolioTheme;
  onThemeChange: (theme: PortfolioTheme) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function Navbar({
  activeId,
  onSelectSection,
  theme,
  onThemeChange,
  soundEnabled,
  onToggleSound,
}: NavbarProps) {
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
    <header className="sticky top-0 z-40 box-border border-b border-line bg-charcoal/78 backdrop-blur-sm">
      <div className="mx-auto flex h-[calc(var(--nav-height)-1px)] max-w-6xl items-center justify-between gap-2 px-4 sm:px-8">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onSelectSection('hero');
          }}
          className="font-pixel inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-xs tracking-tight text-ink transition-colors hover:text-accent sm:gap-2 sm:text-sm"
        >
          <span className="text-accent" aria-hidden="true">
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
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectSection(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`font-mono-code inline-flex min-h-[44px] items-center rounded-[8px] px-3 text-xs font-medium transition-colors ${
                    isActive
                      ? 'border border-accent/50 bg-surface text-accent'
                      : 'border border-transparent text-muted hover:text-heading'
                  }`}
                >
                  {item.label}
                </a>
              </Magnetic>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* 3-way Day / Sunset / Night selector */}
          <div
            role="group"
            aria-label="Color theme"
            className="inline-flex items-center rounded-[8px] border border-line bg-surface p-0.5"
          >
            {THEME_OPTIONS.map(({ id, label, Icon }) => {
              const selected = theme === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onThemeChange(id)}
                  aria-pressed={selected}
                  aria-label={`Switch to ${label} theme`}
                  title={`${label} theme`}
                  className={`font-mono-code inline-flex min-h-[44px] min-w-[38px] items-center justify-center gap-1 rounded-[6px] px-2 text-[11px] font-medium transition-colors lg:min-h-[34px] lg:min-w-0 lg:px-2.5 ${
                    selected
                      ? 'bg-accent-fill text-accent-fg'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden xl:inline">{label}</span>
                </button>
              );
            })}
          </div>

          {/* Optional SOUND toggle (OFF default, sm+ bar + inside mobile drawer) */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundEnabled ? 'Sound ON' : 'Sound OFF'}
            className={`font-mono-code hidden min-h-[44px] items-center gap-1.5 rounded-[8px] border px-2.5 text-[11px] font-medium transition-colors sm:inline-flex lg:min-h-[34px] ${
              soundEnabled
                ? 'border-accent/65 bg-surface text-accent'
                : 'border-line bg-surface text-muted hover:text-ink'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span className="hidden xl:inline">{soundEnabled ? 'SOUND ON' : 'SOUND'}</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-line bg-surface text-ink transition-colors hover:border-accent md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-line bg-charcoal px-5 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectSection(item.id);
                      setMobileOpen(false);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    className={`font-mono-code flex min-h-[44px] items-center rounded-[8px] px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-accent/40 bg-surface text-accent'
                        : 'text-muted hover:bg-surface hover:text-ink'
                    }`}
                  >
                    &gt; {item.label}
                  </a>
                </li>
              );
            })}
            <li className="mt-1 border-t border-line pt-2 sm:hidden">
              <button
                type="button"
                onClick={onToggleSound}
                aria-pressed={soundEnabled}
                className={`font-mono-code flex min-h-[44px] w-full items-center justify-between rounded-[8px] border px-3 text-sm font-medium transition-colors ${
                  soundEnabled
                    ? 'border-accent/60 bg-surface text-accent'
                    : 'border-line bg-surface text-muted'
                }`}
              >
                <span>&gt; SOUND</span>
                <span>{soundEnabled ? 'ON' : 'OFF'}</span>
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
