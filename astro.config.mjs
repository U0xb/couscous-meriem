// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// Pages are pre-rendered as static HTML. Only /api/* routes
// (quote and click & collect forms) run on the Node server.
export default defineConfig({
  // Public address of the site. Override at build time with SITE_URL (e.g. a temporary sub-domain).
  site: process.env.SITE_URL || 'https://couscousmeriem.fr',
  adapter: node({ mode: 'standalone' }),
  server: { host: true },
  // Behind cPanel's proxy the server sees http:// while visitors use https://, which makes
  // Astro's origin check reject every form. The forms are public and use no cookies or
  // sessions, so the check protects nothing here; spam is handled in src/lib/mailer.ts.
  security: { checkOrigin: false },
  // Bundle every dependency into dist/server, so the hosting only needs Node:
  // no `npm install` and no build there (see .github/workflows/deploy.yml).
  vite: { ssr: { noExternal: true } },
});
