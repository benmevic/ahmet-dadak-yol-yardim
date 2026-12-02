// Renders the share card (scripts/og/card.html) to src/assets/og/paylasim.jpg,
// the default og:image. Run after changing the card: `npm run og`.
// Uses the Playwright Chromium the tests already need, so the card's fonts and
// layout match the site exactly. The JPG is committed; the build never runs this.
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const card = fileURLToPath(new URL('./og/card.html', import.meta.url));
const out = fileURLToPath(new URL('../src/assets/og/paylasim.jpg', import.meta.url));
mkdirSync(fileURLToPath(new URL('../src/assets/og/', import.meta.url)), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(card).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out, type: 'jpeg', quality: 88 });
await browser.close();
console.log('wrote', out);
