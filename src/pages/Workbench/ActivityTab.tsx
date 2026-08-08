import { Bot, UserCircle } from 'lucide-react';
import type { Case } from '@/data/models';
import { formatDateTime } from '@/lib/formatters';

interface ActivityTabProps {
  caseData: Case;
}

export function ActivityTab({ caseData }: ActivityTabProps) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <h3 className="mb-4 text-sm font-semibold text-[var(--color-text)]">Immutable Audit Trail</h3>
      <div className="flex flex-col gap-4">
        {caseData.auditLog.map((entry) => {
          const isAi = entry.actor === 'AI Engine';
          return (
            <div key={entry.id} className="flex gap-3">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-2)]">
                {isAi ? (
                  <Bot className="h-3.5 w-3.5 text-[var(--color-accent)]" strokeWidth={1.75} />
                ) : (
                  <UserCircle className="h-3.5 w-3.5 text-[var(--color-text-dim)]" strokeWidth={1.75} />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-[var(--color-text)]">{entry.actor}</span>
                  <span className="text-[10px] text-[var(--color-text-dim)]">{formatDateTime(entry.timestamp)}</span>
                </div>
                <p className="text-xs text-[var(--color-text-dim)]">{entry.action}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
