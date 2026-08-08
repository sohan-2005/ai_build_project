import type { InvestigationStep } from './models';

// The scripted sequence the Workbench plays on mount for every case.
// Durations are tuned for pacing, not realism — this is a UI choreography
// script, not a real pipeline execution trace.
export const standardInvestigationSteps: InvestigationStep[] = [
  { id: 'step-1', label: 'Checking transaction history', durationMs: 650 },
  { id: 'step-2', label: 'Checking seller history', durationMs: 600 },
  { id: 'step-3', label: 'Checking customer behaviour', durationMs: 700 },
  { id: 'step-4', label: 'Checking device fingerprint', durationMs: 550 },
  { id: 'step-5', label: 'Checking IP reputation', durationMs: 500 },
  { id: 'step-6', label: 'Analysing graph relationships', durationMs: 900 },
  { id: 'step-7', label: 'Detecting collusion patterns', durationMs: 850 },
  { id: 'step-8', label: 'Generating explanation', durationMs: 750 },
];
