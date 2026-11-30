(function () {
    'use strict';

    var threshold = 400;
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'scroll-top-btn';
    button.hidden = true;
    button.setAttribute('aria-label', 'Remonter en haut de la page');
    button.innerHTML = '<i class="ti ti-arrow-up" aria-hidden="true"></i>';
    document.body.appendChild(button);

    var ticking = false;
    function update() {
        ticking = false;
        var visible = window.scrollY > threshold;
        if (button.hidden === visible) button.hidden = !visible;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(update);
        }
    }, { passive: true });

    button.addEventListener('click', function () {
        var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });

    update();
}());
