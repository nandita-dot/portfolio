import { useState } from 'react';
import type { ArchitectureDiagram } from '../data/types';

interface ArchitectureStripProps {
  diagram: ArchitectureDiagram;
}

export function ArchitectureStrip({ diagram }: ArchitectureStripProps) {
  const [activeId, setActiveId] = useState<string>(diagram.layers[0]?.id ?? '');
  const activeLayer =
    diagram.layers.find((l) => l.id === activeId) ?? diagram.layers[0];

  const isMonolithDiagram = diagram.layers.some((l) => l.group === 'monolith');
  const monolithLayers = diagram.layers.filter((l) => l.group === 'monolith');
  const externalLayers = diagram.layers.filter((l) => l.group === 'external');

  return (
    <div className="rounded-[16px] border border-[#2A3052] bg-[#0F1222]/85 p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-[#E8EAF6]">{diagram.label}</p>
        {diagram.isPlanned && (
          <span className="rounded-[8px] border border-dashed border-[#FFB86B]/60 bg-[#FFB86B]/10 px-2.5 py-1 text-xs font-medium text-[#FFB86B]">
            Planned design
          </span>
        )}
      </div>

      {isMonolithDiagram ? (
        <div className="grid gap-3 md:grid-cols-[1fr_auto_minmax(170px,220px)] md:items-center">
          {/* Modular monolith container */}
          <div className="rounded-[14px] border border-dashed border-[#8B7CFF]/45 bg-[#171B33]/80 p-3">
            <p className="mb-2.5 text-xs font-medium text-[#9AA1C4]">
              Modular monolith (Spring Modulith + ArchUnit)
            </p>
            <div className="flex flex-wrap gap-2">
              {monolithLayers.map((layer) => {
                const isSelected = layer.id === activeLayer?.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onMouseEnter={() => setActiveId(layer.id)}
                    onFocus={() => setActiveId(layer.id)}
                    onClick={() => setActiveId(layer.id)}
                    aria-pressed={isSelected}
                    className={`min-h-[38px] rounded-[8px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-[#FFB86B] bg-[#FFB86B]/15 text-[#FFB86B]'
                        : 'border-[#2A3052] bg-[#0F1222] text-[#E8EAF6] hover:border-[#8B7CFF]/70'
                    }`}
                  >
                    {layer.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* SVG link connector */}
          <div className="flex items-center justify-center" aria-hidden="true">
            <svg
              width="36"
              height="24"
              viewBox="0 0 36 24"
              className="rotate-90 text-[#8B7CFF] md:rotate-0"
            >
              <line
                x1="2"
                y1="12"
                x2="30"
                y2="12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <polyline
                points="25,7 31,12 25,17"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* External simulated bank */}
          <div className="flex flex-col gap-2">
            {externalLayers.map((layer) => {
              const isSelected = layer.id === activeLayer?.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onMouseEnter={() => setActiveId(layer.id)}
                  onFocus={() => setActiveId(layer.id)}
                  onClick={() => setActiveId(layer.id)}
                  aria-pressed={isSelected}
                  className={`min-h-[44px] rounded-[12px] border border-dashed px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border-[#FFB86B] bg-[#FFB86B]/15 text-[#FFB86B]'
                      : 'border-[#8B7CFF]/55 bg-[#171B33] text-[#E8EAF6] hover:border-[#8B7CFF]'
                  }`}
                >
                  {layer.label}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Linear flow strip (MovieVerse) */
        <div className="flex flex-wrap items-center gap-1.5">
          {diagram.layers.map((layer, index) => {
            const isSelected = layer.id === activeLayer?.id;
            return (
              <div key={layer.id} className="flex items-center gap-1.5">
                <button
                  type="button"
                  onMouseEnter={() => setActiveId(layer.id)}
                  onFocus={() => setActiveId(layer.id)}
                  onClick={() => setActiveId(layer.id)}
                  aria-pressed={isSelected}
                  className={`min-h-[38px] rounded-[8px] border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border-[#FFB86B] bg-[#FFB86B]/15 text-[#FFB86B]'
                      : 'border-[#2A3052] bg-[#171B33] text-[#E8EAF6] hover:border-[#8B7CFF]/70'
                  }`}
                >
                  {layer.label}
                </button>
                {index < diagram.layers.length - 1 && (
                  <svg
                    width="14"
                    height="12"
                    viewBox="0 0 18 14"
                    aria-hidden="true"
                    className="shrink-0 text-[#9AA1C4]"
                  >
                    <path
                      d="M1 7h14m-4-4l4 4-4 4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* One-line explanation panel */}
      <div
        aria-live="polite"
        className="mt-3 rounded-[10px] border border-[#2A3052]/80 bg-[#171B33]/75 px-3.5 py-2.5 text-xs leading-relaxed text-[#E8EAF6]"
      >
        {activeLayer ? (
          <>
            <span className="font-semibold text-[#FFB86B]">{activeLayer.label}: </span>
            <span className="text-[#E8EAF6]/90">{activeLayer.role}</span>
          </>
        ) : (
          <span className="text-[#9AA1C4]">{diagram.caption}</span>
        )}
      </div>
    </div>
  );
}
