// Run before the deferred analytics and referral scripts on the three retained pages.
function followRawLink() {
    if (location.origin !== "https://taype.ruminantaudioworks.com") return false;
    if (new URLSearchParams(location.search).has("cb")) return false;

    const destinations = {
        "/ruminant-audio-works/": "/",
        "/harmonculus/": "/harmonculus/",
        "/vintage-vocoder/": "/vintage-vocoder/",
    };
    const path = destinations[location.pathname.replace(/\/index\.html$/, "/")];
    if (!path) return false;

    // A cached 301 can send us back without the query. Confirm the tab can
    // remember this attempt before leaving the working copy of the page.
    const key = `raw-redirect:${path}`;
    try {
        if (sessionStorage.getItem(key) !== null) return false;
        sessionStorage.setItem(key, "1");
        if (sessionStorage.getItem(key) !== "1") {
            console.warn("RAW redirect skipped because the browser did not retain the attempt.");
            return false;
        }

        // Keep the original encoding, repeated parameters and deep link intact.
        const query = location.search ? `${location.search}&` : "?";
        location.replace(`https://www.ruminantaudioworks.com${path}${query}cb=${Date.now()}${location.hash}`);
        return true;
    } catch (error) {
        console.warn("Could not redirect to RAW. Keeping the TayPE page open.", error);
        return false;
    }
}

const siteIsNavigating = followRawLink();
