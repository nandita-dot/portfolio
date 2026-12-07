import { useEffect, useState } from 'react';

export type PortfolioTheme = 'day' | 'sunset' | 'night';

const THEME_STORAGE_KEY = 'nn-portfolio-theme';

export function resolveTimeBasedTheme(now: Date = new Date()): PortfolioTheme {
  const hour = now.getHours();
  const minute = now.getMinutes();
  const totalMinutes = hour * 60 + minute;

  // 06:00 to 16:59 -> Day; 17:00 to 19:30 -> Sunset; otherwise Night
  if (totalMinutes >= 6 * 60 && totalMinutes < 17 * 60) {
    return 'day';
  }
  if (totalMinutes >= 17 * 60 && totalMinutes <= 19 * 60 + 30) {
    return 'sunset';
  }
  return 'night';
}

export function getInitialTheme(): PortfolioTheme {
  if (typeof window === 'undefined') return 'night';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'day' || saved === 'sunset' || saved === 'night') {
      return saved;
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return resolveTimeBasedTheme();
}

export function applyThemeAttribute(theme: PortfolioTheme) {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.theme = theme;
}

export function useTheme() {
  const [theme, setThemeState] = useState<PortfolioTheme>(() => {
    const initial = getInitialTheme();
    applyThemeAttribute(initial);
    return initial;
  });

  useEffect(() => {
    applyThemeAttribute(theme);
  }, [theme]);

  const setTheme = (next: PortfolioTheme) => {
    setThemeState(next);
    applyThemeAttribute(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors cleanly
    }
  };

  return { theme, setTheme };
}
