const CACHE_NAME = 'hks-cache-v3.1';
const AUDIO_DOWNLOAD_CACHE = 'hks-audio-downloads-v1';
const ASSETS_TO_CACHE = [
  './',
  'index.html',
  'manifest.json',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'data/sandhis.json'
];

// Install Event - Precache key resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[Service Worker] Pre-caching core assets');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => self.skipWaiting())
      .catch((err) => {
        console.error('[Service Worker] Install precaching failed:', err);
      })
  );
});

// Activate Event - Clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME && key !== AUDIO_DOWNLOAD_CACHE) {
            console.log('[Service Worker] Removing old cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Hybrid Strategy
self.addEventListener('fetch', (event) => {
  // Only handle GET requests from the same origin
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.location.origin)) {
    return;
  }

  // Intercept and serve cached audio files with proper HTTP 206 Range requests
  // so Android Chrome can seek offline audio files natively.
  if (event.request.url.includes('/audio/')) {
    event.respondWith(
      caches.open(AUDIO_DOWNLOAD_CACHE).then(async (cache) => {
        const cachedResponse = await cache.match(event.request.url);
        if (cachedResponse) {
          return serveRangeRequest(event.request, cachedResponse);
        }
        return fetch(event.request);
      })
    );
    return;
  }

  const isNavigation = event.request.mode === 'navigate';

  if (isNavigation) {
    // 1. Network-First with Cache Fallback for HTML Page Navigation
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          // Offline fallback: serve cached index.html or root
          return caches.match('index.html') || caches.match('./') || caches.match('/');
        })
    );
  } else {
    // 2. Cache-First with Network Fallback for static assets (JS, CSS, images, JSON, MD)
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }

        return fetch(event.request).then((networkResponse) => {
          // Cache successful same-origin static assets dynamically
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
          return networkResponse;
        }); // Let network errors propagate naturally so browser handles them
      })
    );
  }
});

// Helper to serve HTTP 206 Partial Content responses from cached blobs.
// This is required for Chrome on Android to enable seeking in offline files.
function serveRangeRequest(request, cachedResponse) {
  const rangeHeader = request.headers.get('range');
  if (!rangeHeader) return Promise.resolve(cachedResponse);

  return cachedResponse.blob().then((blob) => {
    const bytes = /^bytes=(\d+)-(\d+)?$/.exec(rangeHeader);
    if (!bytes) return cachedResponse;

    const start = parseInt(bytes[1], 10);
    const end = bytes[2] ? parseInt(bytes[2], 10) : blob.size - 1;

    const slicedBlob = blob.slice(start, end + 1);
    
    // Copy the original headers to a new mutable Headers object
    const headers = new Headers(cachedResponse.headers);
    headers.set('Content-Range', `bytes ${start}-${end}/${blob.size}`);
    headers.set('Content-Length', slicedBlob.size.toString());
    headers.set('Accept-Ranges', 'bytes');

    const slicedResponse = new Response(slicedBlob, {
      status: 206,
      statusText: 'Partial Content',
      headers: headers
    });

    return slicedResponse;
  });
}
