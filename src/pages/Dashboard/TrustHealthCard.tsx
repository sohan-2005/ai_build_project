import { trustHealth, kpiSnapshot, cases, sellers } from '@/data';
import { computeTenureFairness } from '@/lib/guardrails';
import { Scale, TimerReset, Gauge } from 'lucide-react';
import { useMemo } from 'react';

function MetricRow({ icon: Icon, label, value, hint }: { icon: any; label: string; value: string; hint: string }) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <div className="flex items-center gap-2.5">
        <Icon className="h-3.5 w-3.5 text-[var(--color-text-dim)]" strokeWidth={1.75} />
        <div className="flex flex-col">
          <span className="text-xs font-medium text-[var(--color-text)]">{label}</span>
          <span className="text-[10px] text-[var(--color-text-dim)]">{hint}</span>
        </div>
      </div>
      <span className="text-sm font-semibold tabular-nums text-[var(--color-text)]">{value}</span>
    </div>
  );
}

export function TrustHealthCard() {
  const tenureFairness = useMemo(() => {
    const sellerJoinedAt = Object.fromEntries(sellers.map((s) => [s.id, s.joinedAt]));
    return computeTenureFairness(cases, sellerJoinedAt);
  }, []);

  const maxRate = Math.max(...tenureFairness.map((c) => c.hardActionRate), 1);

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <div className="mb-1 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[var(--color-text)]">Model Trust &amp; Cost Health</h2>
        <span className="rounded-full bg-[color-mix(in_srgb,var(--color-low)_15%,transparent)] px-2 py-0.5 text-[10px] font-medium text-[var(--color-low)]">
          Within bounds
        </span>
      </div>
      <div className="divide-y divide-[var(--color-border)]">
        <MetricRow
          icon={Scale}
          label="Demographic Parity Gap"
          value={trustHealth.demographicParityGap.toFixed(3)}
          hint="Flag-rate difference across customer segments"
        />
        <MetricRow
          icon={Gauge}
          label="Model Drift Score"
          value={`${trustHealth.modelDriftScore}/100`}
          hint="Feature distribution shift vs training baseline"
        />
        <MetricRow
          icon={TimerReset}
          label="Human Override Rate"
          value={`${trustHealth.humanOverrideRate}%`}
          hint="AI recommendations changed on manual review"
        />
        <MetricRow
          icon={Gauge}
          label="Cost per Decision"
          value={`₹${kpiSnapshot.costPerDecision.toFixed(2)}`}
          hint="Blended compute + review cost per case"
        />
      </div>

      <div className="mt-4 border-t border-[var(--color-border)] pt-4">
        <span className="mb-3 block text-[10px] font-medium uppercase tracking-wide text-[var(--color-text-dim)]">
          Hard-Action Rate by Seller Tenure — Fairness Check
        </span>
        <div className="flex flex-col gap-2">
          {tenureFairness.map((c) => (
            <div key={c.cohort} className="flex items-center gap-2">
              <span className="w-32 shrink-0 text-[11px] text-[var(--color-text-dim)]">{c.cohort}</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--color-surface-2)]">
                <div
                  className="h-full rounded-full bg-[var(--color-accent)]"
                  style={{ width: `${(c.hardActionRate / maxRate) * 100}%` }}
                />
              </div>
              <span className="w-10 shrink-0 text-right text-[11px] tabular-nums text-[var(--color-text)]">
                {c.hardActionRate}%
              </span>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[10px] leading-relaxed text-[var(--color-text-dim)]">
          Per the brief's fairness guardrail — checking hard actions aren't concentrated on new/small sellers.
        </p>
      </div>
    </div>
  );
}
