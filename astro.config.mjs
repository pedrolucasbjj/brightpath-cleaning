// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Production URL used for canonical links, Open Graph URLs and the sitemap.
 * Set SITE_URL as an environment variable in Cloudflare Pages (e.g. https://brightpath-cleaning.pages.dev).
 * The fallback below is only a placeholder.
 */
const SITE_URL = process.env.SITE_URL || 'https://brightpath-cleaning.pages.dev';

// Static output: Cloudflare Pages serves the `dist/` folder directly — no adapter needed.
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
});
