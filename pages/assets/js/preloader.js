(function () {
    'use strict';

    function dismissPreloader() {
        const preloader = document.getElementById('preloader');
        if (!preloader) return;
        preloader.style.transition = 'opacity 1s';
        preloader.style.opacity = '0';
        preloader.style.pointerEvents = 'none';
        window.setTimeout(function () {
            preloader.remove();
        }, 1000);
    }

    if (document.readyState === 'complete') {
        dismissPreloader();
    } else {
        window.addEventListener('load', dismissPreloader, { once: true });
    }
})();
