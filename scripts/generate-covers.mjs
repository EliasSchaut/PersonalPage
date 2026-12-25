/**
 * Renders the Bday / Metagame article covers ("glass badge" style) to static/articles/covers/*.jpg.
 *
 *   node scripts/generate-covers.mjs            # all years listed below
 *   node scripts/generate-covers.mjs 25         # only B25 + M25 (add the colours first)
 *
 * Uses the Playwright Chromium that `pnpm test:e2e` already needs and the bundled Outfit font.
 */
import { readFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium } from '@playwright/test';

const SIZE = 1024;
const OUT = resolve('static/articles/covers');

/** Gradient per year: Bday runs through warm hues, Metagame through cool ones. */
const COVERS = {
  21: { bday: ['#f0479b', '#5b5bff'], meta: ['#12b8de', '#5b5bff'] },
  22: { bday: ['#8b5cf6', '#ff66b3'], meta: ['#22c55e', '#12b8de'] },
  23: { bday: ['#f59e0b', '#ef4444'], meta: ['#5b5bff', '#3fd9fa'] },
  24: { bday: ['#ff66b3', '#3fd9fa'], meta: ['#14b8a6', '#8b5cf6'] },
  25: { bday: ['#f97316', '#ec4899'], meta: ['#6d28d9', '#3fd9fa'] },
  26: { bday: ['#ef4444', '#8b5cf6'], meta: ['#1e3a8a', '#14b8a6'] },
};

function svg(label, caption, [from, to]) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 400 400">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/>
      <stop offset="1" stop-color="${to}"/>
    </linearGradient>
    <radialGradient id="r" cx="0.85" cy="0.15" r="0.7">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="400" height="400" fill="url(#g)"/>
  <rect width="400" height="400" fill="url(#r)"/>
  <rect x="60" y="90" width="280" height="220" rx="40" fill="#ffffff" fill-opacity="0.18" stroke="#ffffff" stroke-opacity="0.5" stroke-width="2"/>
  <text x="200" y="228" text-anchor="middle" font-family="Outfit" font-weight="800" font-size="120" fill="#ffffff">${label}</text>
  <text x="200" y="278" text-anchor="middle" font-family="Outfit" font-weight="700" font-size="20" letter-spacing="${caption.length > 10 ? 5 : 6}" fill="#ffffff" fill-opacity="0.85">${caption}</text>
</svg>`;
}

const font = readFileSync(resolve('static/fonts/Outfit/Outfit-Variable-latin.woff2')).toString(
  'base64',
);
const page = (body) => `<!doctype html><html><head><style>
  @font-face { font-family: Outfit; font-weight: 400 800; src: url(data:font/woff2;base64,${font}) format('woff2'); }
  html, body { margin: 0; width: ${SIZE}px; height: ${SIZE}px; overflow: hidden; }
  svg { display: block; }
</style></head><body>${body}</body></html>`;

const only = process.argv[2];
const years = Object.keys(COVERS).filter((y) => !only || y === only);
if (!years.length) throw new Error(`no colours defined for year ${only}; add them to COVERS first`);

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const tab = await browser.newPage({
  viewport: { width: SIZE, height: SIZE },
  deviceScaleFactor: 1,
});
for (const y of years) {
  const { bday, meta } = COVERS[y];
  const jobs = [
    [`Bday${y}.jpg`, svg(`B${y}`, `BDAY 20${y}`, bday)],
    [`Metagame20${y}.jpg`, svg(`M${y}`, `METAGAME 20${y}`, meta)],
  ];
  for (const [file, markup] of jobs) {
    await tab.setContent(page(markup));
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({ path: resolve(OUT, file), type: 'jpeg', quality: 90 });
    console.log('wrote', file);
  }
}
await browser.close();
