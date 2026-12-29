// The gallery is independent of both the platform rotation and the installer guide.
(() => {
    const gallery = document.querySelector('.walkthrough');
    if (!gallery || !window.IntersectionObserver) return;
    const player = gallery.querySelector('.tour-player');
    const video = player.querySelector('video');
    if (!video.canPlayType('video/mp4')) return;
    const play = player.querySelector('.tour-play');
    const full = player.querySelector('.tour-full');
    const seek = player.querySelector('.tour-seek');
    const elapsed = player.querySelector('.tour-time');
    const length = player.querySelector('.tour-duration');
    const chapters = [...gallery.querySelectorAll('[data-at]')];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const clock = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
    const label = (button, value) => {
        button.title = value;
        button.setAttribute('aria-label', value);
    };
    let visible = false, paused = reduce.matches, blocked = false;
    let language = '', target = null;
    const text = (pt, en) => language === 'pt' ? pt : en;

    function paint() {
        const t = target ?? video.currentTime;
        const duration = video.duration || 26.2;
        const current = chapters.filter(button => Number(button.dataset.at) <= t).pop();
        chapters.forEach(button => {
            if (button === current) button.setAttribute('aria-current', 'true');
            else button.removeAttribute('aria-current');
        });
        seek.value = Math.round(t * 1000 / duration);
        seek.style.setProperty('--position', Number(seek.value) / 10 + '%');
        seek.setAttribute('aria-valuetext', clock(t) + ' / ' + clock(duration));
        elapsed.textContent = clock(t);
        length.textContent = clock(duration);
    }

    function controls() {
        const stopped = video.paused;
        label(play, stopped ? text('Reproduzir vídeo', 'Play video') : text('Pausar vídeo', 'Pause video'));
        play.querySelector('path').setAttribute('d', stopped ? 'M6 4v16l13-8Z' : 'M5 4h5v16H5zM14 4h5v16h-5z');
        label(full, document.fullscreenElement ? text('Sair do ecrã inteiro', 'Exit full screen') : text('Ecrã inteiro', 'Full screen'));
    }

    function sync() {
        const inView = visible || document.fullscreenElement === player || video.webkitDisplayingFullscreen;
        const covered = document.body.style.overflow === 'hidden' || document.querySelector('dialog[open]');
        const active = inView && !document.hidden && !covered && !gallery.hidden;
        const run = !!active && !paused && !blocked;
        video.autoplay = run;
        if (!run) video.pause();
        if ((run || (active && target !== null)) && !video.hasAttribute('src')) {
            video.preload = 'metadata';
            video.src = '/media/tour-' + language + '.mp4';
        }
        if (run && video.paused) video.play().catch(error => {
            if (error.name === 'NotAllowedError') blocked = true;
            controls();
        });
        controls();
    }
    function jump(time) {
        target = time;
        if (video.readyState >= 1) {
            video.currentTime = Math.min(time, video.duration);
            target = null;
        }
        paint();
    }
    function localize() {
        const lang = document.documentElement.lang.startsWith('pt') ? 'pt' : 'en';
        if (lang === language) return;
        language = lang;
        video.poster = '/media/tour-' + lang + '.webp';
        if (video.hasAttribute('src')) {
            target = target ?? video.currentTime;
            video.pause();
            video.removeAttribute('src');
            video.load();
        }
        blocked = false;
        sync();
    }
    video.muted = true;
    video.addEventListener('loadedmetadata', () => {
        if (target !== null) jump(target);
        paint();
    });
    video.addEventListener('error', () => {
        // Keep the original three screenshots usable even if the movie is unavailable.
        gallery.hidden = true;
        document.getElementById('tour-description').hidden = true;
    });
    for (const type of ['play', 'pause']) video.addEventListener(type, controls);
    video.addEventListener('timeupdate', paint);
    play.onclick = video.onclick = () => {
        paused = !video.paused;
        blocked = false;
        sync();
    };
    seek.oninput = () => {
        jump(Number(seek.value) * (video.duration || 26.2) / 1000);
        sync();
    };
    chapters.forEach(button => button.onclick = () => {
        jump(Number(button.dataset.at));
        paused = blocked = false;
        if (!visible) player.scrollIntoView({block:'center', behavior:'instant'});
        sync();
    });
    full.hidden = !player.requestFullscreen && !video.webkitEnterFullscreen;
    full.onclick = async () => {
        if (document.fullscreenElement) await document.exitFullscreen();
        else if (player.requestFullscreen) await player.requestFullscreen();
        else video.webkitEnterFullscreen();
    };
    document.addEventListener('fullscreenchange', sync);
    document.addEventListener('visibilitychange', sync);
    reduce.addEventListener('change', () => { paused = reduce.matches; sync(); });
    new MutationObserver(localize).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
    // Only watch the body itself for the existing screenshot viewer's scroll lock.
    new MutationObserver(sync).observe(document.body, {attributes:true, attributeFilter:['style']});
    new MutationObserver(sync).observe(document.body, {attributes:true, attributeFilter:['open'], subtree:true});
    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
    }, {rootMargin:'-64px 0px 0px 0px'}).observe(player);
    gallery.hidden = false;
    localize();
    paint();
})();
