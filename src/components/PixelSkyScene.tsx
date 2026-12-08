import type { PortfolioTheme } from '../hooks/useTheme';

interface PixelSkySceneProps {
  theme: PortfolioTheme;
  /** 'window' renders sized to the workstation window frame; 'backdrop' spans full screen subtly. */
  variant?: 'window' | 'backdrop';
  prefersReducedMotion?: boolean;
}

export function PixelSkyScene({
  theme,
  variant = 'window',
  prefersReducedMotion = false,
}: PixelSkySceneProps) {
  const animateSky = !prefersReducedMotion;

  if (variant === 'backdrop') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      >
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid slice"
          shapeRendering="crispEdges"
          className="h-full w-full"
          style={{ opacity: 'var(--bg-graphic-opacity)' }}
        >
          {theme === 'night' && (
            <>
              {/* Faint mint aurora ribbon (#6FE3C8) */}
              <rect x="40" y="34" width="140" height="8" fill="#6FE3C8" fillOpacity="0.45" />
              <rect x="76" y="42" width="160" height="8" fill="#6FE3C8" fillOpacity="0.32" />
              <rect x="130" y="50" width="110" height="6" fill="#6FE3C8" fillOpacity="0.24" />
              <rect x="380" y="28" width="170" height="8" fill="#6FE3C8" fillOpacity="0.38" />
              <rect x="412" y="36" width="120" height="6" fill="#6FE3C8" fillOpacity="0.28" />
              {/* Pixel moon */}
              <rect x="520" y="44" width="24" height="24" fill="#ECEAF4" />
              <rect x="530" y="44" width="16" height="16" fill="#0E1220" />
              {/* Stars */}
              {[
                [90, 82],
                [210, 24],
                [310, 68],
                [440, 90],
                [580, 110],
                [140, 150],
                [490, 145],
              ].map(([sx, sy], idx) => (
                <rect
                  key={idx}
                  x={sx}
                  y={sy}
                  width="4"
                  height="4"
                  fill={idx % 2 === 0 ? '#ECEAF4' : '#6FE3C8'}
                  className={animateSky ? 'animate-pulse' : undefined}
                />
              ))}
            </>
          )}

          {theme === 'sunset' && (
            <>
              {/* Plum -> coral -> gold sky bands + low dusk sun */}
              <rect x="0" y="0" width="640" height="120" fill="#22182E" fillOpacity="0.45" />
              <rect x="0" y="120" width="640" height="120" fill="#6E3554" fillOpacity="0.35" />
              <rect x="0" y="240" width="640" height="120" fill="#FF9E7D" fillOpacity="0.2" />
              <rect x="470" y="198" width="58" height="34" fill="#FF9E7D" fillOpacity="0.78" />
              <rect x="482" y="206" width="34" height="20" fill="#FFCB6B" fillOpacity="0.82" />
              {/* Warm clouds */}
              <rect x="64" y="58" width="72" height="10" fill="#FF9E7D" fillOpacity="0.58" />
              <rect x="80" y="50" width="40" height="8" fill="#FFCB6B" fillOpacity="0.52" />
              <rect x="320" y="74" width="88" height="10" fill="#D4746A" fillOpacity="0.52" />
              <rect x="190" y="36" width="4" height="4" fill="#FFCB6B" />
              <rect x="560" y="46" width="4" height="4" fill="#FCEFE6" />
            </>
          )}

          {theme === 'day' && (
            <>
              {/* Soft sky blue derived from #154B78 + clouds + terracotta secondary sun */}
              <rect x="0" y="0" width="640" height="180" fill="#B5CCE0" fillOpacity="0.45" />
              <rect x="0" y="180" width="640" height="180" fill="#D7E4EF" fillOpacity="0.35" />
              <rect x="500" y="36" width="32" height="32" fill="#8C2F0D" fillOpacity="0.58" />
              <rect x="506" y="42" width="20" height="20" fill="#C45329" fillOpacity="0.72" />
              <g className={animateSky ? 'animate-cloud-drift' : undefined}>
                <rect x="70" y="64" width="84" height="14" fill="#FFFBF2" fillOpacity="0.9" />
                <rect x="90" y="52" width="44" height="12" fill="#FFFBF2" fillOpacity="0.9" />
                <rect x="290" y="96" width="96" height="14" fill="#FFFBF2" fillOpacity="0.85" />
                <rect x="316" y="84" width="48" height="12" fill="#FFFBF2" fillOpacity="0.85" />
              </g>
            </>
          )}
        </svg>
      </div>
    );
  }

  // Workstation window pane (<g> rendered cleanly inside WorkstationSceneSvg coordinates 34..150, 40..176)
  return (
    <g>
      {theme === 'night' && (
        <>
          <rect x="34" y="40" width="116" height="136" fill="#090D18" />
          {/* Faint mint pixel aurora (#6FE3C8) */}
          <rect x="40" y="50" width="52" height="6" fill="#6FE3C8" fillOpacity="0.34" />
          <rect x="58" y="56" width="60" height="6" fill="#6FE3C8" fillOpacity="0.46" />
          <rect x="82" y="62" width="50" height="4" fill="#6FE3C8" fillOpacity="0.28" />
          {/* Crescent moon */}
          <rect x="50" y="68" width="14" height="14" fill="#ECEAF4" />
          <rect x="56" y="68" width="10" height="10" fill="#090D18" />
          {/* Pixel stars */}
          <rect x="112" y="52" width="4" height="4" fill="#ECEAF4" />
          <rect x="132" y="76" width="4" height="4" fill="#6FE3C8" />
          <rect x="74" y="96" width="4" height="4" fill="#ECEAF4" />
          <rect x="122" y="132" width="4" height="4" fill="#ECEAF4" />
          <rect x="48" y="142" width="4" height="4" fill="#6FE3C8" />
          {/* Night cloud */}
          <rect x="98" y="116" width="38" height="8" fill="#171C30" />
          <rect x="106" y="110" width="22" height="6" fill="#171C30" />
        </>
      )}

      {theme === 'sunset' && (
        <>
          {/* Plum -> coral -> gold sky gradient */}
          <rect x="34" y="40" width="116" height="46" fill="#22182E" />
          <rect x="34" y="86" width="116" height="44" fill="#7D3D58" />
          <rect x="34" y="130" width="116" height="46" fill="#D97A64" />
          {/* Low dusk sun */}
          <rect x="102" y="128" width="26" height="26" fill="#FF9E7D" />
          <rect x="108" y="134" width="14" height="14" fill="#FFCB6B" />
          {/* Warm clouds */}
          <g className={animateSky ? 'animate-cloud-drift' : undefined}>
            <rect x="44" y="78" width="40" height="8" fill="#FF9E7D" fillOpacity="0.82" />
            <rect x="54" y="72" width="22" height="6" fill="#FFCB6B" fillOpacity="0.82" />
          </g>
          {/* Early dusk stars */}
          <rect x="48" y="54" width="4" height="4" fill="#FCEFE6" />
          <rect x="128" y="60" width="4" height="4" fill="#FFCB6B" />
        </>
      )}

      {theme === 'day' && (
        <>
          {/* Soft sky blue derived directly from Day navy #154B78 */}
          <rect x="34" y="40" width="116" height="68" fill="#C4D8EA" />
          <rect x="34" y="108" width="116" height="68" fill="#DCE8F3" />
          {/* Sun in Day secondary-accent terracotta family (#8C2F0D) */}
          <rect x="110" y="52" width="22" height="22" fill="#8C2F0D" />
          <rect x="114" y="56" width="14" height="14" fill="#C45329" />
          {/* Paper cream pixel clouds */}
          <g className={animateSky ? 'animate-cloud-drift' : undefined}>
            <rect x="44" y="84" width="42" height="10" fill="#FFFBF2" />
            <rect x="52" y="76" width="24" height="8" fill="#FFFBF2" />
            <rect x="96" y="128" width="38" height="10" fill="#FFFBF2" />
            <rect x="104" y="120" width="22" height="8" fill="#FFFBF2" />
          </g>
        </>
      )}
    </g>
  );
}
