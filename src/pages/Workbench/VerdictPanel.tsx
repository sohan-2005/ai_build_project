import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Loader2 } from 'lucide-react';
import { RiskScoreBadge } from '@/components/shared/RiskScoreBadge';
import { ConfidenceMeter } from '@/components/shared/ConfidenceMeter';
import { RemediationCard } from '@/components/shared/RemediationCard';
import { generateExplanation } from '@/lib/apiClient';
import { getFraudRing } from '@/data';
import { APPEAL_SLA_HOURS, slaStatus } from '@/lib/guardrails';
import { cn } from '@/lib/utils';
import type { Case, RemediationAction } from '@/data/models';

interface VerdictPanelProps {
  caseData: Case;
  onResolve: (action: RemediationAction) => void;
  resolved: boolean;
}

type ExplanationState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'done'; text: string; model: string };

export function VerdictPanel({ caseData, onResolve, resolved }: VerdictPanelProps) {
  const [explanation, setExplanation] = useState<ExplanationState>({ status: 'loading' });
  const sla = slaStatus(caseData.createdAt);

  useEffect(() => {
    let cancelled = false;
    setExplanation({ status: 'loading' });

    const ring = caseData.fraudRingId ? getFraudRing(caseData.fraudRingId) : undefined;

    generateExplanation({
      riskScore: caseData.riskScore,
      confidence: caseData.confidence,
      recommendedAction: caseData.recommendedAction,
      evidence: caseData.evidence.map((e) => ({
        category: e.category,
        summary: e.summary,
        weight: e.weight,
        severity: e.severity,
      })),
      ringPattern: ring?.pattern,
    })
      .then((res) => {
        if (!cancelled) setExplanation({ status: 'done', text: res.explanation, model: res.model });
      })
      .catch(() => {
        if (!cancelled) setExplanation({ status: 'error' });
      });

    return () => {
      cancelled = true;
    };
  }, [caseData]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wide text-[var(--color-text-dim)]">Risk Assessment</span>
        <RiskScoreBadge score={caseData.riskScore} size="lg" />
      </div>

      <ConfidenceMeter value={caseData.confidence} />

      <div className="rounded-lg bg-[var(--color-surface-2)]/60 p-3">
        <div className="mb-1 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wide text-[var(--color-text-dim)]">
            <Sparkles className="h-3 w-3 text-[var(--color-accent)]" />
            AI Explanation
          </span>
          {explanation.status === 'done' && (
            <span className="text-[9px] text-[var(--color-text-dim)]">{explanation.model}</span>
          )}
        </div>

        {explanation.status === 'loading' && (
          <div className="flex items-center gap-2 py-1 text-xs text-[var(--color-text-dim)]">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Generating explanation…
          </div>
        )}
        {explanation.status === 'error' && (
          <p className="text-xs leading-relaxed text-[var(--color-text)]">
            {caseData.explanation}
            <span className="mt-1 block text-[10px] text-[var(--color-text-dim)]">
              (Live generation unavailable — confirm GROQ_API_KEY is set in server/.env and the proxy is running.
              Showing last-known explanation.)
            </span>
          </p>
        )}
        {explanation.status === 'done' && (
          <p className="text-xs leading-relaxed text-[var(--color-text)]">{explanation.text}</p>
        )}
      </div>

      <RemediationCard action={caseData.recommendedAction} confidence={caseData.confidence} onResolve={onResolve} resolved={resolved} />

      {caseData.appealAvailable && (
        <div className="flex items-center justify-between rounded-lg border border-[var(--color-border)] px-3 py-2">
          <span className="text-[11px] text-[var(--color-text-dim)]">
            Appeal available · human review within {APPEAL_SLA_HOURS}h SLA
          </span>
          <span
            className={cn(
              'rounded-full px-2 py-0.5 text-[10px] font-medium',
              sla.breached
                ? 'bg-[var(--color-critical)]/15 text-[var(--color-critical)]'
                : 'bg-[var(--color-accent)]/15 text-[var(--color-accent)]'
            )}
          >
            {sla.breached ? 'SLA breached' : `${sla.hoursRemaining}h remaining`}
          </span>
        </div>
      )}
    </motion.div>
  );
}
