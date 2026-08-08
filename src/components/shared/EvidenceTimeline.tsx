import { Receipt, Store, Smartphone, Globe, Network, User } from 'lucide-react';
import type { EvidenceItem } from '@/data/models';
import { cn } from '@/lib/utils';

const categoryIcon = {
  transaction: Receipt,
  seller: Store,
  device: Smartphone,
  ip: Globe,
  graph: Network,
  behaviour: User,
};

const severityColor: Record<string, string> = {
  low: 'var(--color-low)',
  medium: 'var(--color-medium)',
  high: 'var(--color-high)',
  critical: 'var(--color-critical)',
};

interface EvidenceTimelineProps {
  evidence: EvidenceItem[];
}

export function EvidenceTimeline({ evidence }: EvidenceTimelineProps) {
  const sorted = [...evidence].sort((a, b) => b.weight - a.weight);

  return (
    <div className="flex flex-col gap-3">
      {sorted.map((item) => {
        const Icon = categoryIcon[item.category];
        const color = severityColor[item.severity];
        return (
          <div key={item.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                style={{ background: `color-mix(in srgb, ${color} 15%, transparent)` }}
              >
                <Icon className="h-3.5 w-3.5" style={{ color }} strokeWidth={1.75} />
              </div>
              <div className="mt-1 w-px flex-1 bg-[var(--color-border)] last:hidden" />
            </div>
            <div className="flex-1 pb-3">
              <div className="mb-1 flex items-center gap-2">
                <span className={cn('text-[10px] font-medium uppercase tracking-wide')} style={{ color }}>
                  {item.category}
                </span>
                <span className="text-[10px] text-[var(--color-text-dim)]">· {item.weight}pt contribution</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--color-text)]">{item.summary}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
