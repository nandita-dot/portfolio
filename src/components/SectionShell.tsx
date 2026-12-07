import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { usePointer } from '../context/PointerContext';
import { useScreenMode } from '../hooks/useScreenMode';

interface SectionShellProps {
  id: string;
  sectionRef?: RefObject<HTMLElement | null>;
  headingId?: string;
  ariaLabel?: string;
  /** On desktop (lg+), place the visual column on the left and copy column on the right. */
  visualFirstOnDesktop?: boolean;
  /** Disable entrance animation (used by Hero, which coordinates with FullScreenArrivalStage). */
  disableEntrance?: boolean;
  /** Render the full-width bottom green dotted divider inside the section slide. */
  showBottomDivider?: boolean;
  /** Custom desktop column split classes. */
  columnsClassName?: string;
  /** Optional full-bleed background decorations positioned behind the grid. */
  backdrop?: ReactNode;
  /** Always DOM-first (mobile stacking puts text first, then visual). */
  textColumn: ReactNode;
  visualColumn: ReactNode;
}

export function SectionShell({
  id,
  sectionRef,
  headingId,
  ariaLabel,
  visualFirstOnDesktop = false,
  disableEntrance = false,
  showBottomDivider = true,
  columnsClassName,
  backdrop,
  textColumn,
  visualColumn,
}: SectionShellProps) {
  const isScreenMode = useScreenMode();
  const { prefersReducedMotion } = usePointer();
  const localRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState<boolean>(
    () => disableEntrance || prefersReducedMotion,
  );

  useEffect(() => {
    if (disableEntrance || prefersReducedMotion) {
      setHasEntered(true);
      return;
    }
    if (hasEntered) return;

    const el = localRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          io.disconnect();
        }
      },
      {
        threshold: isScreenMode ? 0.35 : 0.12,
      },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [disableEntrance, hasEntered, isScreenMode, prefersReducedMotion]);

  const setMergedRef = (node: HTMLElement | null) => {
    localRef.current = node;
    if (sectionRef && 'current' in sectionRef) {
      (sectionRef as { current: HTMLElement | null }).current = node;
    }
  };

  return (
    <section
      ref={setMergedRef}
      id={id}
      aria-labelledby={headingId}
      aria-label={ariaLabel}
      data-entrance={hasEntered ? 'active' : 'pending'}
      className="screen-section relative z-10 w-full py-16 sm:py-24"
    >
      {backdrop}

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 sm:px-8">
        <div
          className={`flex flex-1 flex-col justify-center ${
            isScreenMode ? 'pb-[clamp(1.25rem,2.6dvh,2.25rem)]' : ''
          }`}
        >
          <div
            className={`grid items-center ${
              isScreenMode
                ? 'gap-8 lg:gap-12 xl:gap-16'
                : 'gap-10 sm:gap-12 lg:gap-14'
            } ${columnsClassName ?? 'lg:grid-cols-2'}`}
          >
            <div
              data-entrance-text
              className={`min-w-0 ${
                visualFirstOnDesktop ? 'lg:order-2' : 'lg:order-1'
              }`}
            >
              {textColumn}
            </div>

            <div
              data-entrance-visual
              data-zigzag={visualFirstOnDesktop ? 'left' : 'right'}
              className={`min-w-0 ${
                visualFirstOnDesktop ? 'lg:order-1' : 'lg:order-2'
              }`}
            >
              {visualColumn}
            </div>
          </div>
        </div>

        {showBottomDivider && (
          <div
            className={`dotted-green-divider relative z-10 shrink-0 ${
              isScreenMode ? 'mt-auto' : 'mt-16 sm:mt-20'
            }`}
            aria-hidden="true"
          />
        )}
      </div>
    </section>
  );
}
