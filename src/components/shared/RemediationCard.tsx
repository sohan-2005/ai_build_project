import { ShieldOff, PauseCircle, Eye, CheckCircle2, UserCheck } from 'lucide-react';
import type { RemediationAction } from '@/data/models';
import { applyPrecisionGuardrail } from '@/lib/guardrails';
import { cn } from '@/lib/utils';

const actionConfig: Record<RemediationAction, { icon: any; label: string; desc: string; color: string }> = {
  block: { icon: ShieldOff, label: 'Block Transaction', desc: 'Halt settlement and freeze seller payout', color: 'var(--color-critical)' },
  hold: { icon: PauseCircle, label: 'Hold for Review', desc: 'Pause payout pending manual investigation', color: 'var(--color-high)' },
  monitor: { icon: Eye, label: 'Monitor', desc: 'Allow transaction, flag account for continued tracking', color: 'var(--color-medium)' },
  clear: { icon: CheckCircle2, label: 'Clear', desc: 'No action — transaction proceeds normally', color: 'var(--color-low)' },
};

interface RemediationCardProps {
  action: RemediationAction;
  confidence: number;
  onResolve?: (action: RemediationAction) => void;
  resolved?: boolean;
}

export function RemediationCard({ action, confidence, onResolve, resolved }: RemediationCardProps) {
  const guardrail = applyPrecisionGuardrail(action, confidence);
  const config = actionConfig[guardrail.finalAction];
  const Icon = config.icon;

  return (
    <div className="flex flex-col gap-2">
      {!guardrail.autoApplied && (
        <div className="flex items-start gap-2 rounded-lg border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/8 p-3">
          <UserCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" strokeWidth={1.75} />
          <div>
            <span className="text-[11px] font-semibold text-[var(--color-accent)]">Guardrail: routed to human review</span>
            <p className="text-[11px] leading-relaxed text-[var(--color-text-dim)]">{guardrail.reason}</p>
          </div>
        </div>
      )}

      <div
        className="rounded-lg border p-4"
        style={{ borderColor: `color-mix(in srgb, ${config.color} 35%, transparent)`, background: `color-mix(in srgb, ${config.color} 8%, transparent)` }}
      >
        <div className="mb-2 flex items-center gap-2">
          <Icon className="h-4 w-4" style={{ color: config.color }} strokeWidth={1.75} />
          <span className="text-sm font-semibold text-[var(--color-text)]">
            {guardrail.autoApplied ? 'Recommended Action' : 'Interim Action'}: {config.label}
          </span>
        </div>
        <p className="mb-3 text-xs text-[var(--color-text-dim)]">{config.desc}</p>
        {onResolve && (
          <button
            onClick={() => onResolve(guardrail.finalAction)}
            disabled={resolved}
            className={cn(
              'rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
              resolved
                ? 'cursor-default bg-[var(--color-surface-2)] text-[var(--color-text-dim)]'
                : 'bg-[var(--color-text)] text-[var(--color-bg)] hover:opacity-90'
            )}
          >
            {resolved ? 'Action Applied' : `Apply: ${config.label}`}
          </button>
        )}
      </div>
    </div>
  );
}
