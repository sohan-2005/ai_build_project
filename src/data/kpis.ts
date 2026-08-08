import type { KPISnapshot, TrustHealth } from './models';

export const kpiSnapshot: KPISnapshot = {
  "fraudBlockedAmount": 1119616.16,
  "fraudBlockedDelta": 18.4,
  "falsePositiveRate": 3.1,
  "falsePositiveDelta": -0.6,
  "avgResolutionMins": 4.2,
  "avgResolutionDelta": -22.0,
  "costPerDecision": 0.34,
  "costPerDecisionDelta": -4.0
};

export const trustHealth: TrustHealth = {
  "demographicParityGap": 0.021,
  "equalOpportunityGap": 0.034,
  "humanOverrideRate": 6.8,
  "modelDriftScore": 12
};

export const riskTrend = [
  {
    "day": "Aug 1",
    "flagged": 5,
    "cleared": 1,
    "blockedValue": 73732
  },
  {
    "day": "Aug 2",
    "flagged": 9,
    "cleared": 1,
    "blockedValue": 85039
  },
  {
    "day": "Aug 3",
    "flagged": 9,
    "cleared": 2,
    "blockedValue": 82409
  },
  {
    "day": "Aug 4",
    "flagged": 5,
    "cleared": 5,
    "blockedValue": 81938
  },
  {
    "day": "Aug 5",
    "flagged": 9,
    "cleared": 4,
    "blockedValue": 86645
  },
  {
    "day": "Aug 6",
    "flagged": 4,
    "cleared": 1,
    "blockedValue": 86443
  },
  {
    "day": "Aug 7",
    "flagged": 8,
    "cleared": 1,
    "blockedValue": 88197
  },
  {
    "day": "Jul 25",
    "flagged": 3,
    "cleared": 1,
    "blockedValue": 92363
  },
  {
    "day": "Jul 26",
    "flagged": 2,
    "cleared": 2,
    "blockedValue": 93411
  },
  {
    "day": "Jul 27",
    "flagged": 6,
    "cleared": 5,
    "blockedValue": 84519
  },
  {
    "day": "Jul 28",
    "flagged": 8,
    "cleared": 4,
    "blockedValue": 74932
  },
  {
    "day": "Jul 29",
    "flagged": 9,
    "cleared": 1,
    "blockedValue": 98151
  },
  {
    "day": "Jul 30",
    "flagged": 3,
    "cleared": 1,
    "blockedValue": 62505
  },
  {
    "day": "Jul 31",
    "flagged": 5,
    "cleared": 2,
    "blockedValue": 102307
  }
];

export const riskBandDistribution = [
  {
    "band": "Low",
    "value": 22,
    "color": "var(--color-low)"
  },
  {
    "band": "Medium",
    "value": 0,
    "color": "var(--color-medium)"
  },
  {
    "band": "High",
    "value": 78,
    "color": "var(--color-high)"
  },
  {
    "band": "Critical",
    "value": 0,
    "color": "var(--color-critical)"
  }
];
