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
    <div className="rounded-[12px] border border-line bg-charcoal p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono-code text-xs font-semibold text-ink">{diagram.label}</p>
        {diagram.isPlanned && (
          <span className="font-mono-code rounded-[6px] border border-dashed border-heading/60 bg-canvas px-2.5 py-1 text-[11px] font-medium text-heading">
            Planned design
          </span>
        )}
      </div>

      {isMonolithDiagram ? (
        <div className="grid gap-3 md:grid-cols-[1fr_auto_minmax(170px,220px)] md:items-center">
          <div className="rounded-[10px] border border-dashed border-accent-dim/60 bg-surface p-3">
            <p className="font-mono-code mb-2.5 text-[11px] font-medium text-muted">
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
                    className={`font-mono-code min-h-[38px] rounded-[6px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-accent bg-canvas text-accent'
                        : 'border-line bg-charcoal text-ink hover:border-accent-dim'
                    }`}
                  >
                    {layer.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-center" aria-hidden="true">
            <svg
              width="36"
              height="24"
              viewBox="0 0 36 24"
              className="rotate-90 text-accent md:rotate-0"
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
                  className={`font-mono-code min-h-[44px] rounded-[8px] border border-dashed px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border-heading bg-canvas text-heading'
                      : 'border-accent/55 bg-surface text-ink hover:border-accent'
                  }`}
                >
                  {layer.label}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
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
                  className={`font-mono-code min-h-[38px] rounded-[6px] border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border-accent bg-canvas text-accent'
                      : 'border-line bg-surface text-ink hover:border-accent-dim'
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
                    className="shrink-0 text-muted"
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

      <div
        aria-live="polite"
        className="mt-3 rounded-[8px] border border-line bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-ink"
      >
        {activeLayer ? (
          <>
            <span className="font-mono-code font-semibold text-accent">
              {activeLayer.label}:{' '}
            </span>
            <span className="text-ink/90">{activeLayer.role}</span>
          </>
        ) : (
          <span className="text-muted">{diagram.caption}</span>
        )}
      </div>
    </div>
  );
}
