/**
 * Static link checker for the built site (run after `npm run build`).
 * Verifies every internal href/src points to an existing file and every
 * #fragment points to an existing id on the target page.
 *
 * Run: npm run check:links
 */
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist', import.meta.url));

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const exists = async (p) => stat(p).then(() => true, () => false);

function resolveTarget(pathname) {
  if (pathname.endsWith('/')) return join(dist, pathname, 'index.html');
  if (/\.[a-z0-9]+$/i.test(pathname)) return join(dist, pathname);
  return join(dist, pathname, 'index.html');
}

const htmlFiles = (await walk(dist)).filter((f) => f.endsWith('.html'));
const idCache = new Map();
async function idsFor(file) {
  if (!idCache.has(file)) {
    const html = await readFile(file, 'utf8');
    idCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idCache.get(file);
}

let errors = 0;
let checked = 0;
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const pagePath = '/' + relative(dist, file).replace(/\\/g, '/').replace(/index\.html$/, '');
  const refs = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:)/.test(ref)) continue;
    checked++;
    const url = new URL(ref, `http://x${pagePath}`);
    const target = resolveTarget(decodeURIComponent(url.pathname));
    if (!(await exists(target))) {
      console.error(`✗ ${pagePath} → ${ref} (missing file)`);
      errors++;
      continue;
    }
    if (url.hash && target.endsWith('.html')) {
      const ids = await idsFor(target);
      if (!ids.has(url.hash.slice(1))) {
        console.error(`✗ ${pagePath} → ${ref} (missing #${url.hash.slice(1)})`);
        errors++;
      }
    }
  }
}

console.log(`${checked} internal links checked across ${htmlFiles.length} pages.`);
if (errors) {
  console.error(`${errors} broken link(s) found.`);
  process.exit(1);
}
console.log('✓ No broken internal links.');
