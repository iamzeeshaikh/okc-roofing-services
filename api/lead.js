// Form handler: emails every enquiry to the owner over SMTP.
// Never drops a lead — a filled honeypot only labels the subject "[Possible spam]".
import nodemailer from 'nodemailer';

const SITE = 'OKC Roofing Services';
const DOMAIN = 'okcroofingservices.com';
const SUCCESS_PATH = '/contact/?sent=1';
const FIELDS = [["name", "Name"], ["phone", "Phone"], ["email", "Email"], ["address", "Address / area"], ["service", "Service"], ["message", "Message"], ["consent", "Consent to contact"]]; // [name, label] in the order they appear in the email

const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const oneLine = (v, max = 200) => String(v ?? '').replace(/[\r\n\0]+/g, ' ').trim().slice(0, max);
const ONE_EMAIL = /^[^\s@,;<>"']+@[^\s@,;<>"']+\.[A-Za-z0-9-]{2,}$/;

function wantsJson(req) {
  return String(req.headers.accept || '').includes('application/json') || String(req.headers['content-type'] || '').includes('application/json');
}

function readBody(req) {
  const b = req.body;
  if (!b) return {};
  if (typeof b === 'object') return b;
  try { return Object.fromEntries(new URLSearchParams(String(b))); } catch { return {}; }
}

function back(req, res, ok, message, status = 500) {
  if (wantsJson(req)) return res.status(ok ? 200 : status).json(ok ? { ok: true } : { ok: false, error: message });
  if (ok) { res.setHeader('Location', SUCCESS_PATH); return res.status(303).end(); }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.status(status).send(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(SITE)}</title><body style="font-family:system-ui,sans-serif;max-width:560px;margin:15vh auto;padding:0 20px;line-height:1.5"><h1 style="font-size:1.4rem">Your request was not sent</h1><p>${esc(message)}</p><p><a href="javascript:history.back()">Go back and try again</a></p></body>`);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).end(); }
  const data = readBody(req);
  const name = oneLine(data.name);
  const phone = oneLine(data.phone, 40);
  const email = oneLine(data.email, 254);
  if (!name || (!phone && !email)) return back(req, res, false, 'Please enter your name and a phone number or email so we can reach you.', 400);

  const spam = String(data['bot-field'] || '').trim() !== '';
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  const to = (process.env.SMTP_TO || SMTP_USER || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !to.length) {
    console.error('[lead] SMTP is not configured');
    return back(req, res, false, 'Our form is temporarily unavailable. Please call us instead.');
  }

  const rows = FIELDS.map(([key, label]) => {
    const raw = String(data[key] ?? '').slice(0, 5000).trim();
    if (!raw) return '';
    return `<tr><td style="padding:6px 12px 6px 0;color:#555;vertical-align:top;white-space:nowrap">${esc(label)}</td><td style="padding:6px 0">${esc(raw).replace(/\n/g, '<br>')}</td></tr>`;
  }).join('');
  const page = oneLine(req.headers.referer || '', 300);
  const subject = `${spam ? '[Possible spam] ' : ''}New enquiry from ${SITE}: ${name}`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#222"><p><strong>New enquiry from ${esc(DOMAIN)}</strong></p><table style="border-collapse:collapse">${rows}</table>${page ? `<p style="color:#777;font-size:12px">Page URL: ${esc(page)}</p>` : ''}${spam ? '<p style="color:#b45309;font-size:12px">The hidden anti-spam field was filled in, so this may be automated. It was delivered anyway.</p>' : ''}</div>`;
  const text = FIELDS.map(([k, l]) => (data[k] ? `${l}: ${String(data[k]).slice(0, 5000)}` : '')).filter(Boolean).join('\n') + (page ? `\nPage URL: ${page}` : '');

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT || 465),
      secure: Number(SMTP_PORT || 465) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    await transporter.sendMail({
      from: `"${SITE}" <${SMTP_USER}>`,
      to,
      ...(ONE_EMAIL.test(email) ? { replyTo: `"${name.replace(/["<>,;]/g, '')}" <${email}>` } : {}),
      subject,
      text,
      html,
    });
    return back(req, res, true);
  } catch (err) {
    console.error('[lead] send failed:', err && err.message);
    return back(req, res, false, 'We could not send your request just now. Please call us or try again in a few minutes.');
  }
}
