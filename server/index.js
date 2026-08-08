import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';
import twilio from 'twilio';
import sgMail from '@sendgrid/mail';

const app = express();
app.use(cors());
app.use(express.json());

const {
  ABUSEIPDB_API_KEY,
  GSTIN_API_KEY,
  TWILIO_ACCOUNT_SID,
  TWILIO_AUTH_TOKEN,
  TWILIO_PHONE_NUMBER,
  SENDGRID_API_KEY,
  GROQ_API_KEY,
  DEBOUNCE_API_KEY,
  PORT = 8787,
} = process.env;

if (SENDGRID_API_KEY) sgMail.setApiKey(SENDGRID_API_KEY);
const twilioClient =
  TWILIO_ACCOUNT_SID && TWILIO_AUTH_TOKEN ? twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN) : null;

// ---------------------------------------------------------------------------
// Identity & Device Intelligence Service
// ---------------------------------------------------------------------------

// GET /api/ip-reputation?ip=1.2.3.4
// Real AbuseIPDB lookup — live abuse-confidence score per address.
app.get('/api/ip-reputation', async (req, res) => {
  const { ip } = req.query;
  if (!ip) return res.status(400).json({ error: 'Missing ip query param' });
  if (!ABUSEIPDB_API_KEY) return res.status(500).json({ error: 'AbuseIPDB key not configured' });

  try {
    const r = await fetch(
      `https://api.abuseipdb.com/api/v2/check?ipAddress=${encodeURIComponent(ip)}&maxAgeInDays=90`,
      { headers: { Key: ABUSEIPDB_API_KEY, Accept: 'application/json' } }
    );
    if (!r.ok) {
      const text = await r.text();
      return res.status(r.status).json({ error: 'AbuseIPDB error', detail: text });
    }
    const data = await r.json();
    const d = data.data;
    res.json({
      ip: d.ipAddress,
      abuseConfidenceScore: d.abuseConfidenceScore,
      countryCode: d.countryCode,
      isp: d.isp,
      totalReports: d.totalReports,
      isTor: d.isTor,
      lastReportedAt: d.lastReportedAt,
    });
  } catch (err) {
    res.status(502).json({ error: 'AbuseIPDB request failed', detail: String(err) });
  }
});

// GET /api/gstin-verify?gstin=XXXXXXXXXXXXXXX
// Real government-backed GSTIN lookup — seller-legitimacy signal.
app.get('/api/gstin-verify', async (req, res) => {
  const { gstin } = req.query;
  if (!gstin) return res.status(400).json({ error: 'Missing gstin query param' });
  if (!GSTIN_API_KEY) return res.status(500).json({ error: 'GSTIN API key not configured' });

  try {
    const r = await fetch(`https://sheet.gstincheck.co.in/check/${GSTIN_API_KEY}/${encodeURIComponent(gstin)}`);
    if (!r.ok) {
      const text = await r.text();
      return res.status(r.status).json({ error: 'GSTIN verification error', detail: text });
    }
    const data = await r.json();
    res.json(data);
  } catch (err) {
    res.status(502).json({ error: 'GSTIN request failed', detail: String(err) });
  }
});

// GET /api/email-risk?email=
// Real DeBounce disposable-email check — account/identity risk signal.
app.get('/api/email-risk', async (req, res) => {
  const { email } = req.query;
  if (!email) return res.status(400).json({ error: 'Missing email query param' });
  if (!DEBOUNCE_API_KEY) return res.status(500).json({ error: 'DeBounce API key not configured' });

  try {
    const r = await fetch(
      `https://api.debounce.io/v1/?api=${DEBOUNCE_API_KEY}&email=${encodeURIComponent(email)}`
    );
    if (!r.ok) {
      const text = await r.text();
      return res.status(r.status).json({ error: 'DeBounce error', detail: text });
    }
    const data = await r.json();
    const d = data.debounce ?? {};
    res.json({
      email,
      disposable: d.disposable_email === '1' || d.disposable_email === 'true',
      free: d.free_email === '1' || d.free_email === 'true',
      role: d.role === '1' || d.role === 'true',
      sendSafe: d.send_transactional === '1' || d.send_transactional === 'true',
    });
  } catch (err) {
    res.status(502).json({ error: 'DeBounce request failed', detail: String(err) });
  }
});



