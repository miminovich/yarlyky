// Нужен, чтобы Chrome устанавливал страницу как приложение. Без сети показывает сохранённую копию.
const CACHE = 'yarlyk-knyha_retseptiv-2', FILES = ['./', 'manifest.webmanifest', 'icon_192.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || Response.error())));
});
