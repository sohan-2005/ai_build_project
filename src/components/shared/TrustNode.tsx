import { Handle, Position, type NodeProps } from 'reactflow';
import { User, Store, Smartphone, Globe, Network } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { GraphNodeData } from '@/lib/graphBuilder';

const iconMap = {
  customer: User,
  seller: Store,
  device: Smartphone,
  ip: Globe,
  ring: Network,
};

const riskDot: Record<string, string> = {
  low: 'bg-[var(--color-low)]',
  medium: 'bg-[var(--color-medium)]',
  high: 'bg-[var(--color-high)]',
  critical: 'bg-[var(--color-critical)]',
};

export function TrustNode({ data, selected }: NodeProps<GraphNodeData>) {
  const Icon = iconMap[data.kind];
  const isRing = data.kind === 'ring';

  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-lg border px-3 py-2 shadow-sm transition-all',
        isRing
          ? 'border-[var(--color-critical)] bg-[color-mix(in_srgb,var(--color-critical)_12%,var(--color-surface))]'
          : 'border-[var(--color-border)] bg-[var(--color-surface)]',
        selected && 'ring-2 ring-[var(--color-accent)]'
      )}
      style={{ minWidth: 150 }}
    >
      <Handle type="target" position={Position.Left} style={{ opacity: 0 }} />
      <Handle type="source" position={Position.Right} style={{ opacity: 0 }} />
      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--color-surface-2)]">
        <Icon className="h-3.5 w-3.5 text-[var(--color-text-dim)]" strokeWidth={1.75} />
      </div>
      <div className="flex min-w-0 flex-col leading-tight">
        <span className="truncate text-[11px] font-medium text-[var(--color-text)]" style={{ maxWidth: 130 }}>
          {data.label}
        </span>
        <span className="truncate text-[10px] text-[var(--color-text-dim)]" style={{ maxWidth: 130 }}>
          {data.sublabel}
        </span>
      </div>
      {data.riskBand && <span className={cn('ml-auto h-2 w-2 shrink-0 rounded-full', riskDot[data.riskBand])} />}
    </div>
  );
}
