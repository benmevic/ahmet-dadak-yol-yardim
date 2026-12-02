import { test, expect } from '@playwright/test';

test('home has all section anchors', async ({ page }) => {
  await page.goto('/');
  for (const id of ['nasil', 'hizmetler', 'ilceler', 'sss', 'iletisim']) {
    await expect(page.locator(`section#${id}`)).toHaveCount(1);
  }
});

test('exactly one JSON-LD script carries FAQPage', async ({ page }) => {
  await page.goto('/');
  const scripts = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(scripts.filter((s) => s.includes('"FAQPage"')).length).toBe(1);
});

test('no moving-business wording on the page', async ({ page }) => {
  await page.goto('/');
  const text = await page.locator('body').innerText();
  expect(text).not.toMatch(/nakliyat|evden eve|ofis taşıma/i);
});

test('job strip lists real jobs and links to Instagram', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Son taşıdıklarımız/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /@dadakyolyardim/ }).first()).toBeVisible();
});

test('how it works is an ordered list of three steps', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('section#nasil ol > li')).toHaveCount(3);
});

test('services section links to the six service pages', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.locator('section#hizmetler a').evaluateAll((as) =>
    as.map((a) => a.getAttribute('href')),
  );
  expect(hrefs).toEqual([
    '/hizmetler/ariza-kurtarma/',
    '/hizmetler/kaza-oto-kurtarma/',
    '/hizmetler/aku-takviyesi/',
    '/hizmetler/lastik-destegi/',
    '/hizmetler/yakit-destegi/',
    '/hizmetler/alkollu-surucu-arac-tasima/',
  ]);
});

test('districts section links to /izmir/', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('section#ilceler a[href="/izmir/"]')).toHaveCount(1);
});

test('header nav anchor lands on the how-it-works section', async ({ page }) => {
  await page.goto('/');
  const link = page.locator('header').getByRole('link', { name: 'Nasıl çalışıyoruz' });
  await expect(link).toHaveAttribute('href', '/#nasil');
  await expect(page.locator('section#nasil ol > li')).toHaveCount(3);
});

test('strip Instagram link points to the business profile', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('section.jobs a[href*="instagram.com"]')).toHaveAttribute(
    'href',
    'https://www.instagram.com/dadakyolyardim/',
  );
});

test('job strip is keyboard focusable, named, and scrolls by hand without motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const strip = page.locator('section.jobs .jobs-viewport');
  await expect(strip).toHaveAttribute('tabindex', '0');
  await expect(strip).toHaveAttribute('aria-label', /yana kaydırın/);
  const scrolls = await strip.evaluate((el) => el.scrollWidth > el.clientWidth);
  expect(scrolls).toBe(true);
  await strip.focus();
  const outline = await strip.evaluate((el) => getComputedStyle(el).outlineStyle);
  expect(outline).not.toBe('none');
  // Without motion there is no loop: the hidden copy stays out.
  await expect(page.locator('section.jobs [data-clone]')).toBeHidden();
});

test('job strip keeps moving, has no pause button or captions, and follows a drag', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const rows = page.locator('section.jobs ul.jobs-row');
  await expect(rows).toHaveCount(2);
  await expect(rows.nth(1)).toHaveAttribute('aria-hidden', 'true');
  await expect(rows.nth(1).locator('img').first()).toHaveAttribute('alt', '');
  await expect(page.locator('section.jobs button')).toHaveCount(0);
  await expect(page.locator('section.jobs .job p')).toHaveCount(0);

  const viewport = page.locator('section.jobs .jobs-viewport');
  await expect(viewport).toHaveClass(/is-live/);
  await viewport.scrollIntoViewIfNeeded();
  const loop = page.locator('section.jobs .jobs-loop');
  const xOf = () => loop.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);

  // It drifts on its own, even with the pointer over it.
  const box = (await viewport.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  const a = await xOf();
  await page.waitForTimeout(600);
  expect(await xOf()).toBeLessThan(a);

  // A drag pulls it along; after letting go it drifts on by itself.
  await page.mouse.down();
  const before = await xOf();
  await page.mouse.move(box.x + box.width / 2 - 200, box.y + box.height / 2, { steps: 5 });
  expect(await xOf()).toBeLessThan(before - 120);
  await page.mouse.up();
  const released = await xOf();
  await page.waitForTimeout(600);
  expect(await xOf()).toBeLessThan(released);
});

test('how it works stops carry an icon and a number', async ({ page }) => {
  await page.goto('/');
  const stops = page.locator('section#nasil ol > li');
  await expect(stops).toHaveCount(3);
  await expect(stops.locator('.stop-pin svg')).toHaveCount(3);
  await expect(stops.nth(2)).toContainText('03');
});
