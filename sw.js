/* GSA · Gestión de Stock Asistida — service worker (v2.5.1)
   - Funciona sin Internet: guarda la app en caché y la sirve aunque no haya red.
   - Avisos en la barra del teléfono (sincronización periódica de Chrome con la app instalada):
     lee el resumen que deja la app en IndexedDB (ControlStockDB → meta → notifEstado) y avisa como mucho una vez por día y tema. */
const VER = 'gsa-2.5.1', CACHE = VER;
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/badge-96.png', './icons/apple-touch-icon.png'];

/* cache: 'reload' = siempre del servidor (si no, el navegador puede entregar la versión anterior que tenía guardada) */
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('gsa-') && k !== CACHE && k !== 'gsa-avisos').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const rq = e.request; if (rq.method !== 'GET') return;
  const url = new URL(rq.url); if (url.origin !== location.origin) return;
  if (url.pathname.endsWith('/config.json')) { /* configuración de sistemas: siempre la más nueva (sin red, la guardada) */
    e.respondWith(fetch(rq).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(rq, cp)); } return r; }).catch(() => caches.match(rq)));
    return;
  }
  if (rq.mode === 'navigate') { /* primero la red (para recibir actualizaciones), si no hay, la copia guardada */
    e.respondWith(fetch(rq.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', cp)); } return r; })
      .catch(() => caches.match('./index.html').then(r => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(rq, { ignoreSearch: true }).then(r => r || fetch(rq).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(rq, cp)); } return res; })));
});

function hoy() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function leerEstado() {
  return new Promise(res => {
    let rq; try { rq = indexedDB.open('ControlStockDB'); } catch (_) { return res(null); }
    rq.onupgradeneeded = () => { try { rq.transaction.abort(); } catch (_) { } res(null); }; /* la base todavía no existe: no se crea */
    rq.onerror = () => res(null);
    rq.onsuccess = () => {
      const db = rq.result;
      try { const g = db.transaction('meta', 'readonly').objectStore('meta').get('notifEstado'); g.onsuccess = () => { res(g.result ? g.result.value : null); db.close(); }; g.onerror = () => { res(null); db.close(); }; }
      catch (_) { res(null); db.close(); }
    };
  });
}
async function yaAvisado(tag) { const c = await caches.open('gsa-avisos'), r = await c.match('/aviso/' + tag); return r ? (await r.text()) === hoy() : false; }
async function marcar(tag) { const c = await caches.open('gsa-avisos'); await c.put('/aviso/' + tag, new Response(hoy())); }
async function avisar(tag, title, body, url) {
  if (await yaAvisado(tag)) return;
  await self.registration.showNotification(title, { body, tag, icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', data: { url } });
  await marcar(tag);
}
/* Revisión periódica: metas del día y saldos para consultar */
async function revisar(forzar) {
  const s = await leerEstado(); if (!s || !s.on) return;
  const h = forzar ? 12 : new Date().getHours(); if (h < 8 || h > 20) return; /* solo en horario de trabajo */
  if (s.dia !== hoy()) await avisar('gsa-metas', 'Metas de hoy', 'Abrí GSA para ver qué ítems hay que contar hoy.', './?v=metas');
  else if (s.pend > 0 && h >= 11) await avisar('gsa-metas', `Quedan ${s.pend} ${s.pend === 1 ? 'meta' : 'metas'} de hoy`, 'Abrí GSA y hacé la ronda de metas con la cámara.', './?v=metas');
  if (s.saldos > 0) await avisar('gsa-saldos', 'Consultar al administrador', `Hay ${s.saldos} ${s.saldos === 1 ? 'pedido con saldo pendiente' : 'pedidos con saldo pendiente'} de recepción.`, './?v=pedidos&t=recep');
  if (s.porPedir > 0 && h >= 9) await avisar('gsa-pedidos', `${s.porPedir} ${s.porPedir === 1 ? 'ítem para pedir' : 'ítems para pedir'}`, 'Están en la lista «Realizar pedidos».', './?v=pedidos');
}
self.addEventListener('periodicsync', e => { if (e.tag === 'gsa-avisos') e.waitUntil(revisar()); });
self.addEventListener('message', e => { const d = e.data || {}; if (d === 'revisar' || d.revisar) e.waitUntil(revisar(!!d.forzar)); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  const v = /v=pedidos/.test(url) ? 'pedidos' : /v=metas/.test(url) ? 'metas' : null;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) { if (v) c.postMessage({ abrir: v, tab: /t=recep/.test(url) ? 'recep' : undefined }); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
