/**
 * Generates raster brand assets from SVG using sharp (bundled with Astro):
 *   public/og-image.png        1200×630 Open Graph / social share image
 *   public/apple-touch-icon.png 180×180
 *   public/favicon-32.png       32×32
 *   public/icon-192.png / icon-512.png (web manifest)
 *
 * Run: npm run assets
 */
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const pub = (p) => fileURLToPath(new URL(`../public/${p}`, import.meta.url));
const favicon = await readFile(pub('favicon.svg'));

const mark = `
  <rect width="40" height="40" rx="12" fill="#0e3b2c"/>
  <path d="M10 27c5-1 9-5 11-11 1.5 5 4.5 8.5 9 10" fill="none" stroke="#c8a974" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M27.5 9.5v5M25 12h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g" cx="85%" cy="10%" r="70%">
      <stop offset="0" stop-color="#c8a974" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#c8a974" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0e3b2c"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="1060" cy="560" r="260" fill="none" stroke="#ffffff" stroke-opacity="0.06" stroke-width="2"/>
  <circle cx="1060" cy="560" r="180" fill="none" stroke="#ffffff" stroke-opacity="0.06" stroke-width="2"/>
  <g transform="translate(90 90) scale(2.2)">${mark.replace('#0e3b2c', '#134a38')}</g>
  <text x="200" y="138" font-family="Georgia, 'Times New Roman', serif" font-size="40" font-weight="600" fill="#ffffff">BrightPath</text>
  <text x="202" y="172" font-family="Arial, Helvetica, sans-serif" font-size="17" letter-spacing="5" fill="#c8d9d0">CLEANING CO.</text>
  <text x="90" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="68" fill="#ffffff">A spotless space,</text>
  <text x="90" y="410" font-family="Georgia, 'Times New Roman', serif" font-size="68" font-style="italic" fill="#c8a974">without lifting a finger.</text>
  <text x="90" y="480" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#c8d9d0">Residential &amp; Commercial Cleaning</text>
  <rect x="90" y="530" width="372" height="44" rx="22" fill="#c8a974"/>
  <text x="276" y="559" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700" fill="#08261c">FICTIONAL DEMO · LAUNCHWEB STUDIO</text>
</svg>`;

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(pub('og-image.png'));

const icon = (size, pad = 0) =>
  sharp({ create: { width: size, height: size, channels: 4, background: pad ? '#0e3b2c' : { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="${size - pad * 2}" height="${size - pad * 2}">${mark}</svg>`), top: pad, left: pad }])
    .png();

await icon(180, 0).toFile(pub('apple-touch-icon.png'));
await sharp(favicon).resize(32, 32).png().toFile(pub('favicon-32.png'));
await icon(192, 0).toFile(pub('icon-192.png'));
await icon(512, 0).toFile(pub('icon-512.png'));

console.log('✓ Brand assets generated in /public');
