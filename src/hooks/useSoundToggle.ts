import { useCallback, useEffect, useRef, useState } from 'react';

const SOUND_STORAGE_KEY = 'nn-sound-enabled';

function readSavedSoundPreference(prefersReducedMotion: boolean): boolean {
  if (prefersReducedMotion || typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(SOUND_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function useSoundToggle(prefersReducedMotion: boolean) {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() =>
    readSavedSoundPreference(prefersReducedMotion),
  );
  const engineRef = useRef<typeof import('../utils/soundEngine').soundEngine | null>(null);
  const isActive = soundEnabled && !prefersReducedMotion;

  useEffect(() => {
    if (prefersReducedMotion && soundEnabled) {
      setSoundEnabled(false);
    }
  }, [prefersReducedMotion, soundEnabled]);

  // Keep localStorage synced cleanly in try/catch
  const persistPreference = useCallback((next: boolean) => {
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, next ? '1' : '0');
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, []);

  const loadAndStartEngine = useCallback(async (withConfirmTone: boolean) => {
    const mod = await import('../utils/soundEngine');
    engineRef.current = mod.soundEngine;
    mod.soundEngine.startAmbient();
    if (withConfirmTone) {
      mod.soundEngine.playKeyClick(880);
    }
  }, []);

  // If previously enabled by user, never autoplay on load: arm only after a real interaction
  useEffect(() => {
    if (!isActive) {
      engineRef.current?.dispose();
      engineRef.current = null;
      return;
    }

    const onFirstInteraction = () => {
      void loadAndStartEngine(false);
    };

    const onKeyOrClick = (e: Event) => {
      if (!engineRef.current) {
        void loadAndStartEngine(false);
        return;
      }
      if (e.type === 'keydown') {
        engineRef.current.playKeyClick(680);
      } else if (
        e.target instanceof HTMLElement &&
        e.target.closest('button, a, [role="tab"], [role="option"]')
      ) {
        engineRef.current.playKeyClick(820);
      }
    };

    window.addEventListener('pointerdown', onFirstInteraction, { once: true, passive: true });
    window.addEventListener('keydown', onKeyOrClick, { passive: true });
    window.addEventListener('click', onKeyOrClick, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', onFirstInteraction);
      window.removeEventListener('keydown', onKeyOrClick);
      window.removeEventListener('click', onKeyOrClick);
    };
  }, [isActive, loadAndStartEngine]);

  const toggleSound = useCallback(() => {
    if (prefersReducedMotion) return;
    setSoundEnabled((prev) => {
      const next = !prev;
      persistPreference(next);
      if (next) {
        void loadAndStartEngine(true);
      } else {
        engineRef.current?.dispose();
        engineRef.current = null;
      }
      return next;
    });
  }, [loadAndStartEngine, persistPreference, prefersReducedMotion]);

  const playJumpTone = useCallback(() => {
    if (!isActive || !engineRef.current) return;
    engineRef.current.playJumpTone();
  }, [isActive]);

  return { soundEnabled: isActive, toggleSound, playJumpTone };
}
