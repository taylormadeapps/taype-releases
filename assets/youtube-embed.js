(() => {
    const videoCopy = {
        "en-GB": {
            "load-video": "Load video",
            "video-notice": "Loading the video connects to YouTube. Google may use cookies and browser storage when you use the player.",
        },
    };

    const copy = videoCopy[document.documentElement.lang] || videoCopy["en-GB"];
    document.querySelectorAll("[data-youtube-copy]").forEach((node) => {
        node.textContent = copy[node.dataset.youtubeCopy];
    });

    document.querySelectorAll("[data-youtube-player]").forEach((player) => {
        const button = player.querySelector("[data-youtube-load]");
        const embed = player.querySelector("template");
        if (!button || !embed) return;

        button.hidden = false;
        button.addEventListener("click", () => {
            player.replaceChildren(embed.content.cloneNode(true));
            player.querySelector("iframe").focus();
        }, { once: true });
    });
})();
