(() => {
    const playerCopy = {
        "en-GB": {
            "load-bandcamp": "Load player",
            "bandcamp-notice": "Loading the player connects to Bandcamp, which may use cookies or browser storage.",
            "label-link": "Released on the RAW imprint",
            "load-video": "Load video",
            "video-notice": "Loading the video connects to YouTube. Google may use cookies and browser storage when you use the player.",
        },
    };

    const copy = playerCopy[document.documentElement.lang] || playerCopy["en-GB"];
    document.querySelectorAll("[data-player-copy], [data-youtube-copy]").forEach((node) => {
        node.textContent = copy[node.dataset.playerCopy || node.dataset.youtubeCopy];
    });

    document.querySelectorAll("[data-embed-player], [data-youtube-player]").forEach((player) => {
        const button = player.querySelector("[data-embed-load], [data-youtube-load]");
        const embed = player.querySelector("template");
        if (!button || !embed) return;

        button.hidden = false;
        button.addEventListener("click", () => {
            player.replaceChildren(embed.content.cloneNode(true));
            player.querySelector("iframe").focus();
        }, { once: true });
    });
})();
