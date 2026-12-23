const CACHE_NAME = 'gab24-shell-v1';
const APP_SHELL = [
    './',
    './index.html',
    './manifest.json',
    './robots.txt',
    './404.html',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(APP_SHELL))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => Promise.all(
            keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
        )).then(() => self.clients.claim())
    );
});

function isAppShellRequest(request) {
    const url = new URL(request.url);
    return url.origin === self.location.origin;
}

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;

    event.respondWith((async () => {
        const cache = await caches.open(CACHE_NAME);

        if (request.mode === 'navigate' || isAppShellRequest(request)) {
            try {
                const fresh = await fetch(request);
                if (fresh && fresh.ok) cache.put(request, fresh.clone());
                return fresh;
            } catch (err) {
                const cached = await cache.match(request);
                if (cached) return cached;
                const fallback = await cache.match('./index.html') || await cache.match('./');
                if (fallback) return fallback;
                throw err;
            }
        }

        const cached = await cache.match(request);
        try {
            const fresh = await fetch(request);
            if (fresh && (fresh.ok || fresh.type === 'opaque')) {
                cache.put(request, fresh.clone());
            }
            return fresh;
        } catch (err) {
            if (cached) return cached;
            throw err;
        }
    })());
});
