const CACHE_NAME = 'leap-cache-v24';
const urlsToCache = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './etymology.js',
  './etymology-details.js',
  './example-images.js',
  './pronunciations.js',
  './manifest.json',
  './クイズ正解2.mp3',
  './images/logo.png',
  './images/lucide-settings.svg',
  './images/lucide-moon.svg',
  './images/lucide-sun.svg',
  './images/icon-192.png',
  './images/icon-512.png'
];

// インストール時にキャッシュする
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache).then(() => self.skipWaiting());
    })
  );
});

// フェッチ時にキャッシュを返す
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});

// 新しいSWがインストールされたら古いキャッシュを削除
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((keyList) =>
      Promise.all(
        keyList.map((key) => {
          if (!cacheWhitelist.includes(key)) {
            return caches.delete(key);
          }
        })
      )
    ).then(() => self.clients.claim())
  );
});
