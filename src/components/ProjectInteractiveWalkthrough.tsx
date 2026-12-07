import { useState } from 'react';

interface FaultScenario {
  id: 'timeout' | 'duplicate-webhook' | 'delayed-settlement' | 'wrong-amount';
  label: string;
  trigger: string;
  activeStages: string[];
  outcomeNote: string;
}

const CHAOS_SCENARIOS: FaultScenario[] = [
  {
    id: 'timeout',
    label: 'Timeout',
    trigger: 'Chaos Bank stalls past outbound timeout threshold.',
    activeStages: ['Chaos Bank (sim)', 'Risk Checks', 'Reconciliation', 'Ops Console'],
    outcomeNote:
      'Designed to isolate upstream stall from double-posting, flag ambiguous transfer state during reconciliation, and surface it in the Ops Console.',
  },
  {
    id: 'duplicate-webhook',
    label: 'Duplicate Webhook',
    trigger: 'Chaos Bank emits identical callback payload twice.',
    activeStages: ['Chaos Bank (sim)', 'Webhooks', 'Reconciliation', 'Ops Console'],
    outcomeNote:
      'Designed so webhook ingestion deduplicates repeated callback events before reconciliation or ledger posting triggers a duplicate entry.',
  },
  {
    id: 'delayed-settlement',
    label: 'Delayed Settlement',
    trigger: 'Settlement arrives late in a subsequent batch window.',
    activeStages: ['Chaos Bank (sim)', 'Reconciliation', 'AI Copilot', 'Ops Console'],
    outcomeNote:
      'Designed for statement ingestion to detect timing breaks and let the Spring AI copilot explain delayed matching with evidence.',
  },
  {
    id: 'wrong-amount',
    label: 'Wrong Amount',
    trigger: 'Simulated bank returns a mismatched settlement figure.',
    activeStages: ['Chaos Bank (sim)', 'Risk Checks', 'Reconciliation', 'AI Copilot', 'Ops Console'],
    outcomeNote:
      'Designed to flag amount mismatch during reconciliation, halt silent settlement, and display itemized evidence in the Ops Console.',
  },
];

const PROCESSING_EDGE_STAGES = [
  'Chaos Bank (sim)',
  'Risk Checks',
  'Webhooks',
  'Reconciliation',
  'AI Copilot',
  'Ops Console',
] as const;

type RaceStep = 0 | 1 | 2 | 3;

