import { useState } from 'react';
import { X, Send, Loader2, CheckCircle2 } from 'lucide-react';
import type { Case } from '@/data/models';
import { getCustomer, getSeller } from '@/data';
import { sendAppealEmail, sendAppealSms } from '@/lib/apiClient';
import { formatDateTime } from '@/lib/formatters';

interface AppealDrawerProps {
  caseData: Case;
  onClose: () => void;
}

export function AppealDrawer({ caseData, onClose }: AppealDrawerProps) {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<{ channel: string; ok: boolean }[]>([]);
  const [error, setError] = useState<string | null>(null);

  const customer = getCustomer(caseData.customerId);
  const seller = getSeller(caseData.sellerId);
  const appeal = caseData.appeal;

  const notifyDecision = async (decision: 'upheld' | 'overturned') => {
    setSending(true);
    setError(null);
    const results: { channel: string; ok: boolean }[] = [];
    const subject = `TrustGraph Appeal Decision — ${caseData.id}`;
    const message =
      decision === 'overturned'
        ? `Your appeal for case ${caseData.id} has been reviewed and the hold has been lifted. Your account is fully active.`
        : `Your appeal for case ${caseData.id} has been reviewed. The original decision has been upheld. You may contact support for further clarification.`;

    try {
      await sendAppealEmail('demo-recipient@example.com', subject, message);
      results.push({ channel: 'Email (SendGrid)', ok: true });
    } catch (e) {
      results.push({ channel: 'Email (SendGrid)', ok: false });
      setError(e instanceof Error ? e.message : 'Email send failed');
    }

    try {
      await sendAppealSms('+911234567890', message);
      results.push({ channel: 'SMS (Twilio)', ok: true });
    } catch (e) {
      results.push({ channel: 'SMS (Twilio)', ok: false });
      setError((prev) => prev ?? (e instanceof Error ? e.message : 'SMS send failed'));
    }

    setSent(results);
    setSending(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-[var(--color-border)] bg-[var(--color-surface)] p-6"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[var(--color-text)]">Appeal Review</h2>
          <button onClick={onClose} className="rounded-md p-1 text-[var(--color-text-dim)] hover:bg-[var(--color-surface-2)]">
            <X className="h-4 w-4" />
          </button>
        </div>

        {appeal ? (
          <div className="flex flex-1 flex-col gap-4">
            <div className="rounded-lg bg-[var(--color-surface-2)]/60 p-3 text-xs">
              <div className="mb-1 flex justify-between text-[var(--color-text-dim)]">
                <span>Submitted by</span>
                <span className="text-[var(--color-text)]">{appeal.submittedBy}</span>
              </div>
              <div className="mb-1 flex justify-between text-[var(--color-text-dim)]">
                <span>Submitted at</span>
                <span className="text-[var(--color-text)]">{formatDateTime(appeal.submittedAt)}</span>
              </div>
              <div className="mt-2 border-t border-[var(--color-border)] pt-2 text-[var(--color-text)]">
                {appeal.reason}
              </div>
            </div>

            <div className="text-xs text-[var(--color-text-dim)]">
              Customer: {customer?.name} · Seller: {seller?.name}
            </div>

            <div className="mt-auto flex flex-col gap-2">
              {sent.length > 0 && (
                <div className="flex flex-col gap-1.5 rounded-lg border border-[var(--color-border)] p-3">
                  {sent.map((s) => (
                    <div key={s.channel} className="flex items-center gap-2 text-[11px]">
                      {s.ok ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-low)]" />
                      ) : (
                        <X className="h-3.5 w-3.5 text-[var(--color-critical)]" />
                      )}
                      <span className={s.ok ? 'text-[var(--color-text)]' : 'text-[var(--color-critical)]'}>
                        {s.channel} {s.ok ? 'sent' : 'failed'}
                      </span>
                    </div>
                  ))}
                  {error && (
                    <p className="text-[10px] text-[var(--color-text-dim)]">
                      {error} — confirm `server/index.js` is running and keys are valid.
                    </p>
                  )}
                </div>
              )}

              <button
                onClick={() => notifyDecision('overturned')}
                disabled={sending}
                className="flex items-center justify-center gap-2 rounded-md bg-[var(--color-low)] px-3 py-2 text-xs font-medium text-[var(--color-bg)] disabled:opacity-50"
              >
                {sending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                Overturn &amp; Notify
              </button>
              <button
                onClick={() => notifyDecision('upheld')}
                disabled={sending}
                className="flex items-center justify-center gap-2 rounded-md border border-[var(--color-border)] px-3 py-2 text-xs font-medium text-[var(--color-text)] disabled:opacity-50"
              >
                {sending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                Uphold &amp; Notify
              </button>
            </div>
          </div>
        ) : (
          <p className="text-xs text-[var(--color-text-dim)]">No appeal has been filed for this case.</p>
        )}
      </div>
    </div>
  );
}
