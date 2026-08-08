// Thin client for the local proxy server (server/index.js).
// The frontend NEVER holds API keys — it only knows this base URL.
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8787';

export interface IpReputationResult {
  ip: string;
  abuseConfidenceScore: number;
  countryCode: string;
  isp: string;
  totalReports: number;
  isTor: boolean;
  lastReportedAt: string | null;
}

export interface GstinResult {
  flag: boolean;
  data?: {
    gstin: string;
    lgnm: string; // legal name
    sts: string; // status: Active / Cancelled etc.
    rgdt: string; // registration date
  };
  message?: string;
}

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API error ${res.status}: ${body}`);
  }
  return res.json() as Promise<T>;
}

export async function checkIpReputation(ip: string): Promise<IpReputationResult> {
  const res = await fetch(`${BASE_URL}/api/ip-reputation?ip=${encodeURIComponent(ip)}`);
  return handle<IpReputationResult>(res);
}

export interface EmailRiskResult {
  email: string;
  disposable: boolean;
  free: boolean;
  role: boolean;
  sendSafe: boolean;
}

export async function checkEmailRisk(email: string): Promise<EmailRiskResult> {
  const res = await fetch(`${BASE_URL}/api/email-risk?email=${encodeURIComponent(email)}`);
  return handle<EmailRiskResult>(res);
}

export async function verifyGstin(gstin: string): Promise<GstinResult> {
  const res = await fetch(`${BASE_URL}/api/gstin-verify?gstin=${encodeURIComponent(gstin)}`);
  return handle<GstinResult>(res);
}

export interface ExplainRequest {
  riskScore: number;
  confidence: number;
  recommendedAction: string;
  evidence: { category: string; summary: string; weight: number; severity: string }[];
  ringPattern?: string;
}

export async function generateExplanation(req: ExplainRequest): Promise<{ explanation: string; model: string }> {
  const res = await fetch(`${BASE_URL}/api/explain`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
  });
  return handle(res);
}

export async function sendAppealSms(to: string, body: string): Promise<{ sid: string; status: string }> {
  const res = await fetch(`${BASE_URL}/api/notify/sms`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ to, body }),
  });
  return handle(res);
}

export async function sendAppealEmail(to: string, subject: string, text: string): Promise<{ status: string }> {
  const res = await fetch(`${BASE_URL}/api/notify/email`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ to, subject, text }),
  });
  return handle(res);
}
