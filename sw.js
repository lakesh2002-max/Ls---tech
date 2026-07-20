const CACHE_NAME = 'lstech-v3-stable-cache';
const OFFLINE_URL = './offline.html';

const ASSETS_TO_CACHE = [
  './index.html',
  './offline.html',
  './privacy.html',
  './terms.html',
  './disclaimer.html',
  './css/variables.css',
  './css/light.css',
  './css/dark.css',
  './css/animations.css',
  './css/style.css',
  './css/responsive.css',
  './data/projects.js',
  './data/videos.js',
  './data/config.js',
  './languages/hi.js',
  './languages/en.js',
  './data/blogs.js',
  './data/prompts.js',
  './data/downloads.js',
  './js/utils.js',
  './js/language.js',
  './js/theme.js',
  './js/settings.js',
  './js/search.js',
  './js/navigation.js',
  './js/dashboard.js',
  './js/videos.js',
  './js/projects.js',
  './js/downloads.js',
  './js/prompts.js',
  './js/blog.js',
  './js/pwa.js',
  './js/main.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // Only cache GET requests
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // If online request is successful, update cache
        if (response.status === 200 && event.request.url.startsWith(self.location.origin)) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return response;
      })
      .catch(() => {
        // If offline, check cache
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          // If the request is for an HTML page and offline, show offline.html
          if (event.request.mode === 'navigate') {
            return caches.match(OFFLINE_URL);
          }
          return new Response('Offline connection failed', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: new Headers({ 'Content-Type': 'text/plain' })
          });
        });
      })
  );
});
