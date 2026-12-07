import { useEffect, useState } from 'react';

export const SCREEN_MODE_MEDIA_QUERY = '(min-width: 1024px) and (min-height: 520px)';
export const SHORT_SCREEN_MEDIA_QUERY =
  '(min-width: 1024px) and (min-height: 520px) and (max-height: 649px)';
export const COMPACT_SCREEN_MEDIA_QUERY =
  '(min-width: 1024px) and (min-height: 520px) and (max-height: 705px)';

function useMediaQueryMatch(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export function useScreenMode(): boolean {
  return useMediaQueryMatch(SCREEN_MODE_MEDIA_QUERY);
}

export function useShortScreenHeight(): boolean {
  return useMediaQueryMatch(SHORT_SCREEN_MEDIA_QUERY);
}

export function useCompactScreenHeight(): boolean {
  return useMediaQueryMatch(COMPACT_SCREEN_MEDIA_QUERY);
}
