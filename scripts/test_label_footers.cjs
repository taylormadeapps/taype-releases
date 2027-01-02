// Evidence: ui_e2e. Serve the local site in Playwright without contacting Bandcamp.
const assert = require('node:assert/strict');
const { existsSync } = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { chromium } = require('playwright');
const locales = require('../locales/licensing.json');

const root = path.resolve(__dirname, '..');
const site = 'https://taype.ruminantaudioworks.com';
const label = 'https://label.ruminantaudioworks.com/';
const routes = [
    '/', '/cookies/', '/made-in-taype/', '/privacy/', '/site-data/', '/terms/',
    '/harmonculus/eula/', '/harmonculus/guides/desktop/', '/harmonculus/guides/mpc/',
    '/harmonculus/releases/',
    // Exercise the retained pages after a cached redirect returns to TayPE.
    '/ruminant-audio-works/?cb=1', '/harmonculus/?cb=1', '/vintage-vocoder/?cb=1',
];

test('Each TayPE footer has one usable link to the record label', async t => {
    const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
    t.after(() => browser.close());
    const page = await browser.newPage({ locale: 'en-GB', reducedMotion: 'reduce' });
    await page.route('**/*', route => {
        const url = new URL(route.request().url());
        if (url.origin !== site) return route.abort();
        const file = path.resolve(root, '.' + url.pathname, url.pathname.endsWith('/') ? 'index.html' : '');
        if (!file.startsWith(root + path.sep) || !existsSync(file)) return route.abort();
        return route.fulfill({ path: file });
    });

    async function check(route, text) {
        await page.goto(site + route);
        const link = page.locator(`footer a[href="${label}"]`);
        assert.equal(await link.count(), 1, route);
        assert.equal(await link.textContent(), text, route);
        assert.equal(await link.getAttribute('target'), '_blank', route);
        assert.match(await link.getAttribute('rel'), /\bnoopener\b/, route);
        for (const width of [1280, 320]) {
            await page.setViewportSize({ width, height: 850 });
            assert.ok(await link.isVisible(), route);
            const box = await link.boundingBox();
            assert.ok(box.x >= 0 && box.x + box.width <= width + 1, route + ' at ' + width);
        }
    }

    for (const route of routes) await check(route, 'The Label');
    for (const [language, copy] of Object.entries(locales)) {
        const prefix = language === 'en-gb' ? '/' : '/' + language + '/';
        await check(language === 'en-gb' ? '/product/' : prefix, copy.footerLabel);
        await check(prefix + 'licensing/', copy.footerLabel);
    }
});
