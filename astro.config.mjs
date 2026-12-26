import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Public address of the site: set PORTFOLIO_URL for a custom domain.
// On Vercel, the project's production domain is used automatically.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const SITE_URL =
  process.env.PORTFOLIO_URL || (vercelDomain ? `https://${vercelDomain}` : 'http://localhost:4321');

// Injected at build start so the footer's "last deployed" timestamp is the
// actual build time, not a hardcoded string that goes stale.
process.env.BUILD_TIME = new Date().toISOString();

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  server: { port: 4321 },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [sitemap({
    filter: (page) => !page.includes('/404'),
  })],
  vite: {
    css: {
      devSourcemap: true
    }
  }
});
