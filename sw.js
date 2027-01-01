// 인터넷이 되면 새 버전을 받고, 안 되면 저장해 둔 파일로 연다. 파일을 바꾸면 V를 올릴 것.
const V = 'njob-15';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', ...['Regular', 'SemiBold', 'Bold', 'ExtraBold'].map(n => `fonts/Pretendard-${n}.subset.woff2`)];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); });
// 같은 주소를 쓰는 다른 프로젝트의 캐시는 건드리지 않음
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('njob-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(x => { if (x.ok) { const y = x.clone(); e.waitUntil(caches.open(V).then(c => c.put('./', y))); } return x; }).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(r).then(x => x || fetch(r)));
});
