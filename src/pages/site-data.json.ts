// Published as /site-data.json. The PHP form scripts (php/api) read it so that
// prices and opening hours are defined in one place: src/data/menu.ts and src/data/site.ts.
import type { APIRoute } from 'astro';
import { menu } from '../data/menu';
import { site } from '../data/site';

export const prerender = true;

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      hours: site.hours,
      menu: menu
        .filter((item) => item.price != null)
        .map((item) => ({ id: item.id, name: item.name.fr, price: item.price })),
    }),
    { headers: { 'content-type': 'application/json' } },
  );
