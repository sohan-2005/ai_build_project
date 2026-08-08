import { type LucideIcon, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KPICardProps {
  label: string;
  value: string;
  delta?: number; // positive or negative %; sign convention decided by caller via `deltaGood`
  deltaGood?: 'up' | 'down'; // which direction counts as "good" for coloring
  icon: LucideIcon;
  sublabel?: string;
}

export function KPICard({ label, value, delta, deltaGood = 'up', icon: Icon, sublabel }: KPICardProps) {
  const isPositive = (delta ?? 0) >= 0;
  const isGood = deltaGood === 'up' ? isPositive : !isPositive;

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wide text-[var(--color-text-dim)]">{label}</span>
        <div className="rounded-lg bg-[var(--color-surface-2)] p-1.5">
          <Icon className="h-4 w-4 text-[var(--color-text-dim)]" strokeWidth={1.75} />
        </div>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-semibold tabular-nums text-[var(--color-text)]">{value}</span>
        {delta !== undefined && (
          <span
            className={cn(
              'flex items-center gap-0.5 text-xs font-medium tabular-nums',
              isGood ? 'text-[var(--color-low)]' : 'text-[var(--color-critical)]'
            )}
          >
            {isPositive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
            {Math.abs(delta).toFixed(1)}%
          </span>
        )}
      </div>
      {sublabel && <span className="text-xs text-[var(--color-text-dim)]">{sublabel}</span>}
    </div>
  );
}
