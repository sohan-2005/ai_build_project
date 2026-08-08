import { useMemo } from 'react';
import { GraphCanvas } from '@/components/shared/GraphCanvas';
import { buildTrustGraph, getRingMemberIds } from '@/lib/graphBuilder';
import { getFraudRing } from '@/data';
import type { Case } from '@/data/models';

interface GraphFindingsTabProps {
  caseData: Case;
}

export function GraphFindingsTab({ caseData }: GraphFindingsTabProps) {
  const { nodes, edges } = useMemo(() => buildTrustGraph(), []);
  const ring = caseData.fraudRingId ? getFraudRing(caseData.fraudRingId) : undefined;
  const highlighted = caseData.fraudRingId ? getRingMemberIds(caseData.fraudRingId) : undefined;

  if (!ring) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center text-sm text-[var(--color-text-dim)]">
        No graph-level collusion pattern was detected for this case — it was scored on transaction and behavioural
        signals alone.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-xl border border-[var(--color-critical)]/30 bg-[color-mix(in_srgb,var(--color-critical)_8%,transparent)] p-4">
        <span className="text-xs font-semibold text-[var(--color-critical)]">{ring.label}</span>
        <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-dim)]">{ring.pattern}</p>
      </div>
      <GraphCanvas nodes={nodes} edges={edges} highlightedIds={highlighted} height={480} />
    </div>
  );
}
