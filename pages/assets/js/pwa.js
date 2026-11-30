document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    if (!('serviceWorker' in navigator)) return;

    window.addEventListener('load', function () {
        navigator.serviceWorker
            .register('service-worker.js', { updateViaCache: 'none' })
            .then(function (registration) {
                return registration.update();
            })
            .catch(function (err) {
                console.warn('Service Worker non enregistré :', err);
            });
    });
});
