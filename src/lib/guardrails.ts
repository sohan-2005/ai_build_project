import type { RemediationAction, Case } from '@/data/models';

// ---------------------------------------------------------------------------
// Accuracy Threshold guardrail (brief, "Guardrails you must respect"):
// automated HARD actions (suspend/block, payout freeze) require >=95% precision
// against historical labels. Below that, the system must route to a human
// investigator instead of auto-acting. Confidence is our proxy for precision
// here since this MVP has no held-out label set to compute true precision against.
// ---------------------------------------------------------------------------
export const PRECISION_THRESHOLD = 95;

export type GuardrailOutcome = {
  finalAction: RemediationAction;
  autoApplied: boolean; // false => held for mandatory human review
  reason: string;
};

const HARD_ACTIONS: RemediationAction[] = ['block'];

export function applyPrecisionGuardrail(recommendedAction: RemediationAction, confidence: number): GuardrailOutcome {
  const isHardAction = HARD_ACTIONS.includes(recommendedAction);

  if (isHardAction && confidence < PRECISION_THRESHOLD) {
    return {
      finalAction: 'hold',
      autoApplied: false,
      reason: `Model confidence ${confidence}% is below the ${PRECISION_THRESHOLD}% precision threshold required for automated hard actions. Routed to human investigator per guardrail policy.`,
    };
  }

  if (isHardAction) {
    return {
      finalAction: recommendedAction,
      autoApplied: true,
      reason: `Confidence ${confidence}% meets the ${PRECISION_THRESHOLD}% threshold — automated action permitted.`,
    };
  }

  return {
    finalAction: recommendedAction,
    autoApplied: true,
    reason: 'Soft intervention — does not require the hard-action precision gate.',
  };
}

// ---------------------------------------------------------------------------
// Livelihood guardrail: every action affecting income must be appealable,
// time-bound, and reviewed within a defined SLA.
// ---------------------------------------------------------------------------
export const APPEAL_SLA_HOURS = 48;

export function appealDeadline(createdAtIso: string): Date {
  const created = new Date(createdAtIso);
  return new Date(created.getTime() + APPEAL_SLA_HOURS * 60 * 60 * 1000);
}

export function slaStatus(createdAtIso: string): { hoursRemaining: number; breached: boolean } {
  const deadline = appealDeadline(createdAtIso);
  const msRemaining = deadline.getTime() - Date.now();
  return { hoursRemaining: Math.round(msRemaining / (60 * 60 * 1000)), breached: msRemaining < 0 };
}

// ---------------------------------------------------------------------------
// Fairness: action-rate parity across seller tenure cohorts, so the system
// doesn't just concentrate hard actions on small/new sellers.
// ---------------------------------------------------------------------------
export interface TenureCohortStat {
  cohort: string;
  totalCases: number;
  hardActionRate: number; // % of cases in this cohort resulting in block
}

export function computeTenureFairness(cases: Case[], sellerJoinedAt: Record<string, string>): TenureCohortStat[] {
  const cohorts: Record<string, { total: number; hard: number }> = {
    'New (<6mo)': { total: 0, hard: 0 },
    'Established (6mo-2y)': { total: 0, hard: 0 },
    'Veteran (2y+)': { total: 0, hard: 0 },
  };

  const now = new Date('2026-08-08').getTime();
  cases.forEach((c) => {
    const joined = sellerJoinedAt[c.sellerId];
    if (!joined) return;
    const ageDays = (now - new Date(joined).getTime()) / (1000 * 60 * 60 * 24);
    const key = ageDays < 180 ? 'New (<6mo)' : ageDays < 730 ? 'Established (6mo-2y)' : 'Veteran (2y+)';
    cohorts[key].total += 1;
    if (c.recommendedAction === 'block') cohorts[key].hard += 1;
  });

  return Object.entries(cohorts).map(([cohort, v]) => ({
    cohort,
    totalCases: v.total,
    hardActionRate: v.total > 0 ? Math.round((v.hard / v.total) * 100) : 0,
  }));
}
