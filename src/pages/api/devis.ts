import type { APIRoute } from 'astro';
import {
  clientIp, htmlPage, isEmail, isPhone, json, rateLimited, readBody, renderRows, sendMail, str, strList, wantsHtml,
} from '../../lib/mailer';

export const prerender = false;

const LANG_LABEL: Record<string, string> = { fr: 'Français', en: 'Anglais', ar: 'Arabe' };

export const POST: APIRoute = async (ctx) => {
  const { request } = ctx;
  return handle(request, clientIp(request, () => ctx.clientAddress));
};

async function handle(request: Request, ip: string): Promise<Response> {
  const html = wantsHtml(request);
  const back = request.headers.get('referer') || '/evenements';
  const body = await readBody(request).catch(() => ({}) as Record<string, unknown>);

  // Honeypot: bots fill every field. Pretend it worked.
  if (str(body.website)) return html ? htmlPage('Merci !', back, true) : json({ ok: true });

  if (rateLimited(ip)) {
    return html ? htmlPage('Trop de demandes. Réessayez dans quelques minutes.', back, false) : json({ ok: false, error: 'rate' }, 429);
  }

  const d = {
    name: str(body.name, 120),
    phone: str(body.phone, 40),
    email: str(body.email, 200),
    eventType: str(body.eventType, 80),
    date: str(body.date, 20),
    guests: str(body.guests, 10),
    products: strList(body['products[]'] ?? body.products),
    delivery: str(body.delivery, 40),
    place: str(body.place, 200),
    budget: str(body.budget, 60),
    message: str(body.message, 4000),
    consent: Boolean(body.consent),
    lang: str(body.lang, 4),
  };

  const errors: Record<string, true> = {};
  if (d.name.length < 2) errors.name = true;
  if (!isPhone(d.phone)) errors.phone = true;
  if (!isEmail(d.email)) errors.email = true;
  if (!d.eventType) errors.eventType = true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date)) errors.date = true;
  if (!(Number(d.guests) > 0)) errors.guests = true;
  if (!d.consent) errors.consent = true;
  if (Object.keys(errors).length) {
    return html ? htmlPage('Certains champs obligatoires sont manquants.', back, false) : json({ ok: false, errors }, 400);
  }

  const dateFr = new Date(`${d.date}T12:00:00`).toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  });

  const { html: mailHtml, text } = renderRows(`Demande de devis — ${d.eventType}`, [
    ['Nom', d.name],
    ['Téléphone', d.phone],
    ['E-mail', d.email],
    ['Événement', d.eventType],
    ['Date', dateFr],
    ['Invités', d.guests],
    ['Produits', d.products.join(', ')],
    ['Retrait / livraison', d.delivery],
    ['Lieu de livraison', d.place],
    ['Budget', d.budget],
    ['Message', d.message],
    ['Langue du site', LANG_LABEL[d.lang] || d.lang],
  ], 'Répondez directement à cet e-mail pour écrire au client.');

  try {
    await sendMail({
      subject: `Devis ${d.eventType} — ${d.name} — ${dateFr} (${d.guests} invités)`,
      html: mailHtml,
      text,
      replyTo: `${d.name} <${d.email}>`,
    });
  } catch (err) {
    console.error('[devis] send failed', err);
    return html ? htmlPage('L’envoi a échoué. Merci de nous appeler.', back, false) : json({ ok: false, error: 'send' }, 502);
  }

  return html ? htmlPage('Demande envoyée. Nous vous recontactons sous 48 h.', back, true) : json({ ok: true });
};
