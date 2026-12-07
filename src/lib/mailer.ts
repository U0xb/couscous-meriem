import nodemailer from 'nodemailer';

/**
 * SMTP configuration, read at runtime from environment variables:
 *   SMTP_HOST, SMTP_PORT (465 = SSL, 587 = STARTTLS), SMTP_USER, SMTP_PASS
 *   MAIL_FROM   sender address, e.g. "Chez Meriem <site@couscousmeriem.fr>"
 *   MAIL_TO     where quotes and orders are delivered (comma-separated for several)
 *   MAIL_DRY_RUN=true  log the emails instead of sending them (demo / tests)
 */
const env = (k: string) => process.env[k]?.trim() || '';

export function mailConfigured() {
  return Boolean(env('SMTP_HOST') && env('MAIL_TO'));
}

let transporter: nodemailer.Transporter | null = null;
function getTransport() {
  if (!transporter) {
    const port = Number(env('SMTP_PORT') || 587);
    transporter = nodemailer.createTransport({
      host: env('SMTP_HOST'),
      port,
      secure: port === 465,
      auth: env('SMTP_USER') ? { user: env('SMTP_USER'), pass: env('SMTP_PASS') } : undefined,
    });
  }
  return transporter;
}

export interface Mail {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  to?: string;
}

export async function sendMail(mail: Mail) {
  const dryRun = env('MAIL_DRY_RUN') === 'true' || (!mailConfigured() && import.meta.env.DEV);
  if (dryRun) {
    console.info(`\n[mail:dry-run] To: ${mail.to ?? env('MAIL_TO') ?? '(unset)'}\nSubject: ${mail.subject}\n\n${mail.text}\n`);
    return;
  }
  if (!mailConfigured()) throw new Error('SMTP is not configured (SMTP_HOST / MAIL_TO missing)');
  await getTransport().sendMail({
    from: env('MAIL_FROM') || env('SMTP_USER'),
    to: mail.to ?? env('MAIL_TO'),
    replyTo: mail.replyTo,
    subject: mail.subject,
    html: mail.html,
    text: mail.text,
  });
}

// ---------- helpers for building messages ----------

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Render label/value pairs as a simple, email-client-safe HTML table + plain text. */
export function renderRows(title: string, rows: [string, string][], footer = '') {
  const filled = rows.filter(([, v]) => v && v.trim());
  const html = `<!doctype html><html><body style="margin:0;background:#f3efe3;font-family:Arial,sans-serif;color:#23281d">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3efe3;padding:24px 0"><tr><td align="center">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fbf9f3;border-radius:12px;overflow:hidden">
    <tr><td style="background:#436039;color:#f3efe3;padding:20px 24px;font-size:20px;font-weight:bold">${escapeHtml(title)}</td></tr>
    <tr><td style="padding:8px 24px 24px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${filled
        .map(
          ([k, v]) => `<tr>
          <td style="padding:10px 12px 10px 0;border-bottom:1px solid #e5dfcf;color:#545b48;font-size:13px;vertical-align:top;width:38%">${escapeHtml(k)}</td>
          <td style="padding:10px 0;border-bottom:1px solid #e5dfcf;font-size:15px;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
        )
        .join('')}
      </table>
      ${footer ? `<p style="margin-top:20px;font-size:13px;color:#545b48">${escapeHtml(footer)}</p>` : ''}
    </td></tr>
  </table></td></tr></table></body></html>`;
  const text = `${title}\n${'='.repeat(title.length)}\n\n${filled.map(([k, v]) => `${k} : ${v}`).join('\n')}${footer ? `\n\n${footer}` : ''}`;
  return { html, text };
}

// ---------- request helpers ----------

export async function readBody(request: Request): Promise<Record<string, unknown>> {
  const type = request.headers.get('content-type') || '';
  if (type.includes('application/json')) return (await request.json()) as Record<string, unknown>;
  const fd = await request.formData();
  const out: Record<string, unknown> = {};
  for (const key of new Set(fd.keys())) {
    const all = fd.getAll(key).map(String);
    out[key] = all.length > 1 || key.endsWith('[]') ? all : all[0];
  }
  return out;
}

export const str = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
export const strList = (v: unknown) => (Array.isArray(v) ? v.map((x) => str(x, 200)).filter(Boolean) : str(v) ? [str(v)] : []);
export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
export const isPhone = (s: string) => s.replace(/[^\d]/g, '').length >= 9;

/** Visitor IP. Behind a proxy (cPanel) the socket address is the proxy's, so prefer its header. */
export function clientIp(request: Request, socketAddress: () => string) {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0].trim();
  if (forwarded) return forwarded;
  try { return socketAddress() || 'unknown'; } catch { return 'unknown'; }
}

/** Very small in-memory rate limiter: `limit` requests per IP per window. */
const hits = new Map<string, number[]>();
export function rateLimited(ip: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  return list.length > limit;
}

export function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });
}

/** Without JavaScript the browser posts the form directly: answer with a small HTML page. */
export function wantsHtml(request: Request) {
  return !(request.headers.get('accept') || '').includes('application/json');
}
export function htmlPage(message: string, back: string, ok: boolean) {
  return new Response(
    `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>Chez Meriem</title><body style="font-family:system-ui,sans-serif;background:#f3efe3;color:#23281d;display:grid;place-items:center;min-height:100vh;margin:0;padding:1rem">
    <main style="max-width:32rem;text-align:center"><p style="font-size:1.25rem">${escapeHtml(message)}</p>
    <p><a href="${escapeHtml(back)}" style="color:#436039">← Retour au site</a></p></main></body></html>`,
    { status: ok ? 200 : 400, headers: { 'content-type': 'text/html; charset=utf-8' } },
  );
}
