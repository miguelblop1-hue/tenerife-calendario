/* SW kill-switch: elimina caches y se desregistra para evitar versiones viejas atrapadas (modo tipo Cima). */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    } catch {}
    try {
      await self.registration.unregister();
    } catch {}
    try {
      const clientsList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of clientsList) {
        // ask clients to reload so they stop being controlled by any old SW
        client.navigate(client.url);
      }
    } catch {}
  })());
});

self.addEventListener('fetch', (event) => {
  // No interceptar nada: dejar pasar a red.
  return;
});
