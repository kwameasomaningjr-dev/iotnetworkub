import crypto from 'node:crypto';

const LINEAR_EMAIL_REGEX = /^[^\s@]+@(?:[^\s@.]+\.)+[^\s@.]{2,}$/;
const LIMITS = {
  name: 120,
  email: 254,
  phone: 32,
  organization: 160,
  messageMax: 4000,
};

const VALID_TYPES = new Set(['contact', 'volunteer', 'rsvp']);

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function generateRefId(prefix) {
  const hex = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `${prefix}-${new Date().getUTCFullYear()}-${hex}`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
    }
  }
  if (!body || typeof body !== 'object') {
    return res.status(400).json({ ok: false, error: 'Missing request body.' });
  }

  // Silent honeypot anti-spam trap (bots filling hidden "website" field get 200 without sending email)
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return res.status(200).json({ ok: true, referenceId: generateRefId('INH') });
  }

  const formType = VALID_TYPES.has(body.type) ? body.type : 'contact';
  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim();
  const phone = String(body.phone ?? '').trim();
  const organization = String(body.organization ?? '').trim();
  const category = String(body.category ?? 'General').trim().slice(0, 80);
  const message = String(body.message ?? '').trim();
  const meta = body.meta && typeof body.meta === 'object' ? body.meta : {};

  if (!name || name.length < 2 || name.length > LIMITS.name) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid full name.' });
  }
  if (!email || email.length > LIMITS.email || !LINEAR_EMAIL_REGEX.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
  }
  if (phone.length > LIMITS.phone || organization.length > LIMITS.organization) {
    return res.status(400).json({ ok: false, error: 'One or more fields exceed the allowed length.' });
  }
  if (formType === 'contact' && (message.length < 20 || message.length > LIMITS.messageMax)) {
    return res.status(400).json({ ok: false, error: 'Message must be between 20 and 4000 characters.' });
  }
  if (message.length > LIMITS.messageMax) {
    return res.status(400).json({ ok: false, error: 'Message exceeds maximum length.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      error: 'Email service is not configured yet. Please email office@iotnetworkhub.org directly.',
    });
  }

  const toEmail = process.env.OFFICE_EMAIL || 'office@iotnetworkhub.org';
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || 'IoT Network Hub Africa <onboarding@resend.dev>';

  const prefixMap = { contact: 'INH', volunteer: 'VOL', rsvp: 'RSVP' };
  const referenceId = generateRefId(prefixMap[formType]);

  const subjectMap = {
    contact: `[Contact · ${category}] ${name} (${referenceId})`,
    volunteer: `[Volunteer / Mentor] ${name} (${referenceId})`,
    rsvp: `[Event RSVP] ${String(meta.eventTitle || 'Event').slice(0, 80)} — ${name} (${referenceId})`,
  };

  const detailRows = [
    ['Reference ID', referenceId],
    ['Form Type', formType.toUpperCase()],
    ['Full Name', name],
    ['Reply-To Email', email],
    phone ? ['Phone', phone] : null,
    organization ? ['Organization / School', organization] : null,
    formType === 'contact' ? ['Inquiry Category', category] : null,
    meta.specialty ? ['Technical Focus', String(meta.specialty).slice(0, 120)] : null,
    meta.availability ? ['Preferred Format', String(meta.availability).slice(0, 120)] : null,
    meta.eventTitle ? ['Event', String(meta.eventTitle).slice(0, 160)] : null,
    meta.eventDate ? ['Event Date', String(meta.eventDate).slice(0, 80)] : null,
    meta.track ? ['Participation Track', String(meta.track).slice(0, 80)] : null,
  ].filter(Boolean);

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0F172A; max-width: 600px; margin: 0 auto;">
      <div style="border-bottom: 2px solid #0284C7; padding-bottom: 12px; margin-bottom: 16px;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #0369A1; font-weight: 700;">
          IoT Network Hub Africa · Website Dispatch
        </p>
        <h2 style="margin: 6px 0 0; font-size: 18px; color: #0F172A;">
          ${escapeHtml(subjectMap[formType])}
        </h2>
      </div>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        ${detailRows
          .map(
            ([label, val]) => `
          <tr>
            <td style="padding: 8px 10px; border-bottom: 1px solid #E2E8F0; color: #475569; font-weight: 600; width: 38%;">${escapeHtml(label)}</td>
            <td style="padding: 8px 10px; border-bottom: 1px solid #E2E8F0; color: #0F172A;">${escapeHtml(val)}</td>
          </tr>`
          )
          .join('')}
      </table>
      ${
        message
          ? `<div style="margin-top: 16px; padding: 14px; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px;">
              <p style="margin: 0 0 6px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #475569; font-weight: 700;">Message / Notes</p>
              <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</p>
            </div>`
          : ''
      }
      <p style="margin-top: 20px; font-size: 12px; color: #64748B;">
        Sent via iotnetworkhub.org · Reply directly to this email to respond to ${escapeHtml(name)}.
      </p>
    </div>
  `;

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: subjectMap[formType],
        html,
      }),
    });

    if (!resendResponse.ok) {
      const errText = await resendResponse.text();
      console.error('Resend API error:', resendResponse.status, errText);
      return res.status(502).json({
        ok: false,
        error: 'Unable to dispatch email right now. Please email office@iotnetworkhub.org directly.',
      });
    }

    return res.status(200).json({
      ok: true,
      referenceId,
      routedTo: toEmail,
    });
  } catch (err) {
    console.error('Email dispatch exception:', err);
    return res.status(502).json({
      ok: false,
      error: 'Network error while dispatching email. Please email office@iotnetworkhub.org directly.',
    });
  }
}
