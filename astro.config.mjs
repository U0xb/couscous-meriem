// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// Two ways to run the site, same pages in both:
//  - default (local dev, Docker): the forms are handled by the Node routes in src/pages/api.
//  - DEPLOY_TARGET=php (cPanel hosting without Node): 100 % static files, the forms are
//    handled by the PHP scripts in php/api. See .github/workflows/deploy.yml.
const php = process.env.DEPLOY_TARGET === 'php';

export default defineConfig({
  // Public address of the site. Override at build time with SITE_URL (e.g. a temporary sub-domain).
  site: process.env.SITE_URL || 'https://couscousmeriem.fr',
  ...(php ? {} : { adapter: node({ mode: 'standalone' }) }),
  server: { host: true },
  // Behind a hosting proxy the server sees http:// while visitors use https://, which makes
  // Astro's origin check reject every form. The forms are public and use no cookies or
  // sessions, so the check protects nothing here; spam is handled in src/lib/mailer.ts.
  security: { checkOrigin: false },
});
