import { useState, useEffect, useCallback } from 'react';
import { ShieldQuestion, Loader2, RefreshCw } from 'lucide-react';
import {
  checkIpReputation,
  verifyGstin,
  checkEmailRisk,
  type IpReputationResult,
  type GstinResult,
  type EmailRiskResult,
} from '@/lib/apiClient';

interface IdentityIntelPanelProps {
  ipAddress: string;
  gstin?: string; // sellers only
  email?: string; // customers only
}

type FetchState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'done'; data: T };

export function IdentityIntelPanel({ ipAddress, gstin, email }: IdentityIntelPanelProps) {
  const [ipState, setIpState] = useState<FetchState<IpReputationResult>>({ status: 'idle' });
  const [gstinState, setGstinState] = useState<FetchState<GstinResult>>({ status: 'idle' });
  const [emailState, setEmailState] = useState<FetchState<EmailRiskResult>>({ status: 'idle' });

  const runIpCheck = useCallback(async () => {
    setIpState({ status: 'loading' });
    try {
      const data = await checkIpReputation(ipAddress);
      setIpState({ status: 'done', data });
    } catch (err) {
      setIpState({ status: 'error', message: err instanceof Error ? err.message : 'Lookup failed' });
    }
  }, [ipAddress]);

  const runGstinCheck = useCallback(async () => {
    if (!gstin) return;
    setGstinState({ status: 'loading' });
    try {
      const data = await verifyGstin(gstin);
      setGstinState({ status: 'done', data });
    } catch (err) {
      setGstinState({ status: 'error', message: err instanceof Error ? err.message : 'Lookup failed' });
    }
  }, [gstin]);

  const runEmailCheck = useCallback(async () => {
    if (!email) return;
    setEmailState({ status: 'loading' });
    try {
      const data = await checkEmailRisk(email);
      setEmailState({ status: 'done', data });
    } catch (err) {
      setEmailState({ status: 'error', message: err instanceof Error ? err.message : 'Lookup failed' });
    }
  }, [email]);

  // Fire all live lookups automatically as soon as this case's evidence is viewed.
  useEffect(() => {
    runIpCheck();
    runGstinCheck();
    runEmailCheck();
  }, [runIpCheck, runGstinCheck, runEmailCheck]);

  const anyLoading = ipState.status === 'loading' || gstinState.status === 'loading' || emailState.status === 'loading';

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <div className="mb-4 flex items-center gap-2">
        <ShieldQuestion className="h-4 w-4 text-[var(--color-accent)]" strokeWidth={1.75} />
        <h3 className="text-sm font-semibold text-[var(--color-text)]">Identity &amp; Device Intelligence</h3>
        <span className="ml-auto rounded-full bg-[var(--color-surface-2)] px-2 py-0.5 text-[10px] font-medium text-[var(--color-text-dim)]">
          {anyLoading ? 'Fetching…' : 'Live'}
        </span>
      </div>

      {/* IP reputation — AbuseIPDB */}
      <div className="mb-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)]/40 p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium text-[var(--color-text)]">IP Reputation (AbuseIPDB)</span>
          <button
            onClick={runIpCheck}
            disabled={ipState.status === 'loading'}
            className="flex items-center gap-1 rounded-md border border-[var(--color-border)] px-2 py-1 text-[11px] text-[var(--color-text-dim)] hover:text-[var(--color-text)] disabled:opacity-50"
          >
            {ipState.status === 'loading' ? <Loader2 className="h-3 w-3 animate-spin" /> : <RefreshCw className="h-3 w-3" />}
            {ipAddress}
          </button>
        </div>
        {ipState.status === 'error' && (
          <p className="text-[11px] text-[var(--color-critical)]">
            {ipState.message}. Make sure the local proxy server (`server/index.js`) is running.
          </p>
        )}
        {ipState.status === 'done' && (
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-[var(--color-text-dim)]">
            <span>Abuse confidence: <b className="text-[var(--color-text)]">{ipState.data.abuseConfidenceScore}%</b></span>
            <span>Total reports: <b className="text-[var(--color-text)]">{ipState.data.totalReports}</b></span>
            <span>ISP: <b className="text-[var(--color-text)]">{ipState.data.isp}</b></span>
            <span>Tor exit: <b className="text-[var(--color-text)]">{ipState.data.isTor ? 'Yes' : 'No'}</b></span>
          </div>
        )}
        {ipState.status === 'loading' && <p className="text-[11px] text-[var(--color-text-dim)]">Querying AbuseIPDB…</p>}
      </div>

      {/* Disposable email — DeBounce */}
      {email && (
        <div className="mb-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)]/40 p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--color-text)]">Email Risk (DeBounce)</span>
            <button
              onClick={runEmailCheck}
              disabled={emailState.status === 'loading'}
              className="flex items-center gap-1 rounded-md border border-[var(--color-border)] px-2 py-1 text-[11px] text-[var(--color-text-dim)] hover:text-[var(--color-text)] disabled:opacity-50"
            >
              {emailState.status === 'loading' ? <Loader2 className="h-3 w-3 animate-spin" /> : <RefreshCw className="h-3 w-3" />}
              {email}
            </button>
          </div>
          {emailState.status === 'error' && (
            emailState.message.includes('not configured') ? (
              <p className="text-[11px] text-[var(--color-text-dim)]">Not configured for this deployment.</p>
            ) : (
              <p className="text-[11px] text-[var(--color-critical)]">{emailState.message}</p>
            )
          )}
          {emailState.status === 'done' && (
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-[var(--color-text-dim)]">
              <span>
                Disposable:{' '}
                <b className={emailState.data.disposable ? 'text-[var(--color-critical)]' : 'text-[var(--color-text)]'}>
                  {emailState.data.disposable ? 'Yes' : 'No'}
                </b>
              </span>
              <span>Free provider: <b className="text-[var(--color-text)]">{emailState.data.free ? 'Yes' : 'No'}</b></span>
              <span>Role-based: <b className="text-[var(--color-text)]">{emailState.data.role ? 'Yes' : 'No'}</b></span>
              <span>Safe to send: <b className="text-[var(--color-text)]">{emailState.data.sendSafe ? 'Yes' : 'No'}</b></span>
            </div>
          )}
          {emailState.status === 'loading' && <p className="text-[11px] text-[var(--color-text-dim)]">Checking with DeBounce…</p>}
        </div>
      )}

      {/* GSTIN verification — GSTINCheck.co.in */}
      {gstin && (
        <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-2)]/40 p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--color-text)]">Seller GSTIN Verification</span>
            <button
              onClick={runGstinCheck}
              disabled={gstinState.status === 'loading'}
              className="flex items-center gap-1 rounded-md border border-[var(--color-border)] px-2 py-1 text-[11px] text-[var(--color-text-dim)] hover:text-[var(--color-text)] disabled:opacity-50"
            >
              {gstinState.status === 'loading' ? <Loader2 className="h-3 w-3 animate-spin" /> : <RefreshCw className="h-3 w-3" />}
              {gstin}
            </button>
          </div>
          {gstinState.status === 'error' && <p className="text-[11px] text-[var(--color-critical)]">{gstinState.message}</p>}
          {gstinState.status === 'done' && gstinState.data.data && (
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-[var(--color-text-dim)]">
              <span>Legal name: <b className="text-[var(--color-text)]">{gstinState.data.data.lgnm}</b></span>
              <span>Status: <b className="text-[var(--color-text)]">{gstinState.data.data.sts}</b></span>
              <span>Registered: <b className="text-[var(--color-text)]">{gstinState.data.data.rgdt}</b></span>
            </div>
          )}
          {gstinState.status === 'done' && !gstinState.data.data && (
            <p className="text-[11px] text-[var(--color-text-dim)]">
              {gstinState.data.message ?? 'No matching record in the GSTIN registry (demo seller data is synthetic).'}
            </p>
          )}
          {gstinState.status === 'loading' && <p className="text-[11px] text-[var(--color-text-dim)]">Verifying with GSTIN registry…</p>}
        </div>
      )}
    </div>
  );
}
