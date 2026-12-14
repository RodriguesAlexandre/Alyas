// Alyas: abre mesmo com sinal fraco. Página: rede primeiro. Arquivos estáticos: cache primeiro.
const CACHE = 'alyas-vmxmms42n';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'favicon.svg', 'icon-192.png', 'manifest.webmanifest']).then(() => c.addAll(["assets/chunk-hrgxh9at.js","assets/chunk-1wvwxq71.js","assets/chunk-r1s7et53.js","assets/chunk-634jg7ws.js","assets/chunk-dv8cng7g.js","assets/chunk-qcyyewzc.js","assets/chunk-v25rgv3h.js","assets/chunk-a75nmr1q.js","assets/chunk-pavq2tdy.js","assets/chunk-6hqz7kff.js","assets/main-5z6m4ran.css","assets/chunk-qxyy36y1.js","assets/chunk-7gq2vegf.js","assets/chunk-tjq7d5wg.js","assets/chunk-dr4py2f4.js","assets/chunk-vfy1vsmc.js","assets/main-wce6zfk0.js","assets/chunk-2qtb4s2j.js","assets/chunk-z95mttfp.js","assets/chunk-pdwp82be.js","assets/chunk-gjt4kgdd.js","assets/chunk-5be25nkc.js","assets/chunk-531y70b2.js","assets/chunk-h2n1bwjq.js","assets/chunk-ae5ak5wj.js","assets/chunk-646859mm.js","assets/chunk-n2ymwxx2.js","assets/chunk-vw8jfj0p.js","assets/chunk-2sc01yz8.js","assets/chunk-yf761xy9.js","assets/chunk-qmhzngth.js","assets/chunk-snrg6rjy.js","assets/chunk-cnqxkjx4.js","assets/chunk-tdrpv592.js","assets/chunk-0w5yx0e0.js","assets/chunk-qafgrj3q.js","assets/chunk-r3a9cbde.js"])).catch(() => {}))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'aleyas-cfg').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // planilha e ofertas sempre online
  const isPage = e.request.mode === 'navigate' || u.pathname.endsWith('/') || u.pathname.endsWith('.html');
  if (isPage) {
    e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })));
});

// Notificações: o push chega vazio; aqui buscamos na planilha o que mudou e mostramos o aviso.
self.addEventListener('push', e => {
  e.waitUntil((async () => {
    try { (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).forEach(c => c.postMessage({ tipo: 'sync' })); } catch (err) { /* */ }
    let titulo = 'AleYas', corpo = 'Tem novidade no app', aba = '';
    try {
      const cfg = await (await (await caches.open('aleyas-cfg')).match('cfg')).json();
      const sub = await self.registration.pushManager.getSubscription();
      const r = await fetch(cfg.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'pushUlt', key: cfg.key, endpoint: sub ? sub.endpoint : '' }) });
      const j = await r.json(); const msgs = (j && j.msgs) || [];
      if (msgs.length) { const por = [...new Set(msgs.map(m => m.por).filter(Boolean))]; titulo = por.length ? 'AleYas · ' + por.join(' e ') : 'AleYas'; corpo = msgs.map(m => m.texto).slice(-4).join('\n'); aba = msgs[msgs.length - 1].aba || ''; }
    } catch (err) { /* mostra o aviso genérico */ }
    await self.registration.showNotification(titulo, { body: corpo, icon: 'icon-192.png', badge: 'icon-192.png', tag: 'aleyas', renotify: true, data: { aba } });
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { const c = cs.find(x => x.url.includes(self.registration.scope)); if (c) return c.focus(); return self.clients.openWindow('./'); }));
});
