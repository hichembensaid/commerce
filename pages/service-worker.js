/*
 * Service worker : mode hors ligne minimal.
 * - Pages et ressources : réseau d'abord, donc toujours à jour ; le cache ne sert qu'en cas de coupure.
 * - Hors ligne, une navigation affiche offline.php.
 * Les appels d'API et les requêtes non GET ne sont jamais interceptés.
 */
const CACHE_VERSION = 'lart-v1';
const OFFLINE_URL = new URL('offline.php', self.registration.scope).href;
const ASSETS_PATH = new URL('assets/', self.registration.scope).pathname;

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_VERSION)
            .then((cache) => cache.add(new Request(OFFLINE_URL, { cache: 'reload' })))
            .catch(() => {})
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

function isCacheableAsset(request, response) {
    const type = response.headers.get('content-type') || '';
    return response.ok && response.type === 'basic' && !type.includes('text/html') && request.url.startsWith(self.location.origin);
}

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request).catch(() => caches.match(OFFLINE_URL).then((cached) => cached || Response.error()))
        );
        return;
    }

    if (url.pathname.startsWith(ASSETS_PATH)) {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    if (isCacheableAsset(request, response)) {
                        const copy = response.clone();
                        caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
                    }
                    return response;
                })
                .catch(() => caches.match(request).then((cached) => cached || Response.error()))
        );
    }
});
