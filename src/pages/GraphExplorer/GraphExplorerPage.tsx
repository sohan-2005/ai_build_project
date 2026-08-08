import { useMemo, useState } from 'react';
import { GraphCanvas } from '@/components/shared/GraphCanvas';
import { NodeInspector } from './NodeInspector';
import { buildTrustGraph, getRingMemberIds, type GraphNodeData } from '@/lib/graphBuilder';
import { fraudRings } from '@/data';

export function GraphExplorerPage() {
  const { nodes, edges } = useMemo(() => buildTrustGraph(), []);
  const [selected, setSelected] = useState<{ id: string; data: GraphNodeData } | null>(null);
  const [activeRing, setActiveRing] = useState<string | null>(null);

  const highlighted = activeRing ? getRingMemberIds(activeRing) : undefined;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium text-[var(--color-text-dim)]">Highlight ring:</span>
        <button
          onClick={() => setActiveRing(null)}
          className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
            activeRing === null
              ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/15 text-[var(--color-accent)]'
              : 'border-[var(--color-border)] text-[var(--color-text-dim)] hover:text-[var(--color-text)]'
          }`}
        >
          None
        </button>
        {fraudRings.map((r) => (
          <button
            key={r.id}
            onClick={() => setActiveRing(r.id)}
            className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
              activeRing === r.id
                ? 'border-[var(--color-critical)] bg-[var(--color-critical)]/15 text-[var(--color-critical)]'
                : 'border-[var(--color-border)] text-[var(--color-text-dim)] hover:text-[var(--color-text)]'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <GraphCanvas
            nodes={nodes}
            edges={edges}
            highlightedIds={highlighted}
            onNodeClick={(id, data) => setSelected({ id, data })}
            height={620}
          />
        </div>
        {selected && (
          <NodeInspector nodeId={selected.id} data={selected.data} onClose={() => setSelected(null)} />
        )}
      </div>
    </div>
  );
}
