// Run with Playwright on NODE_PATH. No requests leave the browser.
const assert = require('node:assert/strict');
const path = require('node:path');
const { existsSync } = require('node:fs');
const { test } = require('node:test');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const site = 'https://taype.ruminantaudioworks.com';
const account = 'https://account.ruminantaudioworks.com/';

test('My account ends the landing footer and each localised product menu', async t => {
    const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
    t.after(() => browser.close());
    const context = await browser.newContext({ locale: 'en-GB', reducedMotion: 'reduce' });
    await context.route('**/*', route => {
        const url = new URL(route.request().url());
        if (url.href === account) return route.fulfill({ contentType: 'text/html', body: '<title>Account</title>' });
        if (url.origin !== site) return route.abort();
        const file = path.resolve(root, '.' + url.pathname, url.pathname.endsWith('/') ? 'index.html' : '');
        if (!file.startsWith(root + path.sep) || !existsSync(file)) return route.abort();
        return route.fulfill({ path: file });
    });
    const page = await context.newPage();
    await page.goto(site + '/product/');
    const locales = await page.locator('#lang-select option').evaluateAll(options => options.map(o => o.value));
    assert.ok(locales.includes('en-gb') && locales.includes('ar'));
    for (const locale of ['', ...locales]) {
        const url = site + (locale ? '/' + (locale === 'en-gb' ? 'product' : locale) + '/' : '/');
        await page.goto(url, { waitUntil: 'domcontentloaded' });
        await page.evaluate(() => document.fonts.ready);
        const link = page.locator('.account-link');
        assert.equal(await link.count(), 1, url);
        const menu = locale ? 'nav .nav-links' : 'footer .footer-links';
        assert.equal(await page.locator(menu + ' > .account-link:last-child').count(), 1, url);
        assert.equal(await link.getAttribute('href'), account);
        assert.equal(await link.getAttribute('target'), '_blank');
        assert.match(await link.getAttribute('rel'), /\bnoopener\b/);
        assert.ok(await link.locator('svg[aria-hidden="true"]').isVisible());
        const english = !locale || locale === 'en-gb';
        const label = (await link.textContent()).trim();
        const hint = await link.getAttribute('title');
        assert.ok(label && hint, url);
        assert.equal(label === 'My account', english, url);
        assert.equal(hint === 'Opens in a new tab', english, url);
        if (locale) {
            const buy = page.locator('#nav-pricing');
            const download = page.locator('#nav-download-link');
            assert.equal(await page.locator('nav #nav-pricing + #nav-download-link').count(), 1, url);
            assert.equal(await buy.getAttribute('href'), '#pricing');
            assert.equal(await download.getAttribute('href'), '#download');
            const labels = await Promise.all([buy.textContent(), download.textContent()]);
            assert.ok(labels.every(label => label.trim()), url);
            if (english) assert.deepEqual(labels, ['Buy', 'Download']);
            for (const target of [buy, download]) {
                await target.focus();
                await page.keyboard.press('Enter');
                assert.equal(page.url(), url + await target.getAttribute('href'));
            }
            await page.goto(url, { waitUntil: 'domcontentloaded' });
        }
        for (const width of [1440, 1280, 768, 360, 320]) {
            await page.setViewportSize({ width, height: 850 });
            if (locale) {
                const [buy, download] = await page.locator('#nav-pricing, #nav-download-link').evaluateAll(
                    links => links.map(link => link.getBoundingClientRect()));
                assert.ok(buy.top < download.bottom && download.top < buy.bottom, url + ' at ' + width);
                assert.ok(buy.right <= download.left || download.right <= buy.left, url + ' at ' + width);
                assert.ok(Math.min(buy.left, download.left) >= 0 && Math.max(buy.right, download.right) <= width);
            }
            const fits = await link.evaluate(a => {
                const box = a.getBoundingClientRect();
                const menu = a.parentElement.getBoundingClientRect();
                return box.left >= 0 && box.right <= innerWidth &&
                    (!a.closest('nav') || Math.abs(box.right - menu.right) < 1);
            });
            assert.ok(fits, url + ' at ' + width);
        }
        await link.focus();
        const [tab] = await Promise.all([context.waitForEvent('page'), page.keyboard.press('Enter')]);
        await tab.waitForURL(account);
        assert.equal(await tab.evaluate(() => window.opener === null), true);
        assert.equal(page.url(), url);
        await tab.close();
    }
});
