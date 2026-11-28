// Patomorfologia PWA Offline Service Worker (v2: Network-First for app code, Cache-First for images & dataset)
const CORE_CACHE = 'pato-core-v2';
const IMG_CACHE = 'pato-img-v1';
const CORE_URLS = ["./", "./index.html", "./styles.css", "./app.js", "./data/dataset.js", "./manifest.webmanifest", "./assets/icon-180.png", "./assets/icon-192.png", "./assets/icon-512.png"];
const IMG_URLS = ["./assets/images/img_0001.webp", "./assets/images/img_0002.webp", "./assets/images/img_0003.webp", "./assets/images/img_0004.webp", "./assets/images/img_0005.webp", "./assets/images/img_0006.webp", "./assets/images/img_0007.webp", "./assets/images/img_0008.webp", "./assets/images/img_0009.webp", "./assets/images/img_0010.webp", "./assets/images/img_0011.webp", "./assets/images/img_0012.webp", "./assets/images/img_0013.webp", "./assets/images/img_0014.webp", "./assets/images/img_0015.webp", "./assets/images/img_0016.webp", "./assets/images/img_0017.webp", "./assets/images/img_0018.webp", "./assets/images/img_0019.webp", "./assets/images/img_0020.webp", "./assets/images/img_0021.webp", "./assets/images/img_0022.webp", "./assets/images/img_0023.webp", "./assets/images/img_0024.webp", "./assets/images/img_0025.webp", "./assets/images/img_0026.webp", "./assets/images/img_0027.webp", "./assets/images/img_0028.webp", "./assets/images/img_0029.webp", "./assets/images/img_0030.webp", "./assets/images/img_0031.webp", "./assets/images/img_0032.webp", "./assets/images/img_0033.webp", "./assets/images/img_0034.webp", "./assets/images/img_0035.webp", "./assets/images/img_0036.webp", "./assets/images/img_0037.webp", "./assets/images/img_0038.webp", "./assets/images/img_0039.webp", "./assets/images/img_0040.webp", "./assets/images/img_0041.webp", "./assets/images/img_0042.webp", "./assets/images/img_0043.webp", "./assets/images/img_0044.webp", "./assets/images/img_0045.webp", "./assets/images/img_0046.webp", "./assets/images/img_0047.webp", "./assets/images/img_0048.webp", "./assets/images/img_0049.webp", "./assets/images/img_0050.webp", "./assets/images/img_0051.webp", "./assets/images/img_0052.webp", "./assets/images/img_0053.webp", "./assets/images/img_0054.webp", "./assets/images/img_0055.webp", "./assets/images/img_0056.webp", "./assets/images/img_0057.webp", "./assets/images/img_0058.webp", "./assets/images/img_0060.webp", "./assets/images/img_0061.webp", "./assets/images/img_0062.webp", "./assets/images/img_0063.webp", "./assets/images/img_0064.webp", "./assets/images/img_0065.webp", "./assets/images/img_0066.webp", "./assets/images/img_0067.webp", "./assets/images/img_0068.webp", "./assets/images/img_0069.webp", "./assets/images/img_0070.webp", "./assets/images/img_0071.webp", "./assets/images/img_0072.webp", "./assets/images/img_0073.webp", "./assets/images/img_0074.webp", "./assets/images/img_0075.webp", "./assets/images/img_0076.webp", "./assets/images/img_0077.webp", "./assets/images/img_0078.webp", "./assets/images/img_0079.webp", "./assets/images/img_0080.webp", "./assets/images/img_0082.webp", "./assets/images/img_0083.webp", "./assets/images/img_0084.webp", "./assets/images/img_0085.webp", "./assets/images/img_0089.webp", "./assets/images/img_0090.webp", "./assets/images/img_0091.webp", "./assets/images/img_0092.webp", "./assets/images/img_0093.webp", "./assets/images/img_0094.webp", "./assets/images/img_0095.webp", "./assets/images/img_0096.webp", "./assets/images/img_0097.webp", "./assets/images/img_0098.webp", "./assets/images/img_0099.webp", "./assets/images/img_0100.webp", "./assets/images/img_0101.webp", "./assets/images/img_0102.webp", "./assets/images/img_0103.webp", "./assets/images/img_0104.webp", "./assets/images/img_0105.webp", "./assets/images/img_0106.webp", "./assets/images/img_0107.webp", "./assets/images/img_0108.webp", "./assets/images/img_0109.webp", "./assets/images/img_0110.webp", "./assets/images/img_0111.webp", "./assets/images/img_0112.webp", "./assets/images/img_0113.webp", "./assets/images/img_0114.webp", "./assets/images/img_0117.webp", "./assets/images/img_0118.webp", "./assets/images/img_0119.webp", "./assets/images/img_0120.webp", "./assets/images/img_0121.webp", "./assets/images/img_0122.webp", "./assets/images/img_0123.webp", "./assets/images/img_0124.webp", "./assets/images/img_0125.webp", "./assets/images/img_0126.webp", "./assets/images/img_0127.webp", "./assets/images/img_0128.webp", "./assets/images/img_0129.webp", "./assets/images/img_0130.webp", "./assets/images/img_0131.webp", "./assets/images/img_0132.webp", "./assets/images/img_0133.webp", "./assets/images/img_0134.webp", "./assets/images/img_0135.webp", "./assets/images/img_0136.webp", "./assets/images/img_0137.webp", "./assets/images/img_0138.webp", "./assets/images/img_0139.webp", "./assets/images/img_0140.webp", "./assets/images/img_0141.webp", "./assets/images/img_0142.webp", "./assets/images/img_0143.webp", "./assets/images/img_0144.webp", "./assets/images/img_0145.webp", "./assets/images/img_0146.webp", "./assets/images/img_0147.webp", "./assets/images/img_0148.webp", "./assets/images/img_0149.webp", "./assets/images/img_0150.webp", "./assets/images/img_0151.webp", "./assets/images/img_0152.webp", "./assets/images/img_0153.webp", "./assets/images/img_0154.webp", "./assets/images/img_0155.webp", "./assets/images/img_0157.webp", "./assets/images/img_0158.webp", "./assets/images/img_0159.webp", "./assets/images/img_0160.webp", "./assets/images/img_0161.webp", "./assets/images/img_0162.webp", "./assets/images/img_0163.webp", "./assets/images/img_0164.webp", "./assets/images/img_0165.webp", "./assets/images/img_0166.webp", "./assets/images/img_0167.webp", "./assets/images/img_0168.webp", "./assets/images/img_0169.webp", "./assets/images/img_0170.webp", "./assets/images/img_0171.webp", "./assets/images/img_0172.webp", "./assets/images/img_0173.webp", "./assets/images/img_0174.webp", "./assets/images/img_0175.webp", "./assets/images/img_0176.webp", "./assets/images/img_0177.webp", "./assets/images/img_0178.webp", "./assets/images/img_0179.webp", "./assets/images/img_0180.webp", "./assets/images/img_0181.webp", "./assets/images/img_0182.webp", "./assets/images/img_0183.webp", "./assets/images/img_0184.webp", "./assets/images/img_0185.webp", "./assets/images/img_0186.webp", "./assets/images/img_0187.webp", "./assets/images/img_0188.webp", "./assets/images/img_0189.webp", "./assets/images/img_0190.webp", "./assets/images/img_0191.webp", "./assets/images/img_0192.webp", "./assets/images/img_0193.webp", "./assets/images/img_0194.webp", "./assets/images/img_0195.webp", "./assets/images/img_0196.webp", "./assets/images/img_0197.webp", "./assets/images/img_0198.webp", "./assets/images/img_0199.webp", "./assets/images/img_0200.webp", "./assets/images/img_0201.webp", "./assets/images/img_0202.webp", "./assets/images/img_0203.webp", "./assets/images/img_0204.webp", "./assets/images/img_0205.webp", "./assets/images/img_0206.webp", "./assets/images/img_0207.webp", "./assets/images/img_0208.webp", "./assets/images/img_0209.webp", "./assets/images/img_0210.webp", "./assets/images/img_0211.webp", "./assets/images/img_0212.webp", "./assets/images/img_0213.webp", "./assets/images/img_0214.webp", "./assets/images/img_0215.webp", "./assets/images/img_0217.webp"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE).then((cache) => cache.addAll(CORE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CORE_CACHE && k !== IMG_CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

// Allow app UI to trigger/track full offline caching of all pathology images
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CACHE_ALL_IMAGES') {
    event.waitUntil((async () => {
      const cache = await caches.open(IMG_CACHE);
      let done = 0;
      const total = IMG_URLS.length;
      const batchSize = 8;
      for (let i = 0; i < total; i += batchSize) {
        const batch = IMG_URLS.slice(i, i + batchSize);
        await Promise.all(batch.map(async (url) => {
          try {
            const hit = await cache.match(url);
            if (!hit) {
              const resp = await fetch(url);
              if (resp && resp.ok) await cache.put(url, resp);
            }
          } catch (e) {}
          done++;
        }));
        const clients = await self.clients.matchAll();
        for (const c of clients) {
          c.postMessage({ type: 'OFFLINE_PROGRESS', done, total });
        }
      }
    })());
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Cache-first for pathology images & heavy dataset (fast + offline)
  if (url.pathname.includes('/assets/images/') || url.pathname.endsWith('/data/dataset.js')) {
    event.respondWith((async () => {
      const cacheName = url.pathname.includes('/assets/images/') ? IMG_CACHE : CORE_CACHE;
      const cache = await caches.open(cacheName);
      const cached = await cache.match(req);
      if (cached) return cached;
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) cache.put(req, fresh.clone());
        return fresh;
      } catch (e) {
        return new Response('', { status: 504 });
      }
    })());
    return;
  }

  // Network-first with cache fallback for HTML/CSS/JS so updates reach iPad immediately
  event.respondWith((async () => {
    const cache = await caches.open(CORE_CACHE);
    try {
      const fresh = await fetch(req);
      if (fresh && fresh.ok) cache.put(req, fresh.clone());
      return fresh;
    } catch (e) {
      const cached = await cache.match(req, { ignoreSearch: true });
      if (cached) return cached;
      if (req.mode === 'navigate') {
        const fallback = await cache.match('./index.html');
        if (fallback) return fallback;
      }
      throw e;
    }
  })());
});
