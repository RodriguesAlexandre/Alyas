// Alyas: abre mesmo com sinal fraco. Página: rede primeiro. Arquivos estáticos: cache primeiro.
const CACHE = 'alyas-vmxmmsotc';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'favicon.svg', 'icon-192.png', 'manifest.webmanifest']).then(() => c.addAll(["assets/chunk-zsnkwgxf.js","assets/chunk-m2s7c8c1.js","assets/chunk-r1s7et53.js","assets/chunk-6gext2nh.js","assets/chunk-3bm4msgh.js","assets/chunk-89w79fh7.js","assets/chunk-9bb33pa5.js","assets/chunk-jtrmph2e.js","assets/chunk-hx2pz59m.js","assets/chunk-apqqy9zh.js","assets/chunk-5rhpj9v0.js","assets/chunk-vkek2s5t.js","assets/chunk-0m63z0y1.js","assets/main-5z6m4ran.css","assets/chunk-qj4d43fd.js","assets/chunk-hke8p9fx.js","assets/chunk-e3vnsxp0.js","assets/chunk-1p78980s.js","assets/chunk-xmsg8jfh.js","assets/chunk-07y3vjts.js","assets/chunk-02pfkdxp.js","assets/chunk-j41t8sbm.js","assets/chunk-972jp7sf.js","assets/main-c6fjn4hb.js","assets/chunk-vrgjmkc5.js","assets/chunk-fft9gjbj.js","assets/chunk-wsxk5q7z.js","assets/chunk-3jtvz6j1.js","assets/chunk-mn9mhwew.js","assets/chunk-r1k6qy23.js","assets/chunk-f7khr75k.js","assets/chunk-t72qawwg.js","assets/chunk-mx975k4v.js","assets/chunk-wg4zrt9w.js","assets/chunk-p1j2hcg5.js","assets/chunk-dt7f81dy.js","assets/chunk-9a33q88e.js"])).catch(() => {}))); });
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
