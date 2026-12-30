// Run with Playwright on NODE_PATH. Players and external links are intercepted.
const assert = require('node:assert/strict');
const path = require('node:path');
const { existsSync } = require('node:fs');
const { test } = require('node:test');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const site = 'https://taype.ruminantaudioworks.com';
const label = 'https://ruminantaudioworks.bandcamp.com/';

test('Shanti loads independently on request and links to the RAW roster', async t => {
    const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
    t.after(() => browser.close());
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const external = [];
    await context.route('**/*', route => {
        const url = new URL(route.request().url());
        if (url.origin !== site) {
            external.push(url.href);
            return route.fulfill({ contentType: 'text/html', body: '<title>External page</title>' });
        }
        const file = path.resolve(root, '.' + url.pathname, url.pathname.endsWith('/') ? 'index.html' : '');
        if (!file.startsWith(root + path.sep) || !existsSync(file)) return route.abort();
        return route.fulfill({ path: file });
    });

    const page = await context.newPage();
    const card = page.locator('#shanti');
    const button = card.getByRole('button', { name: 'Load player' });
    const link = card.getByRole('link', { name: /Released on the RAW imprint/ });
    await page.goto(site + '/made-in-taype/');
    assert.equal(await page.locator('iframe').count(), 0);
    assert.deepEqual(external, []);
    assert.equal(await link.getAttribute('href'), label);
    assert.equal(await link.getAttribute('target'), '_blank');
    assert.match(await link.getAttribute('rel'), /\bnoopener\b/);
    assert.match(await card.locator('#shanti-notice').textContent(), /Bandcamp/);

    for (const width of [1440, 320]) {
        await page.setViewportSize({ width, height: 900 });
        const cover = await card.locator('picture').boundingBox();
        const loaded = page.waitForResponse(response => response.url().startsWith('https://bandcamp.com/EmbeddedPlayer/'));
        await button.press('Enter');
        assert.match((await loaded).url(), /\/track=1271501180\/.*\/artwork=only\//);
        const frame = card.locator('iframe');
        assert.ok(await frame.evaluate(el => el === document.activeElement));
        const box = await frame.boundingBox();
        assert.equal(box.width, cover.width);
        assert.equal(box.height, box.width);
        assert.ok(box.x >= 0 && box.x + box.width <= width);
        assert.equal(await page.locator('iframe').count(), 1);
        assert.ok(await page.getByRole('button', { name: 'Load video' }).isVisible());
        await page.reload();
        assert.equal(await page.locator('iframe').count(), 0);
        assert.ok(await button.isVisible());
    }
    assert.equal(external.length, 2);
    await page.getByRole('button', { name: 'Load video' }).press('Enter');
    assert.match(await page.locator('iframe').getAttribute('src'), /youtube-nocookie\.com\/embed\/xz0eMapY_00/);
    assert.ok(await button.isVisible());
});
