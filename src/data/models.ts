export type RiskBand = 'low' | 'medium' | 'high' | 'critical';
export type IPReputation = 'clean' | 'flagged' | 'known-proxy';
export type TxnStatus = 'flagged' | 'cleared' | 'pending';
export type CaseStatus = 'open' | 'resolved' | 'appealed';
export type RemediationAction = 'block' | 'hold' | 'monitor' | 'clear';
export type EvidenceCategory = 'transaction' | 'seller' | 'device' | 'ip' | 'graph' | 'behaviour';

export interface Customer {
  id: string;
  name: string;
  email: string;
  city: string;
  joinedAt: string;
  riskBand: RiskBand;
  deviceIds: string[];
  totalOrders: number;
  accountAgeDays: number;
}

export interface Seller {
  id: string;
  name: string;
  category: string;
  city: string;
  joinedAt: string;
  riskBand: RiskBand;
  returnRate: number; // 0-1
  disputeCount: number;
  gmvLast90d: number;
  gstin: string;
}

export interface DeliveryPartner {
  id: string;
  name: string;
  city: string;
  riskBand: RiskBand;
  deliveriesCompleted: number;
  codMismatchRate: number; // 0-1
}

export interface Device {
  id: string;
  fingerprint: string;
  os: string;
  linkedCustomerIds: string[];
  ipIds: string[];
  firstSeenAt: string;
}

export interface IPRecord {
  id: string;
  address: string;
  reputation: IPReputation;
  linkedDeviceIds: string[];
  geo: string;
  isp: string;
}

export interface Transaction {
  id: string;
  customerId: string;
  sellerId: string;
  deliveryPartnerId: string;
  amount: number;
  timestamp: string;
  status: TxnStatus;
  paymentMethod: string;
}

export interface FraudRing {
  id: string;
  label: string;
  memberType: 'customer' | 'seller' | 'mixed';
  customerIds: string[];
  sellerIds: string[];
  sharedDeviceIds: string[];
  sharedIpIds: string[];
  totalExposure: number;
  detectedAt: string;
  pattern: string;
}

export interface EvidenceItem {
  id: string;
  category: EvidenceCategory;
  summary: string;
  weight: number; // contribution to score, 0-100
  severity: RiskBand;
}

export interface InvestigationStep {
  id: string;
  label: string;
  durationMs: number;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  actor: string; // 'AI Engine' | analyst name
  action: string;
}

export interface Appeal {
  id: string;
  caseId: string;
  submittedBy: string;
  submittedAt: string;
  reason: string;
  status: 'pending' | 'upheld' | 'overturned';
}

export interface Case {
  id: string;
  transactionId: string;
  customerId: string;
  sellerId: string;
  deliveryPartnerId: string;
  riskScore: number; // 0-100
  confidence: number; // 0-100
  status: CaseStatus;
  recommendedAction: RemediationAction;
  fraudRingId?: string;
  evidence: EvidenceItem[];
  investigationSteps: InvestigationStep[];
  auditLog: AuditEntry[];
  appealAvailable: boolean;
  appeal?: Appeal;
  createdAt: string;
  explanation: string;
}

export interface KPISnapshot {
  fraudBlockedAmount: number;
  fraudBlockedDelta: number; // % vs last period
  falsePositiveRate: number;
  falsePositiveDelta: number;
  avgResolutionMins: number;
  avgResolutionDelta: number;
  costPerDecision: number;
  costPerDecisionDelta: number;
}

export interface TrustHealth {
  demographicParityGap: number; // 0-1, lower better
  equalOpportunityGap: number;
  humanOverrideRate: number;
  modelDriftScore: number; // 0-100, lower better
}
