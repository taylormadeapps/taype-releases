(() => {
    const demo = document.querySelector("[data-session-demo]");
    if (!demo) return;

    const poster = demo.querySelector(".session-demo-poster");
    const template = demo.querySelector("template");
    const status = demo.querySelector("[data-video-error]");

    poster.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();

        const video = template.content.querySelector("video").cloneNode(true);
        const reportError = () => {
            if (!video.isConnected) return;
            const restoreFocus = document.activeElement === video;
            video.replaceWith(poster);
            if (restoreFocus) poster.focus({ preventScroll: true });
            status.textContent = status.dataset.videoError;
        };

        status.textContent = "";
        video.poster = poster.querySelector("img").src;
        video.addEventListener("error", reportError, { once: true });
        poster.replaceWith(video);
        video.focus({ preventScroll: true });
        video.src = poster.href;
        video.play().catch((error) => {
            // A blocked autoplay leaves the native play control available.
            if (error.name !== "NotAllowedError" && error.name !== "AbortError") reportError();
        });
    });
})();
