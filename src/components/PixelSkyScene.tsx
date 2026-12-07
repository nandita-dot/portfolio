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
          className={`h-full w-full ${
            theme === 'day' ? 'opacity-[0.07]' : theme === 'sunset' ? 'opacity-[0.08]' : 'opacity-[0.065]'
          }`}
        >
          {theme === 'night' && (
            <>
              {/* Faint pixel aurora ribbon */}
              <rect x="40" y="34" width="140" height="8" fill="#64D98B" fillOpacity="0.4" />
              <rect x="76" y="42" width="160" height="8" fill="#369C68" fillOpacity="0.45" />
              <rect x="130" y="50" width="110" height="6" fill="#64D98B" fillOpacity="0.3" />
              <rect x="380" y="28" width="170" height="8" fill="#369C68" fillOpacity="0.35" />
              <rect x="412" y="36" width="120" height="6" fill="#64D98B" fillOpacity="0.28" />
              {/* Pixel moon */}
              <rect x="520" y="44" width="24" height="24" fill="#F1E8CF" />
              <rect x="530" y="44" width="16" height="16" fill="#0D1015" />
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
                  fill={idx % 2 === 0 ? '#F1E8CF' : '#64D98B'}
                  className={animateSky ? 'animate-pulse' : undefined}
                />
              ))}
            </>
          )}

          {theme === 'sunset' && (
            <>
              {/* Dusk horizon sun */}
              <rect x="470" y="130" width="56" height="36" fill="#E9966E" fillOpacity="0.7" />
              <rect x="482" y="118" width="32" height="12" fill="#F9DFBE" fillOpacity="0.65" />
              {/* Warm sunset pixel clouds */}
              <rect x="64" y="58" width="72" height="10" fill="#E9966E" fillOpacity="0.55" />
              <rect x="80" y="50" width="40" height="8" fill="#F9DFBE" fillOpacity="0.45" />
              <rect x="320" y="74" width="88" height="10" fill="#C96D68" fillOpacity="0.5" />
              <rect x="190" y="36" width="4" height="4" fill="#F9DFBE" />
              <rect x="560" y="46" width="4" height="4" fill="#F9DFBE" />
            </>
          )}

          {theme === 'day' && (
            <>
              {/* Pixel daylight sun */}
              <rect x="500" y="36" width="32" height="32" fill="#14633B" fillOpacity="0.45" />
              <rect x="506" y="42" width="20" height="20" fill="#369C68" fillOpacity="0.6" />
              {/* Pixel daylight clouds */}
              <g className={animateSky ? 'animate-cloud-drift' : undefined}>
                <rect x="70" y="64" width="84" height="14" fill="#0B552F" fillOpacity="0.45" />
                <rect x="90" y="52" width="44" height="12" fill="#0B552F" fillOpacity="0.45" />
                <rect x="290" y="96" width="96" height="14" fill="#157042" fillOpacity="0.38" />
                <rect x="316" y="84" width="48" height="12" fill="#157042" fillOpacity="0.38" />
              </g>
            </>
          )}
        </svg>
      </div>
    );
  }

  // Workstation window pane (<g> rendered cleanly inside WorkstationIllustration SVG coordinates 34..150, 40..176)
  return (
    <g>
      {theme === 'night' && (
        <>
          <rect x="34" y="40" width="116" height="136" fill="#090E17" />
          {/* Faint green pixel aurora */}
          <rect x="40" y="50" width="52" height="6" fill="#369C68" fillOpacity="0.45" />
          <rect x="58" y="56" width="60" height="6" fill="#64D98B" fillOpacity="0.35" />
          <rect x="82" y="62" width="50" height="4" fill="#64D98B" fillOpacity="0.25" />
          {/* Crescent moon */}
          <rect x="50" y="68" width="14" height="14" fill="#F1E8CF" />
          <rect x="56" y="68" width="10" height="10" fill="#090E17" />
          {/* Pixel stars */}
          <rect x="112" y="52" width="4" height="4" fill="#F1E8CF" />
          <rect x="132" y="76" width="4" height="4" fill="#64D98B" />
          <rect x="74" y="96" width="4" height="4" fill="#F1E8CF" />
          <rect x="122" y="132" width="4" height="4" fill="#F1E8CF" />
          <rect x="48" y="142" width="4" height="4" fill="#64D98B" />
          {/* Night cloud */}
          <rect x="98" y="116" width="38" height="8" fill="#172233" />
          <rect x="106" y="110" width="22" height="6" fill="#172233" />
        </>
      )}

      {theme === 'sunset' && (
        <>
          <rect x="34" y="40" width="116" height="46" fill="#2A1A2E" />
          <rect x="34" y="86" width="116" height="44" fill="#5D2B42" />
          <rect x="34" y="130" width="116" height="46" fill="#B2594E" />
          {/* Dusk sun */}
          <rect x="104" y="110" width="24" height="24" fill="#F4B27D" />
          <rect x="110" y="116" width="12" height="12" fill="#F9DFBE" />
          {/* Warm clouds */}
          <g className={animateSky ? 'animate-cloud-drift' : undefined}>
            <rect x="44" y="78" width="40" height="8" fill="#D4746A" fillOpacity="0.85" />
            <rect x="54" y="72" width="22" height="6" fill="#F4B27D" fillOpacity="0.8" />
          </g>
          {/* Early dusk stars */}
          <rect x="48" y="54" width="4" height="4" fill="#F9DFBE" />
          <rect x="128" y="60" width="4" height="4" fill="#6CE095" />
        </>
      )}

      {theme === 'day' && (
        <>
          <rect x="34" y="40" width="116" height="68" fill="#CFE3D2" />
          <rect x="34" y="108" width="116" height="68" fill="#DCEBD9" />
          {/* Bright daylight sun */}
          <rect x="110" y="52" width="22" height="22" fill="#E6B84C" />
          <rect x="114" y="56" width="14" height="14" fill="#F7E49E" />
          {/* Crisp cream pixel clouds */}
          <g className={animateSky ? 'animate-cloud-drift' : undefined}>
            <rect x="44" y="84" width="42" height="10" fill="#F7F1E1" />
            <rect x="52" y="76" width="24" height="8" fill="#F7F1E1" />
            <rect x="96" y="128" width="38" height="10" fill="#F7F1E1" />
            <rect x="104" y="120" width="22" height="8" fill="#F7F1E1" />
          </g>
        </>
      )}
    </g>
  );
}
