// Evidence: ui_e2e. Run with Playwright on NODE_PATH. All requests stay local.
const assert = require('node:assert/strict');
const { existsSync } = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const site = 'https://taype.ruminantaudioworks.com';
const manual = 'https://ruminant-audio-works.gitbook.io/taype/en-gb/';
const labels = {
    'en-gb': 'Docs',
    ar: 'الدليل (بالإنجليزية)',
    'ja-jp': 'マニュアル（英語）',
    'ko-kr': '매뉴얼(영문)',
    'zh-cn': '使用手册（英文版）',
    'fr-fr': 'Manuel (en anglais)',
    'de-de': 'Handbuch (auf Englisch)',
    'es-es': 'Manual (en inglés)',
    'is-is': 'Handbók (á ensku)',
    'nl-nl': 'Handleiding (in het Engels)',
    'it-it': 'Manuale (in inglese)',
    'pl-pl': 'Instrukcja (po angielsku)',
    'uk-ua': 'Посібник (англійською)',
    'el-gr': 'Εγχειρίδιο (στα αγγλικά)',
};

test('Every product page links to the English manual and identifies its language in translation', async t => {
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
    await page.goto(site + '/product/');
    const locales = await page.locator('#lang-select option').evaluateAll(options => options.map(o => o.value));
    assert.deepEqual([...locales].sort(), Object.keys(labels).sort());
    for (const locale of locales) {
        await t.test(locale, async () => {
            const english = locale === 'en-gb';
            await page.goto(site + (english ? '/product/' : '/' + locale + '/'));
            assert.equal(await page.locator('html').getAttribute('lang'), Intl.getCanonicalLocales(locale)[0]);
            const pdf = page.locator('#community-card-1-pdf');
            assert.ok(await pdf.isVisible());
            assert.equal(await pdf.getAttribute('href'),
                'https://github.com/taylormadeapps/taype-releases/releases/latest/download/TayPE-Manual.pdf');
            const links = await page.locator('[data-docs-link]').evaluateAll(nodes =>
                nodes.map(a => [a.id, a.href, a.textContent.trim()]));
            const label = labels[locale];
            const arrow = locale === 'ar' ? '←' : '→';
            assert.deepEqual(links, [
                ['nav-docs', manual, label],
                ['community-card-1-link', manual, english ? 'Read the Fine Manual →' : label + ' ' + arrow],
                ['footer-docs', manual, label],
            ]);
        });
    }
});
