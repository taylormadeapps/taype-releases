// Evidence: ui_e2e. Run inside the TayPE workspace, with Playwright on NODE_PATH.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const origin = 'https://taype.ruminantaudioworks.com';
const code = 'FLOW25';

test('January banner leads to the local licence choices and clears the menu', async t => {
    const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
    t.after(() => browser.close());
    for (const javaScriptEnabled of [true, false]) {
        const context = await browser.newContext({ javaScriptEnabled, locale: 'en-GB', reducedMotion: 'reduce' });
        await context.route('**/*', route => {
            const url = new URL(route.request().url());
            if (url.origin !== origin) return route.abort();
            const file = path.resolve(root, '.' + url.pathname, url.pathname.endsWith('/') ? 'index.html' : '');
            return file.startsWith(root + path.sep) && fs.existsSync(file) ?
                route.fulfill({ path: file }) : route.abort();
        });
        const page = await context.newPage();
        await page.goto(origin + '/product/');
        const locales = await page.locator('#lang-select option').evaluateAll(options => options.map(o => o.value));
        for (const locale of ['', ...(javaScriptEnabled ? locales : ['en-gb'])]) {
            const visit = locale ? '/' + (locale === 'en-gb' ? 'product' : locale) + '/' : '/';
            if (locale) assert.equal(fs.readFileSync(path.join(root, visit, 'index.html'), 'utf8'),
                fs.readFileSync(path.join(root, 'product/index.html'), 'utf8'), visit);
            await page.goto(origin + visit);
            const link = page.locator('.taype-sale-buy');
            assert.equal(await page.locator('.taype-sale-code').innerText(), code);
            assert.equal(await link.getAttribute('href'), locale ? '#pricing' : '/product/#pricing');
            const copy = await page.locator('#sale-name, #sale-saving, #sale-use, #sale-buy').allTextContents();
            assert.equal(copy.length, 4);
            assert.ok(copy.every(Boolean));
            if (!locale || locale === 'en-gb') assert.deepEqual(copy, ['January sale', '25% off', 'Use code', 'Buy Now']);
            else assert.ok(!copy.includes('January sale') && !copy.includes('Buy Now'), locale);
            for (const width of [1280, 768, 390, 320]) {
                await page.setViewportSize({ width, height: 840 });
                // The site measures the wrapped menu on resize. Without JS the menu is in flow.
                if (javaScriptEnabled && locale) {
                    await page.waitForFunction(() => {
                        const nav = document.querySelector('nav').getBoundingClientRect();
                        return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-anchor-offset')) === Math.ceil(nav.height + 24);
                    }, null, { timeout: 4000, polling: 50 });
                }
                const fits = await link.evaluate(a => {
                    const box = a.closest('aside').getBoundingClientRect();
                    const nav = document.querySelector('nav')?.getBoundingClientRect();
                    const style = getComputedStyle(a);
                    return box.top >= (nav?.bottom || 0) - 1 && box.left >= 0 && box.right <= innerWidth &&
                        a.closest('aside').scrollWidth <= innerWidth && a.offsetHeight >= 44 &&
                        style.backgroundColor === 'rgb(56, 118, 56)' && style.color === 'rgb(255, 255, 255)';
                });
                assert.ok(fits, visit + ' at ' + width + ' JS=' + javaScriptEnabled);
            }
            await link.press('Enter');
            await page.waitForURL(origin + (locale ? visit : '/product/') + '#pricing', { timeout: 5000 });
            assert.equal(await page.locator('#pricing [data-checkout-product]').count(), 2);
        }
        await context.close();
    }
});
