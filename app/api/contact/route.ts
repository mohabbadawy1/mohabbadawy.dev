import { ipOf, limited } from '../../../lib/limit';

export const runtime = 'nodejs';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  if (limited('contact:' + ipOf(req), 5, 60 * 60 * 1000)) {
    return Response.json({ error: 'rate_limited' }, { status: 429 });
  }
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM;
  if (!key || !to || !from) return Response.json({ error: 'not_configured' }, { status: 503 });

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: 'bad_request' }, { status: 400 });
  }
  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 120) : '';
  const email = typeof body.email === 'string' ? body.email.trim().slice(0, 200) : '';
  const message = typeof body.message === 'string' ? body.message.trim().slice(0, 5000) : '';
  // Honeypot: real visitors never fill this hidden field.
  if (typeof body.company === 'string' && body.company.trim()) return Response.json({ ok: true });
  if (!name || !EMAIL.test(email) || message.length < 3) {
    return Response.json({ error: 'bad_request' }, { status: 400 });
  }

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `mohabbadawy.dev: new message from ${name}`,
        text: `${message}\n\n— ${name} <${email}>\nSent from the contact workflow on mohabbadawy.dev`,
      }),
    });
    if (!r.ok) return Response.json({ error: 'upstream' }, { status: 502 });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: 'upstream' }, { status: 502 });
  }
}
