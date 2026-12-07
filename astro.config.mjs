// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// Pages are pre-rendered as static HTML. Only /api/* routes
// (quote and click & collect forms) run on the Node server.
export default defineConfig({
  site: 'https://couscousmeriem.fr',
  adapter: node({ mode: 'standalone' }),
  server: { host: true },
});
