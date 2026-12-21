import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const taype = "https://taype.ruminantaudioworks.com";
const www = "https://www.ruminantaudioworks.com";
const script = await readFile(new URL("../assets/raw-redirect.js", import.meta.url), "utf8");
const timestamp = 1797446944089;

function tab() {
    const items = new Map();
    return {
        getItem: key => items.get(key) ?? null,
        setItem: (key, value) => items.set(key, value),
    };
}

function visit(url, sessionStorage = tab()) {
    const location = new URL(url);
    const destinations = [];
    location.replace = target => destinations.push(target);
    const warnings = [];
    const navigating = vm.runInNewContext(`${script}\nsiteIsNavigating`, {
        location, sessionStorage, URLSearchParams, Date: { now: () => timestamp },
        console: { warn: message => warnings.push(message) },
    });
    assert.equal(navigating, destinations.length === 1);
    return { destinations, warnings };
}

test("each retained page gets one attempt per tab, even if a 301 strips the query", async () => {
    const storage = tab();
    const query = "?ref=Artist_1&tag=a%20b&tag=%2B&empty=";
    for (const [source, target] of [
        ["/ruminant-audio-works/", "/"],
        ["/harmonculus/", "/harmonculus/"],
        ["/vintage-vocoder/", "/vintage-vocoder/"],
    ]) {
        const html = await readFile(new URL(`..${source}index.html`, import.meta.url), "utf8");
        assert.equal(html.match(/<script\b[^>]*>/)?.[0], '<script src="/assets/raw-redirect.js">');
        const url = taype + source;
        assert.deepEqual(visit(url + query + "#download", storage), {
            destinations: [`${www}${target}${query}&cb=${timestamp}#download`], warnings: [],
        });
        assert.deepEqual(visit(url, storage).destinations, []);
        assert.deepEqual(visit(url + "index.html?ref=Other", storage).destinations, []);
        assert.deepEqual(visit(url).destinations, [`${www}${target}?cb=${timestamp}`]);
    }
});

test("a cb parameter, other hosts and unrelated paths leave the page alone", () => {
    for (const url of [
        taype + "/harmonculus/?cb",
        taype + "/harmonculus/?ref=x&cb=123#download",
        taype + "/vintage-vocoder/?%63b=",
        www + "/harmonculus/",
        "http://localhost:8080/ruminant-audio-works/",
        taype + "/",
        taype + "/harmonculus/releases/",
    ]) {
        assert.deepEqual(visit(url, null), { destinations: [], warnings: [] }, url);
    }
});

test("if the tab cannot remember the attempt, keep the working page", () => {
    const denied = () => { throw new Error("Storage blocked"); };
    for (const storage of [
        { getItem: denied },
        { ...tab(), setItem: denied },
        { ...tab(), setItem() {} },
    ]) {
        const result = visit(taype + "/ruminant-audio-works/", storage);
        assert.deepEqual(result.destinations, []);
        assert.equal(result.warnings.length, 1);
    }
});

test("the six RAW pages use www canonicals and stay out of the TayPE sitemap", async () => {
    const sitemap = await readFile(new URL("../sitemap.xml", import.meta.url), "utf8");
    const locations = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), match => match[1]);
    assert.ok(locations.includes(taype + "/") && locations.includes(taype + "/product/"));
    for (const path of [
        "/ruminant-audio-works/", "/harmonculus/", "/vintage-vocoder/",
        "/harmonculus/releases/", "/harmonculus/guides/desktop/", "/harmonculus/guides/mpc/",
    ]) {
        const canonical = www + (path === "/ruminant-audio-works/" ? "/" : path);
        const html = await readFile(new URL(`..${path}index.html`, import.meta.url), "utf8");
        const links = Array.from(html.matchAll(/<link rel="canonical" href="([^"]+)"/g), match => match[1]);
        assert.deepEqual(links, [canonical], path);
        assert.ok(!locations.includes(taype + path) && !locations.includes(canonical), path);
    }
});
