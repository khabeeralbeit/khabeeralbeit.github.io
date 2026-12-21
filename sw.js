/* خبير البيت — مفيش استخدام أوفلاين.
   النسخة دي بتشيل أي كاش قديم وبتلغي نفسها عند أول تحميل،
   فالمستخدم مش هيشوف بيانات قديمة محفوظة من غير ما يطلب. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try {
      const cs = await self.clients.matchAll({ type: 'window' });
      cs.forEach(function (c) { c.navigate(c.url).catch(function () {}); });
    } catch (err) {}
  })());
});
self.addEventListener('fetch', function () { /* no caching at all */ });
