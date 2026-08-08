import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ScrollText } from 'lucide-react';
import { getCustomer, getSeller } from '@/data';
import type { RemediationAction } from '@/data/models';
import { useCaseStore } from '@/store/useCaseStore';
import { InvestigationSequence } from './InvestigationSequence';
import { VerdictPanel } from './VerdictPanel';
import { EvidenceTab } from './EvidenceTab';
import { GraphFindingsTab } from './GraphFindingsTab';
import { ActivityTab } from './ActivityTab';
import { AppealDrawer } from './AppealDrawer';
import { cn } from '@/lib/utils';

type TabKey = 'evidence' | 'graph' | 'activity';

export function WorkbenchPage() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const allCases = useCaseStore((s) => s.allCases);
  const caseData = caseId ? allCases().find((c) => c.id === caseId) : undefined;

  const investigationComplete = useCaseStore((s) => s.investigationComplete[caseId ?? '']);
  const markInvestigationComplete = useCaseStore((s) => s.markInvestigationComplete);
  const resolvedAction = useCaseStore((s) => s.resolvedActions[caseId ?? '']);
  const resolveCase = useCaseStore((s) => s.resolveCase);

  const [activeTab, setActiveTab] = useState<TabKey>('evidence');
  const [appealOpen, setAppealOpen] = useState(false);

  if (!caseData) {
    return (
      <div className="text-sm text-[var(--color-text-dim)]">
        Case not found.{' '}
        <button className="text-[var(--color-accent)]" onClick={() => navigate('/')}>
          Return to dashboard
        </button>
      </div>
    );
  }

  const customer = getCustomer(caseData.customerId);
  const seller = getSeller(caseData.sellerId);

  if (!investigationComplete) {
    return (
      <div className="flex flex-col gap-4">
        <BackLink onClick={() => navigate('/')} />
        <InvestigationSequence
          steps={caseData.investigationSteps}
          onComplete={() => markInvestigationComplete(caseData.id)}
        />
      </div>
    );
  }

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'evidence', label: 'Evidence' },
    { key: 'graph', label: 'Graph Findings' },
    { key: 'activity', label: 'Activity' },
  ];

  return (
    <div className="flex flex-col gap-4">
      <BackLink onClick={() => navigate('/')} />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-[var(--color-text)]">
            {customer?.name} → {seller?.name}
          </h1>
          <p className="text-xs text-[var(--color-text-dim)]">
            {caseData.id} · Transaction {caseData.transactionId}
          </p>
        </div>
        {caseData.appealAvailable && (
          <button
            onClick={() => setAppealOpen(true)}
            className="flex items-center gap-1.5 rounded-md border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-2)]"
          >
            <ScrollText className="h-3.5 w-3.5" />
            Review Appeal
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="mb-3 flex gap-1 border-b border-[var(--color-border)]">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={cn(
                  'border-b-2 px-3 py-2 text-xs font-medium transition-colors',
                  activeTab === t.key
                    ? 'border-[var(--color-accent)] text-[var(--color-text)]'
                    : 'border-transparent text-[var(--color-text-dim)] hover:text-[var(--color-text)]'
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
          {activeTab === 'evidence' && <EvidenceTab caseData={caseData} />}
          {activeTab === 'graph' && <GraphFindingsTab caseData={caseData} />}
          {activeTab === 'activity' && <ActivityTab caseData={caseData} />}
        </div>

        <VerdictPanel
          caseData={caseData}
          resolved={Boolean(resolvedAction)}
          onResolve={(action: RemediationAction) => resolveCase(caseData.id, action)}
        />
      </div>

      {appealOpen && <AppealDrawer caseData={caseData} onClose={() => setAppealOpen(false)} />}
    </div>
  );
}

function BackLink({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex w-fit items-center gap-1.5 text-xs text-[var(--color-text-dim)] hover:text-[var(--color-text)]"
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      Back to dashboard
    </button>
  );
}
