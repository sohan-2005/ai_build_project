import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCustomer, getSeller, getTransaction } from '@/data';
import type { Case } from '@/data/models';
import { RiskScoreBadge } from '@/components/shared/RiskScoreBadge';
import { formatCurrency, formatDateTime } from '@/lib/formatters';
import { useCaseStore } from '@/store/useCaseStore';
import { ChevronRight, Radio } from 'lucide-react';

export function FraudFeed() {
  const navigate = useNavigate();
  const allCases = useCaseStore((s) => s.allCases);
  const releaseNextLiveCase = useCaseStore((s) => s.releaseNextLiveCase);
  const liveCases = useCaseStore((s) => s.liveCases);

  // Drip-feed reserve cases in on an interval so the feed behaves like a live
  // monitoring surface rather than a static snapshot loaded once.
  useEffect(() => {
    const interval = setInterval(() => releaseNextLiveCase(), 15000);
    return () => clearInterval(interval);
  }, [releaseNextLiveCase]);

  const openCases = allCases()
    .filter((c: Case) => c.status === 'open')
    .sort((a: Case, b: Case) => b.riskScore - a.riskScore);

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-[var(--color-text)]">Live Fraud Feed</h2>
          <span className="flex items-center gap-1 rounded-full bg-[var(--color-low)]/15 px-2 py-0.5 text-[10px] font-medium text-[var(--color-low)]">
            <Radio className="h-2.5 w-2.5 animate-pulse" />
            Live
          </span>
        </div>
        <span className="text-xs text-[var(--color-text-dim)]">{openCases.length} open cases</span>
      </div>
      <div className="divide-y divide-[var(--color-border)]">
        {openCases.map((c: Case) => {
          const customer = getCustomer(c.customerId);
          const seller = getSeller(c.sellerId);
          const txn = getTransaction(c.transactionId);
          const isNew = liveCases.some((lc) => lc.id === c.id);
          return (
            <button
              key={c.id}
              onClick={() => navigate(`/workbench/${c.id}`)}
              className="flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-[var(--color-surface-2)]/50"
            >
              <div className="flex items-center gap-4">
                <RiskScoreBadge score={c.riskScore} size="sm" />
                <div className="flex flex-col">
                  <span className="flex items-center gap-1.5 text-sm font-medium text-[var(--color-text)]">
                    {customer?.name} → {seller?.name}
                    {isNew && (
                      <span className="rounded-full bg-[var(--color-accent)]/20 px-1.5 py-0.5 text-[9px] font-semibold text-[var(--color-accent)]">
                        NEW
                      </span>
                    )}
                  </span>
                  <span className="text-xs text-[var(--color-text-dim)]">
                    {c.id} · {txn && formatCurrency(txn.amount)} · {txn && formatDateTime(txn.timestamp)}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium uppercase tracking-wide text-[var(--color-text-dim)]">
                  {c.recommendedAction}
                </span>
                <ChevronRight className="h-4 w-4 text-[var(--color-text-dim)]" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
