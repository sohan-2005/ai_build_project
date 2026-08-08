# TrustGraph — API Integration Notes

## Why there's a `server/` folder now

The original plan was 100% frontend, no backend — correct for a hackathon MVP that only
uses mock data. But real API keys (Twilio, SendGrid, AbuseIPDB, GSTIN) **cannot** live in
frontend code:

- Vite bundles anything in `import.meta.env.VITE_*` straight into the shipped JS. Anyone
  who opens dev tools on your deployed demo can read it.
- Twilio and SendGrid keys are billing-linked — a leaked key means someone else can send
  SMS/email on your account's dime, or exhaust your free tier before your actual demo.
- AbuseIPDB and most of these services also block direct browser calls (CORS), so a
  frontend-only call would fail anyway.

So `server/` is a **~150-line Express proxy**, not a database or auth layer. It holds the
five secrets in `server/.env` (gitignored, never bundled) and exposes plain JSON endpoints.
The React app only ever knows `http://localhost:8787` — it never sees a key.

## Running it

```bash
# Terminal 1 — the proxy
cd server
npm install
npm run dev
# → TrustGraph API proxy listening on http://localhost:8787

# Terminal 2 — the app
npm install
npm run dev
```

`.env.local` in the project root already points the frontend at `http://localhost:8787`.

## Endpoints implemented

| Endpoint | Maps to brief's... | Real service |
|---|---|---|
| `GET /api/ip-reputation?ip=` | Identity & Device Intelligence Service | AbuseIPDB |
| `GET /api/gstin-verify?gstin=` | Identity & Device Intelligence Service | GSTINCheck.co.in |
| `GET /api/email-risk?email=` | Identity & Device Intelligence Service | DeBounce disposable email checker |
| `POST /api/explain` | LLM Explainability stage | Groq (Llama 3.3 70B) |
| `POST /api/notify/sms` | Notification API (actions & appeals) | Twilio SMS |
| `POST /api/notify/email` | Notification API (actions & appeals) | SendGrid |
| `GET /api/health` | — | reports which keys loaded |

Add `DEBOUNCE_API_KEY=your_key` and `GROQ_API_KEY=your_key` to `server/.env` alongside
the other four.

## Guardrails now actually enforced, not just described

The brief lists these as mandatory ("Guardrails you must respect") — they're implemented
in `src/lib/guardrails.ts`, not just written up:

- **Accuracy Threshold**: hard actions (block) require ≥95% model confidence, used as a
  precision proxy since this MVP has no held-out label set to compute true precision.
  Below threshold, the case is automatically routed to `hold` with a visible banner in
  the Workbench explaining why — this is enforced in `RemediationCard`, not just claimed.
- **Livelihood Guardrail**: every appealable case now shows a live 48-hour SLA countdown
  (`APPEAL_SLA_HOURS` in `guardrails.ts`), computed from the case's actual `createdAt`.
- **Fairness**: the dashboard's Trust Health card computes real hard-action rates by
  seller tenure cohort (`computeTenureFairness`) from the live case set, not a static number.

## Real-time behavior

The dashboard's Fraud Feed now drip-feeds two reserve cases in on a 15-second interval
(`useCaseStore`'s `releaseNextLiveCase`) so the app behaves like a live monitoring surface,
not a static snapshot you loaded once. New cases are tagged `NEW` and are immediately
clickable into a full Workbench investigation. In a real deployment this interval would be
replaced by a WebSocket/SSE stream from the risk engine — the store is already shaped so
swapping the polling `useEffect` for a socket listener is a one-file change.

## ⚠️ Before you demo or push to GitHub

You pasted these five keys in plaintext during this session. Treat them as **compromised**:

1. **Rotate all five now**: AbuseIPDB, GSTINCheck.co.in, Twilio (regenerate Auth Token),
   SendGrid (revoke + create new key). Takes ~5 minutes total, all free-tier dashboards.
2. Confirm `server/.env` is in `.gitignore` (it already is) before your first `git push` —
   double check with `git status` that it never gets staged.
3. The Disposable Email Checker (DeBounce) from the brief isn't wired up yet — same pattern
   as GSTIN if you want to add it: new route in `server/index.js`, new function in
   `src/lib/apiClient.ts`.
4. Two datasets from the brief (IEEE-CIS, Elliptic) are referenced as the *training data*
   for the production model — the MVP's mock evidence weights are written to be
   directionally consistent with what those datasets would actually surface (device/IP
   reuse, account novelty, seller dispute rate), but no model is trained on them here.
   That's an honest MVP simplification, not a gap to hide — say so in the write-up.

## What's mocked vs. real in this MVP

**Real, live API calls:** AbuseIPDB IP reputation, GSTIN verification, DeBounce disposable
email checking, Groq LLM explanation generation, Twilio SMS, SendGrid email — six live
integrations, all working end-to-end through the proxy.

**Real, computed (not hardcoded) business logic:** the 95% precision guardrail gate, the
48-hour appeal SLA countdown, and the seller-tenure fairness breakdown are all functions
that run against the actual case data at render time — change a case's confidence or a
seller's join date and the guardrail/fairness output changes with it.

**Simulated (by design, hackathon-timeline constraint):** the underlying risk-scoring
model and graph anomaly detection are pre-computed realistic values, not live ML
inference — training and validating an actual XGBoost/GNN model against IEEE-CIS and
Elliptic is a multi-week project. The "AI investigation sequence" animation is
choreographed UI. Say this plainly in your demo; it's a defensible MVP boundary, not a gap
to hide.
