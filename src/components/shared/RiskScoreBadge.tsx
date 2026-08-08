import { cn } from '@/lib/utils';
import { riskBandFromScore } from '@/lib/formatters';
import type { RiskBand } from '@/data/models';

const bandStyles: Record<RiskBand, string> = {
  low: 'bg-[color-mix(in_srgb,var(--color-low)_15%,transparent)] text-[var(--color-low)] border-[color-mix(in_srgb,var(--color-low)_35%,transparent)]',
  medium: 'bg-[color-mix(in_srgb,var(--color-medium)_15%,transparent)] text-[var(--color-medium)] border-[color-mix(in_srgb,var(--color-medium)_35%,transparent)]',
  high: 'bg-[color-mix(in_srgb,var(--color-high)_15%,transparent)] text-[var(--color-high)] border-[color-mix(in_srgb,var(--color-high)_35%,transparent)]',
  critical: 'bg-[color-mix(in_srgb,var(--color-critical)_15%,transparent)] text-[var(--color-critical)] border-[color-mix(in_srgb,var(--color-critical)_35%,transparent)]',
};

const bandLabels: Record<RiskBand, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  critical: 'Critical',
};

interface RiskScoreBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showScore?: boolean;
}

export function RiskScoreBadge({ score, size = 'md', showScore = true }: RiskScoreBadgeProps) {
  const band = riskBandFromScore(score);
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border font-medium tabular-nums',
        bandStyles[band],
        size === 'sm' && 'px-1.5 py-0.5 text-[11px]',
        size === 'md' && 'px-2 py-1 text-xs',
        size === 'lg' && 'px-3 py-1.5 text-sm'
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {bandLabels[band]}
      {showScore && <span className="opacity-70">· {score}</span>}
    </span>
  );
}
