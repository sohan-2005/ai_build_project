import { useNavigate } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import { RiskScoreBadge } from '@/components/shared/RiskScoreBadge';
import type { GraphNodeData } from '@/lib/graphBuilder';
import { cases, fraudRings } from '@/data';

interface NodeInspectorProps {
  nodeId: string;
  data: GraphNodeData;
  onClose: () => void;
}

const riskScoreForBand: Record<string, number> = { low: 15, medium: 50, high: 72, critical: 92 };

export function NodeInspector({ nodeId, data, onClose }: NodeInspectorProps) {
  const navigate = useNavigate();

  const relatedCase = cases.find(
    (c) => c.customerId === nodeId || c.sellerId === nodeId || c.fraudRingId === nodeId
  );
  const ring = data.kind === 'ring' ? fraudRings.find((r) => r.id === nodeId) : undefined;

  return (
    <div className="flex h-full w-80 shrink-0 flex-col rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <span className="text-[10px] font-medium uppercase tracking-wide text-[var(--color-text-dim)]">
            {data.kind}
          </span>
          <h3 className="text-sm font-semibold text-[var(--color-text)]">{data.label}</h3>
        </div>
        <button onClick={onClose} className="rounded-md p-1 text-[var(--color-text-dim)] hover:bg-[var(--color-surface-2)]">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-col gap-3 text-xs">
        <div className="flex items-center justify-between rounded-lg bg-[var(--color-surface-2)]/60 px-3 py-2">
          <span className="text-[var(--color-text-dim)]">{data.sublabel}</span>
          {data.riskBand && <RiskScoreBadge score={riskScoreForBand[data.riskBand]} size="sm" showScore={false} />}
        </div>

        {ring && (
          <div className="flex flex-col gap-1.5 rounded-lg border border-[var(--color-critical)]/30 bg-[color-mix(in_srgb,var(--color-critical)_8%,transparent)] p-3">
            <span className="text-[11px] font-medium text-[var(--color-critical)]">Detected Pattern</span>
            <p className="text-[11px] leading-relaxed text-[var(--color-text-dim)]">{ring.pattern}</p>
            <span className="mt-1 text-[11px] text-[var(--color-text-dim)]">
              Exposure: <b className="text-[var(--color-text)]">₹{ring.totalExposure.toLocaleString('en-IN')}</b>
            </span>
          </div>
        )}

        {relatedCase && (
          <button
            onClick={() => navigate(`/workbench/${relatedCase.id}`)}
            className="flex items-center justify-between rounded-lg border border-[var(--color-border)] px-3 py-2.5 text-left transition-colors hover:bg-[var(--color-surface-2)]"
          >
            <div className="flex flex-col">
              <span className="text-xs font-medium text-[var(--color-text)]">Open Investigation</span>
              <span className="text-[10px] text-[var(--color-text-dim)]">{relatedCase.id}</span>
            </div>
            <ArrowRight className="h-4 w-4 text-[var(--color-text-dim)]" />
          </button>
        )}
      </div>
    </div>
  );
}
