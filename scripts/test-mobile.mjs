import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright-core';

const browserPath = process.env.WASLA_BROWSER_PATH || [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/chromium',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].find(existsSync);
if (!browserPath) throw new Error('Set WASLA_BROWSER_PATH to a Chromium browser executable.');

const browser = await chromium.launch({ executablePath: browserPath });
try {
  for (const width of [320, 390, 600]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, locale: 'ar-EG' });
    if (width === 320) await page.route('**/images.unsplash.com/**', route => route.abort());
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(process.env.WASLA_URL || 'http://127.0.0.1:4173/');
    await page.locator('#enter').click();
    await page.locator('#wm-home-q').waitFor();
    assert.equal(await page.locator('.wm-cat-card').count(), 6);
    assert.equal(await page.locator('.wm-cat-badge, .wm-cat-count').count(), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    if (width === 390) {
      await page.mouse.wheel(0, 450);
      await page.locator('.wm-home-top-mob.is-compact').waitFor();
      assert.ok(['', 'transparent', 'rgba(0, 0, 0, 0)'].includes(
        await page.locator('.wm-home-top-mob').evaluate(el => getComputedStyle(el).backgroundColor)
      ));
      await page.locator('#wm-home-q').focus();
      await page.waitForTimeout(250);
      assert.ok(await page.locator('.wm-home-top-mob .wm-inline-search').evaluate(el => el.getBoundingClientRect().height >= 50));
      await page.locator('#wm-home-q').blur();
      await page.evaluate(() => window.scrollTo(0, 0));
    }
    await page.locator('.wm-cat-card').first().click();
    await page.locator('.wm-posts-page').waitFor();
    await page.locator('.wm-posts-page [data-a="backView"]').click();
    await page.locator('#tabs button').nth(4).click();
    await page.locator('[data-a="installApp"]').waitFor();
    const providers = page.locator('.view.on [data-a="tab"]').filter({ hasText: /مقدمو الخدمة|Pros/i }).first();
    await providers.click();
    await page.locator('#ps-q').waitFor();
    if (width === 390) {
      await page.locator('[data-a="provMode"][data-m="map"]').click();
      const full = page.locator('[data-map-action="fullscreen"]');
      await full.waitFor();
      await full.click();
      await page.waitForTimeout(300);
      assert.equal(await full.getAttribute('aria-pressed'), 'true');
      await full.click();
      await page.waitForTimeout(300);
      assert.equal(await full.getAttribute('aria-pressed'), 'false');
      await page.locator('[data-a="provMode"][data-m="list"]').first().click();
      await page.locator('#ps-q').waitFor();
    }
    await page.locator('.pro-filters summary').click();
    await page.locator('[data-a="provToggleAvail"]').click();
    assert.equal(await page.locator('.pro-filters').evaluate(el => el.open), true);
    await page.locator('#ps-q').fill('zzzzzz');
    await page.locator('#prov-page-list, #prov-res-wrap .empty2').waitFor();
    assert.equal(await page.locator('#prov-res-wrap .empty2').count(), 1);
    await page.locator('#tabs button').nth(1).click();
    await page.route('**/__lm_ai', route => route.fulfill({
      status: 503, contentType: 'application/json', body: '{"error":{"status":"UNAVAILABLE"}}'
    }));
    await page.locator('[data-lm-open]').click();
    await page.locator('.lm-retry').waitFor();
    assert.equal(await page.locator('.lm-form').isVisible(), true);
    await page.locator('.lm-form textarea').fill('وصف الصورة');
    await page.locator('.lm-close').click();
    await page.locator('#tabs button').nth(4).click();
    await page.locator('.view.on [data-a="tab"]').filter({ hasText: 'اللغة' }).click();
    assert.equal(await page.locator('.lang-card').count(), 8);
    assert.equal(await page.locator('#lang-q').count(), 0);
    if (width === 320) {
      await page.locator('.lang-card img').evaluateAll(images => images.forEach(img => { img.loading = 'eager'; }));
      await page.waitForFunction(() => document.querySelectorAll('.lang-card-media.is-fallback').length === 8);
    }
    assert.deepEqual(errors, []);
    await page.close();
    console.log('Mobile UI passed at ' + width + 'px');
  }
} finally {
  await browser.close();
}
