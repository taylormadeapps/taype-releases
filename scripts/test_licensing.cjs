// Evidence: ui_e2e. Playwright serves the generated site from disk, with no external traffic.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const origin = 'https://taype.ruminantaudioworks.com';
const copy = require('../locales/licensing.json');
const release = fs.readFileSync(path.join(root, 'release.toml'), 'utf8');
const major = Number(release.match(/^version\s*=\s*"(\d+)\./m)[1]);
const versions = text => text.replace('{current}', major + '.x').replace('{next}', (major + 1) + '.x');
const mailbox = 'mailto:concessions@ruminantaudioworks.com';

async function checkWidth(page, selector) {
    for (const width of [1280, 390, 320]) {
        await page.setViewportSize({ width, height: 844 });
        const clipped = await page.locator(selector).evaluateAll(elements => elements.filter(element => {
            const box = element.getBoundingClientRect();
            return box.left < -1 || box.right > innerWidth + 1 || element.scrollWidth > element.clientWidth + 1;
        }).map(element => element.id || element.className || element.tagName));
        assert.deepEqual(clipped, [], page.url() + ' at ' + width);
    }
}

test('perpetual licence cards link to the matching two-Era guide in every language', async t => {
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
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        await page.goto(origin);
        const landing = page.locator('.session-licensing');
        const dealHeading = await page.locator('#taype-trustware-heading').innerText();
        assert.equal(dealHeading, 'Here’s the deal.');
        assert.equal(await landing.locator('strong').innerText(), '2 major versions included');
        assert.ok((await landing.innerText()).includes(copy['en-gb'].entitlement));
        assert.match(await landing.innerText(), /current major version and the next one when it’s released/);
        assert.match(await landing.innerText(), /All updates to both major versions are included/);
        assert.doesNotMatch(await landing.innerText(), /\d+\.x|support/i);
        assert.equal(await landing.locator('a').innerText(), 'Licensing');
        assert.equal(await landing.locator('a').getAttribute('href'), '/licensing/');
        await checkWidth(page, '.session-licensing');
        await page.goto(origin + '/terms/');
        assert.equal(await page.locator('.short-version a[href="/licensing/"]').count(), 1);
        await checkWidth(page, '.short-version');
        for (const key of javaScriptEnabled ? Object.keys(copy) : ['en-gb']) {
            const locale = copy[key];
            const product = key === 'en-gb' ? '/product/' : '/' + key + '/';
            const guide = key === 'en-gb' ? '/licensing/' : product + 'licensing/';
            await page.goto(origin + product + '#pricing');
            const panel = page.locator('#pricing .trustware-notice');
            const heading = panel.locator('h3#demo-heading');
            const connector = panel.locator('#demo-connector');
            assert.ok(await heading.isVisible() && await connector.isVisible(), key);
            assert.equal(await panel.locator('li').count(), 5);
            assert.ok(await panel.locator('#demo-trust-1').isVisible(), key);
            assert.equal(await panel.locator('a, [id^="pricing-"]').count(), 0);
            assert.ok(!(await panel.innerText()).includes(locale.lead));
            assert.equal(await page.locator('#pricing').getByText(locale.lead, {exact: true}).count(), 2);
            assert.ok(await page.locator('.pricing-cards + #pricing-cadence-note').isVisible());
            if (key === 'en-gb') {
                assert.equal(await heading.innerText(), "Here's the deal.");
                assert.equal(await panel.locator('#demo-trust-1').innerText(), 'No subscriptions');
                assert.equal(await connector.innerText(), 'Try TayPE properly. If it becomes part of how you make music, buy a perpetual licence. That keeps TayPE breaking new ground, and bugs squashed.');
            } else {
                for (const item of [heading, panel.locator('#demo-trust-1'), connector]) {
                    assert.ok((await item.innerText()).trim(), key);
                    assert.doesNotMatch(await item.innerText(), /Here's the deal|No subscriptions|Try TayPE properly/);
                }
            }
            const cards = page.locator('#pricing .price-card');
            assert.deepEqual(await cards.locator('.price-note').allTextContents(), [locale.note, locale.note]);
            assert.deepEqual(await cards.locator('li:first-child').allTextContents(), [locale.lead, locale.lead]);
            for (const link of [page.locator('#pricing-licensing'), cards.nth(0).locator('.licensing-link'),
                cards.nth(1).locator('.licensing-link')]) {
                assert.ok(await link.isVisible());
                assert.equal(await link.getAttribute('href'), guide);
                assert.equal(await link.innerText(), locale.title);
            }
            for (const [selector, text] of Object.entries({
                '#pricing-ownership-note': locale.ownership,
                '#pricing-upgrade': locale.upgrade, '#pricing-entitlement': locale.entitlement,
                '#moonbase-accessibility-note': locale.concessions, '#accessibility-note': locale.manualConcessions,
            })) {
                assert.equal(await page.locator(selector).innerText(), text);
            }
            assert.equal(await page.locator('#accessibility-mailto').getAttribute('href'), mailbox);
            const note = page.locator(javaScriptEnabled ? '#moonbase-accessibility-note' : '#accessibility-note');
            assert.ok(await note.isVisible());
            assert.equal(await page.locator('.price-accessibility span:visible').count(), 1);
            if (key === 'en-gb') {
                await page.setViewportSize({ width: 1280, height: 844 });
                await page.evaluate(() => document.fonts.ready);
                assert.equal(await note.evaluate(el => el.getClientRects().length), 1);
            }
            await checkWidth(page, '#pricing, .trustware-notice, #pricing-cadence-note, .pricing-cards, .price-card, .price-accessibility');
            assert.ok(!/\bEras?\b|one-time purchase|lifetime free updates|support|\d+\.x/i.test(await page.locator('#pricing').innerText()));
            const link = page.locator('#pricing-licensing');
            assert.equal(await link.getAttribute('href'), guide);
            await link.press('Enter');
            await page.waitForURL(origin + guide);
            assert.equal(await page.locator('h1').innerText(), locale.title);
            assert.equal(await page.locator('[rel=canonical]').getAttribute('href'), origin + guide);
            assert.equal(await page.locator('details a').count(), Object.keys(copy).length - 1);
            assert.equal(await page.locator('.concessions a').getAttribute('href'), mailbox);
            const body = await page.locator('main').innerText();
            for (const field of ['ownership', 'upgrade', 'coverage', 'example', 'updates', 'timing', 'reason', 'concessions']) {
                assert.ok(body.includes(locale[field]), key + ' ' + field);
            }
            assert.ok(body.includes(locale.lead));
            assert.ok(body.includes(versions(locale.versions)));
            assert.doesNotMatch(body, /support/i);
            if (key === 'en-gb') {
                assert.equal(locale.title, 'Licensing');
                assert.ok(body.includes('TayPE ' + major + '.x is available now.'));
                assert.ok(body.includes('TayPE ' + (major + 1) + '.x when it’s released.'));
            }
            assert.ok(locale.example.includes('1.x') && locale.example.includes('2.x'));
            await page.locator('summary').click();
            await checkWidth(page, 'body, header, nav, main, .links, footer');
            await page.locator('summary').click();
            await page.locator('.links a').first().click();
            await page.waitForURL(url => url.pathname === product && url.hash === '#pricing');
        }
        assert.deepEqual(errors, []);
        await context.close();
    }
});
