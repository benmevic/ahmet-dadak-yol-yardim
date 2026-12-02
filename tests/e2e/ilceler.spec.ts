import { test, expect } from '@playwright/test';

// Owner's decision (2026-12-02): one location for the whole of İzmir, so no
// district has its own page. /izmir/ is the İzmir-wide page.

test('district pages are gone', async ({ page }) => {
  const res = await page.goto('/izmir/bornova-cekici/');
  expect(res?.status()).toBe(404);
});

test('/izmir/ names all 30 districts and links to none of them', async ({ page }) => {
  const res = await page.goto('/izmir/');
  expect(res?.status()).toBe(200);
  await expect(page.locator('h1')).toContainText('çekici', { ignoreCase: true });
  await expect(page.locator('ul.names > li')).toHaveCount(30);
  await expect(page.locator('ul.names')).toContainText('Karşıyaka çekici');
  await expect(page.locator('a[href*="-cekici/"]')).toHaveCount(0);
});

test('home serves İzmir as a whole, with every district in areaServed', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('a[href*="-cekici/"]')).toHaveCount(0);
  const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
  const biz = scripts.map((s) => JSON.parse(s)).find((j) => j['@type'] === 'AutomotiveBusiness');
  const names = biz.areaServed.map((a: { name: string }) => a.name);
  expect(names[0]).toBe('İzmir');
  expect(names).toContain('Bornova');
  expect(names).toContain('Urla');
  expect(names).toHaveLength(31);
});
