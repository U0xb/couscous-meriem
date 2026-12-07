import type { APIRoute } from 'astro';
import { menu } from '../../data/menu';
import { isOpenAt } from '../../data/site';
import {
  clientIp, htmlPage, isPhone, json, rateLimited, readBody, renderRows, sendMail, str, wantsHtml,
} from '../../lib/mailer';

export const prerender = false;

const eur = (n: number) => n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });

export const POST: APIRoute = async (ctx) => {
  const { request } = ctx;
  return handle(request, clientIp(request, () => ctx.clientAddress));
};

async function handle(request: Request, ip: string): Promise<Response> {
  const html = wantsHtml(request);
  const back = request.headers.get('referer') || '/click-collect';
  const body = await readBody(request).catch(() => ({}) as Record<string, unknown>);

  if (str(body.website)) return html ? htmlPage('Merci !', back, true) : json({ ok: true });
  if (rateLimited(ip)) {
    return html ? htmlPage('Trop de commandes. Réessayez dans quelques minutes.', back, false) : json({ ok: false, error: 'rate' }, 429);
  }

  // Cart arrives as {"item-id": quantity}. Prices are always taken from the server-side menu.
  let cart: Record<string, number> = {};
  try {
    const raw = typeof body.cart === 'string' ? JSON.parse(body.cart) : body.cart;
    if (raw && typeof raw === 'object') cart = raw as Record<string, number>;
  } catch { /* ignore */ }

  const lines = Object.entries(cart)
    .map(([id, qty]) => ({ item: menu.find((m) => m.id === id), qty: Math.floor(Number(qty)) }))
    .filter((l): l is { item: (typeof menu)[number] & { price: number }; qty: number } =>
      l.item?.price != null && l.qty > 0 && l.qty <= 500);

  const d = {
    name: str(body.name, 120),
    phone: str(body.phone, 40),
    date: str(body.date, 20),
    time: str(body.time, 10),
    note: str(body.note, 1000),
  };

  const errors: Record<string, true> = {};
  if (!lines.length) errors.cart = true;
  if (d.name.length < 2) errors.name = true;
  if (!isPhone(d.phone)) errors.phone = true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date)) errors.date = true;
  if (!/^\d{2}:\d{2}$/.test(d.time)) errors.time = true;
  if (!errors.date && !errors.time && !isOpenAt(d.date, d.time)) errors.time = errors.closed = true;
  if (Object.keys(errors).length) {
    return html ? htmlPage('Commande incomplète.', back, false) : json({ ok: false, errors }, 400);
  }

  const total = lines.reduce((s, l) => s + l.qty * l.item.price, 0);
  const dateFr = new Date(`${d.date}T12:00:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

  const { html: mailHtml, text } = renderRows(`Click & collect — ${d.name}`, [
    ['Client', d.name],
    ['Téléphone', d.phone],
    ['Retrait', `${dateFr} à ${d.time}`],
    ...lines.map((l) => [`${l.qty} × ${l.item.name.fr}`, eur(l.qty * l.item.price)] as [string, string]),
    ['TOTAL', eur(total)],
    ['Note', d.note],
  ], 'Paiement sur place. Pensez à confirmer la commande au client par téléphone ou SMS.');

  try {
    await sendMail({ subject: `Commande ${d.name} — ${dateFr} ${d.time} — ${eur(total)}`, html: mailHtml, text });
  } catch (err) {
    console.error('[commande] send failed', err);
    return html ? htmlPage('L’envoi a échoué. Merci de nous appeler.', back, false) : json({ ok: false, error: 'send' }, 502);
  }
  return html ? htmlPage('Commande envoyée. Nous vous confirmons par téléphone ou SMS.', back, true) : json({ ok: true });
};
