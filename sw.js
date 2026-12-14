// Cheekmate offline cache: the app page, its icons, font, video and pictures.
const CACHE = 'pipsqueak-v24';
const SHELL = ['./', './media/pip-sprites/pip-idle-1.webp', './media/pip-sprites/pip-idle-2.webp', './media/pip-sprites/pip-wave.webp', './media/pip-sprites/pip-jump.webp', './media/pip-sprites/pip-celebrate.webp', './media/pip-sprites/pip-sitting.webp', './media/pip-sprites/pip-sleeping.webp', './media/pip-sprites/pip-surprised.webp', './media/pip-sprites/pip-thinking.webp', './media/pip-sprites/pip-thumbs-up.webp', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png',
  './media/icons.svg', './media/fraunces.woff2', './media/figtree.woff2', './media/face.webp', './media/paw.webp', './media/welcome.mp4', './media/welcome.jpg', './media/welcome-dark.mp4', './media/welcome-dark.jpg', './media/suitcase.webp', './media/suitcase-full.webp', './media/pip-empty.webp', './media/pip-wave.webp', './media/cage-back.webp', './media/cage-wheel.webp', './media/pip-base.webp', './media/pip-arm.webp', './media/pip-eyeL.webp', './media/pip-eyeR.webp', './media/pip-s-wave.webp', './media/pip-s-walk.webp', './media/pip-s-sleep.webp', './media/pip-s-zz.webp', './media/pip-tuft.webp', './media/pip-earL.webp', './media/pip-earR.webp', './media/pip-cheekL.webp', './media/pip-cheekR.webp', './media/pip-paw.webp', './media/pip-nose.webp', './media/pip-mouth.webp', './media/pip-browL.webp', './media/pip-browR.webp'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Always asks the server for the latest copy (skipping the browser's own cache), with a 3 second limit; the cached copy is used when offline or slow. Only good responses are cached.
function fresh(e, req) {
  const net = fetch(new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' })).then(r => r.redirected ? r.blob().then(b => new Response(b, { status: r.status, statusText: r.statusText, headers: r.headers })) : r).then(res => {
    if (res && res.ok && res.type === 'basic') {
      const copy = res.clone();
      e.waitUntil(caches.open(CACHE).then(c => c.put(req, copy)));
    }
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  const slow = new Promise(r => setTimeout(r, 3000)).then(() => caches.match(req));
  return Promise.race([net.catch(() => caches.match(req)), slow.then(r => r || net)]).then(r => r || caches.match(req));
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Safari asks for video in byte ranges; let those go straight to the network so playback works
  if (req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fresh(e, req).then(r => r || caches.match('./index.html')).catch(() => caches.match('./index.html')));
  } else {
    e.respondWith(fresh(e, req).then(r => r || Response.error()).catch(() => Response.error()));
  }
});
