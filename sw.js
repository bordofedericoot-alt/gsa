/* GSA · Gestión de Stock Asistida — service worker (v3.0.2)
   - Funciona sin Internet: guarda la app en caché y la sirve aunque no haya red.
   - Avisos en la barra del teléfono con la app cerrada (sincronización periódica de Chrome, app instalada):
     de lunes a sábado, en los horarios de la app (7:00, 8:30, 10:00, 11:30 y 13:00, hasta las 14), solo si hay algo para
     informar. Lee el resumen que deja la app en IndexedDB (ControlStockDB → meta → notifEstado) y no repite un horario
     que la app ya avisó estando abierta (meta → avisos). Chrome decide cada cuánto despierta al service worker. */
const VER = 'gsa-3.0.2', CACHE = VER;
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

const pad = n => String(n).padStart(2, '0');
function hoy(d = new Date()) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
/* Horarios de aviso, iguales a los de la app (Avisos.SLOTS): cada uno dura 1 h 30; domingo y después de las 14 no se avisa */
const SLOTS = [[7, 0], [8, 30], [10, 0], [11, 30], [13, 0]];
function slot(now = new Date()) {
  if (now.getDay() === 0) return null;
  const m = now.getHours() * 60 + now.getMinutes(); if (m > 14 * 60) return null;
  let k = null; SLOTS.forEach(([h, mi]) => { const s = h * 60 + mi; if (m >= s && m < s + 90) k = `${hoy(now)}|${pad(h)}:${pad(mi)}`; });
  return k;
}
function leerMeta(keys) {
  return new Promise(res => {
    let rq; try { rq = indexedDB.open('ControlStockDB'); } catch (_) { return res({}); }
    rq.onupgradeneeded = () => { try { rq.transaction.abort(); } catch (_) { } res({}); }; /* la base todavía no existe: no se crea */
    rq.onerror = () => res({});
    rq.onsuccess = () => {
      const db = rq.result, out = {};
      try {
        const t = db.transaction('meta', 'readonly'), st = t.objectStore('meta');
        keys.forEach(k => { const g = st.get(k); g.onsuccess = () => { out[k] = g.result ? g.result.value : null; }; });
        t.oncomplete = () => { res(out); db.close(); }; t.onerror = t.onabort = () => { res(out); db.close(); };
      } catch (_) { res(out); db.close(); }
    };
  });
}
async function yaAvisado(k) { const c = await caches.open('gsa-avisos'), r = await c.match('/aviso/' + encodeURIComponent(k)); return !!r; }
async function marcar(k) {
  const c = await caches.open('gsa-avisos'); await c.put('/aviso/' + encodeURIComponent(k), new Response(new Date().toISOString()));
  const ks = await c.keys(); const lim = hoy(new Date(Date.now() - 7 * 864e5)); /* se borran las marcas de más de una semana */
  await Promise.all(ks.filter(r => { const m = decodeURIComponent(new URL(r.url).pathname).match(/\/aviso\/(\d{4}-\d{2}-\d{2})/); return m && m[1] < lim; }).map(r => c.delete(r)));
}
const limpio = s => String(s || '').replace(/<[^>]*>/g, '');
/* Revisión periódica: arma el aviso del horario con el resumen que dejó la app (solo si hay algo para informar) */
async function revisar(forzar) {
  const m = await leerMeta(['notifEstado', 'avisos']), s = m.notifEstado; if (!s || !s.on) return;
  const k = forzar ? hoy() + '|prueba-' + Date.now() : slot(); if (!k) return;
  if (!forzar && ((m.avisos && m.avisos.log && m.avisos.log[k]) || await yaAvisado(k))) return; /* la app ya avisó este horario */
  let title = '', body = '', url = './', go = null;
  const l = s.dia === hoy() && Array.isArray(s.avisos) ? s.avisos : [];
  if (l.length) {
    const a = l[0], resto = l.length - 1;
    title = 'GSA · ' + limpio(a.tit); body = limpio(a.txt) + (resto ? ` · y ${resto} ${resto === 1 ? 'aviso más' : 'avisos más'}` : ''); url = a.url || './';
  } else if (s.dia !== hoy() && !(await yaAvisado(hoy() + '|dia'))) {
    /* la app no se abrió hoy: un solo recordatorio en el día */
    title = 'GSA · Avisos de hoy'; body = s.modo === 'admin' ? 'Abrí GSA para ver las metas, los pedidos y lo que requiere atención.' : 'Abrí GSA para ver qué ítems hay que contar hoy.';
    url = './?v=' + (s.modo === 'admin' ? 'avisos' : 'metas') + '&m=' + (s.modo === 'admin' ? 'a' : 'u'); await marcar(hoy() + '|dia');
  } else { await marcar(k); return; } /* nada para informar: no se molesta */
  try { const q = new URL(url, self.registration.scope).searchParams; go = { v: q.get('v') || 'home', id: q.get('id') || undefined, tab: q.get('t') || undefined }; } catch (_) { }
  await self.registration.showNotification(title, { body, tag: 'gsa-avisos', renotify: true, icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', data: { url, abrir: go && go.v, go } });
  await marcar(k);
}
self.addEventListener('periodicsync', e => { if (e.tag === 'gsa-avisos') e.waitUntil(revisar()); });
self.addEventListener('message', e => { const d = e.data || {}; if (d === 'revisar' || d.revisar) e.waitUntil(revisar(!!d.forzar)); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const data = e.notification.data || {}, url = data.url || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) { c.postMessage({ go: data.go, url, abrir: data.abrir }); return c.focus(); } } /* la app abierta va a la pantalla del aviso */
    return self.clients.openWindow(url);
  }));
});
