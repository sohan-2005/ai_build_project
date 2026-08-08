import { create } from 'zustand';
import type { RemediationAction } from '@/data/models';
import { cases as seedCases } from '@/data/cases';
import type { Case } from '@/data/models';

// A small reserve pool of additional cases, held back from the initial seed
// and drip-fed into the live feed on an interval — this is what makes the
// dashboard behave like a live monitoring surface instead of a static snapshot.
// In production this would be a websocket/SSE stream from the risk engine;
// here it's a deterministic client-side timer over realistic pre-built cases.
const reservePool: Case[] = [
  {
    id: 'CASE-9007',
    transactionId: 'TXN-50013',
    customerId: 'CUS-1002',
    sellerId: 'SEL-207',
    deliveryPartnerId: 'DLP-301',
    riskScore: 83,
    confidence: 79,
    status: 'open',
    recommendedAction: 'hold',
    fraudRingId: 'RING-01',
    appealAvailable: true,
    createdAt: new Date().toISOString(),
    investigationSteps: seedCases[0].investigationSteps,
    explanation:
      'Same customer as CASE-9001 transacting with a second seller within RING-01 in the same session — consistent with the ring rotating through sellers to spread exposure.',
    evidence: seedCases[0].evidence,
    auditLog: [
      { id: 'AL-live-1', timestamp: new Date().toISOString(), actor: 'AI Engine', action: 'Case opened automatically — risk score 83.' },
    ],
  },
  {
    id: 'CASE-9008',
    transactionId: 'TXN-50014',
    customerId: 'CUS-1005',
    sellerId: 'SEL-202',
    deliveryPartnerId: 'DLP-301',
    riskScore: 91,
    confidence: 88,
    status: 'open',
    recommendedAction: 'block',
    fraudRingId: 'RING-01',
    appealAvailable: true,
    createdAt: new Date().toISOString(),
    investigationSteps: seedCases[1].investigationSteps,
    explanation:
      'Fourth transaction in 48 hours between RING-01 members and Zenith Mobile Traders — the ring is actively transacting, not a one-off.',
    evidence: seedCases[1].evidence,
    auditLog: [
      { id: 'AL-live-2', timestamp: new Date().toISOString(), actor: 'AI Engine', action: 'Case opened automatically — risk score 91.' },
    ],
  },
];

interface CaseStore {
  investigationComplete: Record<string, boolean>; // caseId -> has the sequence finished playing
  markInvestigationComplete: (caseId: string) => void;
  resolvedActions: Record<string, RemediationAction>; // caseId -> action taken this session
  resolveCase: (caseId: string, action: RemediationAction) => void;

  liveCases: Case[]; // cases drip-fed in after initial load
  reserveIndex: number;
  releaseNextLiveCase: () => void;
  allCases: () => Case[];
}

export const useCaseStore = create<CaseStore>((set, get) => ({
  investigationComplete: {},
  markInvestigationComplete: (caseId) =>
    set((s) => ({ investigationComplete: { ...s.investigationComplete, [caseId]: true } })),
  resolvedActions: {},
  resolveCase: (caseId, action) =>
    set((s) => ({ resolvedActions: { ...s.resolvedActions, [caseId]: action } })),

  liveCases: [],
  reserveIndex: 0,
  releaseNextLiveCase: () =>
    set((s) => {
      if (s.reserveIndex >= reservePool.length) return s;
      const next = { ...reservePool[s.reserveIndex], createdAt: new Date().toISOString() };
      return { liveCases: [...s.liveCases, next], reserveIndex: s.reserveIndex + 1 };
    }),
  allCases: () => [...seedCases, ...get().liveCases],
}));
