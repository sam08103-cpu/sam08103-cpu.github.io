const CACHE = 'richkingdom-hub-gh-v1';
// 상대 경로는 anydeed.page 하위 경로에서도 맞도록 sw.js 위치 기준으로 해석됩니다.
const ASSETS = ['./', './index.html', './apps.json', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== location.origin) return; // 외부 앱 링크는 건드리지 않음

  // GitHub Pages 루트에서는 이 서비스워커가 하위 앱 폴더까지 제어하므로,
  // 허브 자체 파일에만 관여하고 나머지는 브라우저에 그대로 맡긴다.
  const HUB_FILES = ['/', '/index.html', '/apps.json', '/manifest.webmanifest',
                     '/icon-192.png', '/icon-512.png'];
  if (HUB_FILES.indexOf(url.pathname) === -1) return;

  const isList = req.mode === 'navigate' || url.pathname.endsWith('/apps.json');

  if (isList) {
    // 목록은 항상 최신 우선, 오프라인일 때만 캐시
    e.respondWith(
      fetch(req).then((r) => {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return r;
      }).catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  // 정적 파일은 캐시 우선 + 백그라운드 갱신
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((r) => {
        const copy = r.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        return r;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