// POST /api/explain  { caseId, riskScore, confidence, recommendedAction, evidence: [{category, summary, weight, severity}], ringPattern? }
// Turns the evidence array (already computed by the mock risk/graph engines)
// into a natural-language explanation via a real Groq LLM call — this is the
// one stage of the pipeline that runs genuine model inference in this MVP.
app.post('/api/explain', async (req, res) => {
  const { riskScore, confidence, recommendedAction, evidence, ringPattern } = req.body ?? {};
  if (!riskScore || !evidence) return res.status(400).json({ error: 'Missing riskScore/evidence' });
  if (!GROQ_API_KEY) return res.status(500).json({ error: 'Groq API key not configured' });

  const evidenceLines = evidence
    .map((e) => `- [${e.category}, weight ${e.weight}, severity ${e.severity}] ${e.summary}`)
    .join('\n');

  const systemPrompt =
    'You are the explainability layer of a fraud-detection system for an Indian e-commerce platform. ' +
    'Given structured evidence already computed by upstream risk and graph models, write a concise, ' +
    'analyst-facing explanation of why the case was scored this way. Be direct and specific — reference ' +
    'the actual evidence given, not generic fraud language. 3-5 sentences. No preamble, no markdown, plain prose.';

  const userPrompt = `Risk score: ${riskScore}/100
Confidence: ${confidence}/100
Recommended action: ${recommendedAction}
${ringPattern ? `Detected collusion pattern: ${ringPattern}\n` : ''}
Evidence:
${evidenceLines}

Write the explanation now.`;

  try {
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        temperature: 0.4,
        max_tokens: 300,
      }),
    });

    if (!r.ok) {
      const text = await r.text();
      return res.status(r.status).json({ error: 'Groq request failed', detail: text });
    }
    const data = await r.json();
    const explanation = data.choices?.[0]?.message?.content?.trim();
    if (!explanation) return res.status(502).json({ error: 'Groq returned no content' });

    res.json({ explanation, model: data.model });
  } catch (err) {
    res.status(502).json({ error: 'Groq request failed', detail: String(err) });
  }
});



// POST /api/notify/sms  { to, body }
app.post('/api/notify/sms', async (req, res) => {
  const { to, body } = req.body ?? {};
  if (!to || !body) return res.status(400).json({ error: 'Missing to/body' });
  if (!twilioClient) return res.status(500).json({ error: 'Twilio not configured' });

  try {
    const msg = await twilioClient.messages.create({
      to,
      from: TWILIO_PHONE_NUMBER,
      body,
    });
    res.json({ sid: msg.sid, status: msg.status });
  } catch (err) {
    res.status(502).json({ error: 'Twilio send failed', detail: String(err) });
  }
});

// POST /api/notify/email  { to, subject, text }
app.post('/api/notify/email', async (req, res) => {
  const { to, subject, text } = req.body ?? {};
  if (!to || !subject || !text) return res.status(400).json({ error: 'Missing to/subject/text' });
  if (!SENDGRID_API_KEY) return res.status(500).json({ error: 'SendGrid not configured' });

  try {
    await sgMail.send({
      to,
      from: 'no-reply@trustgraph.demo', // must be a verified sender in your SendGrid account
      subject,
      text,
    });
    res.json({ status: 'sent' });
  } catch (err) {
    res.status(502).json({ error: 'SendGrid send failed', detail: err?.response?.body ?? String(err) });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    configured: {
      abuseIpDb: Boolean(ABUSEIPDB_API_KEY),
      gstin: Boolean(GSTIN_API_KEY),
      twilio: Boolean(twilioClient),
      sendgrid: Boolean(SENDGRID_API_KEY),
      groq: Boolean(GROQ_API_KEY),
      debounce: Boolean(DEBOUNCE_API_KEY),
    },
  });
});

app.listen(PORT, () => {
  console.log(`TrustGraph API proxy listening on http://localhost:${PORT}`);
});