export function ProjectInteractiveWalkthrough({ projectId }: { projectId: string }) {
  const [selectedFaultId, setSelectedFaultId] =
    useState<FaultScenario['id']>('timeout');
  const [raceStep, setRaceStep] = useState<RaceStep>(0);

  if (projectId === 'ledgerflow') {
    const activeScenario =
      CHAOS_SCENARIOS.find((s) => s.id === selectedFaultId) ?? CHAOS_SCENARIOS[0];

    return (
      <div className="rounded-[12px] border border-dashed border-heading/55 bg-charcoal p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
          <span className="font-mono-code text-xs font-semibold text-accent">
            // CHAOS_BANK_SANDBOX
          </span>
          <span className="font-mono-code rounded-[4px] border border-dashed border-heading/65 bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-heading">
            Simulated failure-mode walkthrough (in-progress design)
          </span>
        </div>

        <p className="mt-2.5 text-xs leading-relaxed text-muted">
          Choose a fault from Chaos Bank (always simulated, zero real funds) to trace the Processing Edge design.
        </p>

        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Simulated Chaos Bank failure modes">
          {CHAOS_SCENARIOS.map((fault) => {
            const isSelected = fault.id === activeScenario.id;
            return (
              <button
                key={fault.id}
                type="button"
                onClick={() => setSelectedFaultId(fault.id)}
                aria-pressed={isSelected}
                className={`font-mono-code min-h-[38px] rounded-[6px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'border-accent bg-accent-fill text-accent-fg'
                    : 'border-line bg-surface text-ink hover:border-accent-dim'
                }`}
              >
                {fault.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5" aria-label="Highlighted Processing Edge stages">
          {PROCESSING_EDGE_STAGES.map((stage, idx) => {
            const isHit = activeScenario.activeStages.includes(stage);
            return (
              <div key={stage} className="flex items-center gap-1.5">
                <span
                  className={`font-mono-code rounded-[5px] border px-2 py-1 text-[11px] font-medium transition-colors ${
                    isHit
                      ? 'border-accent bg-canvas text-accent'
                      : 'border-line bg-surface text-muted opacity-55'
                  }`}
                >
                  {stage}
                </span>
                {idx < PROCESSING_EDGE_STAGES.length - 1 && (
                  <span className="text-xs text-muted" aria-hidden="true">
                    -&gt;
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div
          aria-live="polite"
          className="mt-3 rounded-[8px] border border-line bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-ink"
        >
          <p className="font-mono-code font-semibold text-heading">
            Trigger: {activeScenario.trigger}
          </p>
          <p className="mt-1 text-ink/90">{activeScenario.outcomeNote}</p>
        </div>
      </div>
    );
  }

  if (projectId === 'movieverse') {
    const stepDescriptions: Record<RaceStep, string> = {
      0: 'Conceptual trace: Seat B4 is open. Run the race to step User A and User B through concurrent checkout.',
      1: 'Step 1 (Concurrent requests): User A and User B both select seat B4 and dispatch booking requests.',
      2: 'Step 2 (@Transactional Service): Spring Boot service checks availability inside an isolated database transaction.',
      3: 'Step 3 (UNIQUE(show_id, seat_id)): MySQL 8.4 commits User A cleanly and rejects User B on the unique index constraint — preventing double booking.',
    };

    return (
      <div className="rounded-[12px] border border-line bg-charcoal p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
          <span className="font-mono-code text-xs font-semibold text-accent">
            // CONCURRENT_SEAT_LOCK_EXPLAINER
          </span>
          <span className="font-mono-code text-[11px] text-heading">
            Conceptual race walkthrough · Seat B4
          </span>
        </div>

        <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
          <div
            className={`rounded-[8px] border p-3 ${
              raceStep === 3
                ? 'border-accent bg-canvas'
                : raceStep >= 1
                  ? 'border-heading/60 bg-surface'
                  : 'border-line bg-surface'
            }`}
          >
            <p className="font-mono-code text-xs font-semibold text-heading">User A</p>
            <p className="font-mono-code mt-1 text-[11px] text-accent">
              {raceStep === 0
                ? 'Idle'
                : raceStep < 3
                  ? 'Requesting Seat B4'
                  : 'Committed (Booking confirmed)'}
            </p>
          </div>

          <div className="flex flex-col items-center justify-center rounded-[8px] border border-line bg-surface p-3 text-center">
            <span className="font-mono-code text-[11px] text-muted">Seat B4 Constraint</span>
            <span className="font-mono-code mt-1 text-xs font-bold text-heading">
              {raceStep === 3 ? 'LOCKED (1 row)' : 'UNIQUE(show, seat)'}
            </span>
          </div>

          <div
            className={`rounded-[8px] border p-3 ${
              raceStep === 3
                ? 'border-dashed border-heading/70 bg-canvas'
                : raceStep >= 1
                  ? 'border-heading/60 bg-surface'
                  : 'border-line bg-surface'
            }`}
          >
            <p className="font-mono-code text-xs font-semibold text-heading">User B</p>
            <p className="font-mono-code mt-1 text-[11px] text-muted">
              {raceStep === 0
                ? 'Idle'
                : raceStep < 3
                  ? 'Requesting Seat B4'
                  : 'Rejected (Constraint conflict)'}
            </p>
          </div>
        </div>

        <p
          aria-live="polite"
          className="mt-3 rounded-[8px] border border-line bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-ink"
        >
          {stepDescriptions[raceStep]}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRaceStep((s) => (s >= 3 ? 1 : ((s + 1) as RaceStep)))}
            className="font-mono-code min-h-[38px] rounded-[6px] bg-accent-fill px-3.5 py-1.5 text-xs font-semibold text-accent-fg transition-opacity hover:opacity-90"
          >
            {raceStep === 0 ? 'Simulate race on B4' : raceStep < 3 ? 'Next lock step' : 'Replay race'}
          </button>
          {raceStep > 0 && (
            <button
              type="button"
              onClick={() => setRaceStep(0)}
              className="font-mono-code min-h-[38px] rounded-[6px] border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-accent"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    );
  }

  return null;
}
