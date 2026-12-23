// The short video about the project: a poster on the page, and a dialog that
// plays it as large as the screen allows without moving the page.
//
// index.html holds <section class="site-video" data-seconds data-about hidden>.
// While data-seconds is 0 nothing is added and the section stays hidden.
// data-about tells a screen reader what the pictures show: the video has music
// and no speech.
(function () {
    // One copy for this site and the portfolio. The folder holds wide.mp4 and
    // wide.webp (16:9), phone.mp4 and phone.webp (9:16).
    const BASE = 'https://omegakavya.github.io/videos/brainbuddy';
    // A tall screen this narrow gets the 9:16 cut. A phone on its side does not.
    const PHONE = '(max-width: 640px) and (orientation: portrait)';

    const section = document.querySelector('.site-video');
    const seconds = Number(section.dataset.seconds);
    if (!seconds) return;

    section.innerHTML = `
        <button type="button" class="site-video-open" aria-haspopup="dialog">
            <span class="site-video-poster">
                <img src="${BASE}/wide.webp" width="1280" height="720" loading="lazy" decoding="async" alt="">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>
            </span>
            <span>
                <b>See what BrainBuddy does</b>
                <span class="site-video-length">${seconds} seconds, with music</span>
            </span>
        </button>
        <dialog class="site-video-dialog" aria-label="BrainBuddy video" aria-describedby="site-video-about">
            <p id="site-video-about" hidden></p>
        </dialog>`;
    section.querySelector('#site-video-about').textContent = section.dataset.about;
    section.hidden = false;

    const dialog = section.querySelector('dialog');
    const poster = section.querySelector('img');
    poster.addEventListener('error', () => { poster.style.visibility = 'hidden'; });

    // The video element is made when the visitor presses play, for the cut that
    // fits the screen, so one file is requested and none before that.
    section.querySelector('.site-video-open').addEventListener('click', () => {
        const cut = window.matchMedia(PHONE).matches ? 'phone' : 'wide';
        const stage = document.createElement('div');
        stage.className = 'site-video-stage';
        stage.dataset.cut = cut;
        stage.innerHTML = `
            <button type="button" class="site-video-close">Close</button>
            <video src="${BASE}/${cut}.mp4" poster="${BASE}/${cut}.webp" controls playsinline
                preload="none" tabindex="0" aria-label="BrainBuddy video"></video>`;
        dialog.append(stage);

        const video = stage.querySelector('video');
        stage.querySelector('button').addEventListener('click', () => dialog.close());
        video.addEventListener('error', () => {
            const message = document.createElement('p');
            message.className = 'site-video-failed';
            message.setAttribute('role', 'alert');
            message.textContent = 'The video did not load. Close this and try again.';
            stage.append(message);
        });
        pauseWithSpace(video);

        dialog.showModal();
        video.focus();
        // If the browser refuses to start it, the controls are there to press.
        video.play().catch(() => {});
    });

    dialog.addEventListener('close', () => dialog.querySelector('.site-video-stage').remove());

    // A press that starts on the video and ends beside it also arrives here as a
    // click on the dialog, so where it started decides.
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (event) => { pressedOutside = event.target === dialog; });
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog && pressedOutside) dialog.close();
    });

    // With the video focused, Space pauses in Chrome but scrolls the page in
    // Safari. Stop the scroll, and pause here only if the browser has not. After
    // Tab the player's own buttons can have the focus: their key presses also
    // arrive here as the video's, and Space is left to press the button.
    function pauseWithSpace(video) {
        let tabbed = false;
        let pausedBefore = false;
        const onKey = (event) => {
            if (event.key === 'Tab') tabbed = true;
            if (event.key !== ' ' || tabbed) return;
            event.preventDefault();
            if (event.type === 'keydown') {
                if (!event.repeat) pausedBefore = video.paused;
            } else if (video.paused === pausedBefore) {
                if (video.paused) video.play().catch(() => {});
                else video.pause();
            }
        };
        video.addEventListener('keydown', onKey);
        video.addEventListener('keyup', onKey);
    }
})();
