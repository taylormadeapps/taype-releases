// The older /cookies/ page clears TayPE only. /site-data/ also covers Harmonculus.
const removeAffiliateCookie = document.getElementById("remove-affiliate-cookie");
const removeAffiliateCookieStatus = document.getElementById("remove-affiliate-cookie-status");

removeAffiliateCookie.addEventListener("click", () => {
    const shared = ["ls_aff_ref"];
    if (document.getElementById("harmonculus-affiliate-tracking")) shared.push("raw_hm_ref");
    const names = new Set(["__Host-raw_taype_ref", ...shared]);
    const failure = "We couldn’t confirm removal. Please clear the cookies in your browser settings.";
    try {
        document.cookie = "__Host-raw_taype_ref=; Max-Age=0; Path=/; Secure; SameSite=Lax";
        for (const name of shared) {
            const expiry = name + "=; Max-Age=0; Path=/; Secure; SameSite=Lax";
            document.cookie = expiry;
            document.cookie = expiry + "; Domain=ruminantaudioworks.com";
        }
        const remaining = document.cookie.split(/;\s*/).some(entry => names.has(entry.split("=")[0]));
        removeAffiliateCookieStatus.textContent = remaining || !navigator.cookieEnabled
            ? failure : "The affiliate tracking cookies have been removed from this browser.";
    } catch {
        removeAffiliateCookieStatus.textContent = failure;
    }
});
