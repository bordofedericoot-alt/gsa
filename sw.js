/* GSA · Gestión de Stock Asistida — service worker (v3.9.10)
   - Funciona sin Internet: guarda la app en caché y la sirve aunque no haya red.
   - Avisos en la barra del teléfono con la app cerrada (sincronización periódica de Chrome, app instalada):
     de lunes a sábado, en los horarios de la app (7:00, 8:30, 10:00, 11:30 y 13:00, hasta las 14), solo si hay algo para
     informar. Lee el resumen que deja la app en IndexedDB (ControlStockDB → meta → notifEstado) y no repite un horario
     que la app ya avisó estando abierta (meta → avisos). Chrome decide cada cuánto despierta al service worker.
   - 3.3.0: una notificación POR ARTÍCULO («ALERTA: Contar cantidad — artículo — motivo», etiqueta propia por artículo), sin repetir
     mientras el problema siga igual (firma en meta → alertSig y en la caché gsa-avisos). Lo que se avisa con la app cerrada se anota en
     meta → notifSW para que la app lo sume a su historial de notificaciones. */
const VER = 'gsa-3.9.10', CACHE = VER;
/* 3.4.0: el lector de documentos (carpeta ocr/, ~12 MB) va en su propia caché: se descarga la primera vez que se usa y no se vuelve a bajar con cada actualización de la app */
const OCR_CACHE = 'gsa-ocr-5.1.1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/badge-96.png', './icons/apple-touch-icon.png'];

/* cache: 'reload' = siempre del servidor (si no, el navegador puede entregar la versión anterior que tenía guardada) */
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('gsa-') && k !== CACHE && k !== 'gsa-avisos' && k !== OCR_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const rq = e.request; if (rq.method !== 'GET') return;
  const url = new URL(rq.url); if (url.origin !== location.origin) return;
  if (url.pathname.endsWith('/config.json')) { /* configuración de sistemas: siempre la más nueva (sin red, la guardada) */
    e.respondWith(fetch(rq).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(rq, cp)); } return r; }).catch(() => caches.match(rq)));
    return;
  }
  if (url.pathname.includes('/ocr/')) { e.respondWith(caches.open(OCR_CACHE).then(c => c.match(rq, { ignoreSearch: true }).then(r => r || fetch(rq).then(res => { if (res.ok) c.put(rq, res.clone()); return res; })))); return; }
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
  if (ks.length > 600) await Promise.all(ks.filter(r => /\/aviso\/it%7C/i.test(r.url)).slice(0, ks.length - 600).map(r => c.delete(r))); /* 3.3.0: tope de marcas por artículo */
}
const limpio = s => String(s || '').replace(/<[^>]*>/g, '');
/* agrega notificaciones a meta → notifSW (la app las pasa a su historial al abrirse) */
function anotar(list) {
  return new Promise(res => {
    if (!list.length) return res();
    let rq; try { rq = indexedDB.open('ControlStockDB'); } catch (_) { return res(); }
    rq.onupgradeneeded = () => { try { rq.transaction.abort(); } catch (_) { } res(); }; rq.onerror = () => res();
    rq.onsuccess = () => { const db = rq.result; try { const t = db.transaction('meta', 'readwrite'), st = t.objectStore('meta'), g = st.get('notifSW');
      g.onsuccess = () => { const cur = g.result && Array.isArray(g.result.value) ? g.result.value : []; st.put({ key: 'notifSW', value: cur.concat(list).slice(-300) }); };
      t.oncomplete = () => { db.close(); res(); }; t.onerror = t.onabort = () => { db.close(); res(); }; } catch (_) { db.close(); res(); } };
  });
}
/* 3.7.2: tope de notificaciones en el teléfono, compartido con la app (meta 'notifGate'): como mucho 3 seguidas y después 1 hora
   sin notificaciones. «Seguidas» = con menos de 1 hora entre una y otra. La campana de la app recibe todo igual. */
const TOPE = 3, PAUSA = 3600e3;
function paso(st0, k, now) {
  const x = st0 && typeof st0 === 'object' ? st0 : {}, st = { n: Number.isInteger(x.n) && x.n >= 0 ? x.n : 0, last: +x.last || 0, hasta: +x.hasta || 0, ret: +x.ret || 0 };
  if (st.last > now + 6e4 || st.hasta > now + PAUSA) { st.n = 0; st.last = 0; st.hasta = 0; }
  if (st.hasta && now >= st.hasta) { st.hasta = 0; st.n = 0; st.ret = 0; }
  if (now - st.last >= PAUSA) st.n = 0;
  const c = st.hasta > now ? 0 : Math.max(0, Math.min(k, TOPE - st.n));
  if (c) { st.n += c; st.last = now; }
  if (st.n >= TOPE) { st.hasta = now + PAUSA; st.n = 0; st.ret = 0; }
  st.ret += Math.max(0, k - c);
  return [c, st];
}
function tomar(k, now) {
  return new Promise(res => {
    let c = Math.min(k, TOPE), rq; try { rq = indexedDB.open('ControlStockDB'); } catch (_) { return res(c); }
    rq.onupgradeneeded = () => { try { rq.transaction.abort(); } catch (_) { } res(c); }; rq.onerror = () => res(c);
    rq.onsuccess = () => { const db = rq.result; try { const t = db.transaction('meta', 'readwrite'), st = t.objectStore('meta'), g = st.get('notifGate');
      g.onsuccess = () => { const r = paso(g.result ? g.result.value : null, k, now); c = r[0]; st.put({ key: 'notifGate', value: r[1] }); };
      t.oncomplete = () => { db.close(); res(c); }; t.onerror = t.onabort = () => { db.close(); res(c); }; } catch (_) { db.close(); res(c); } };
  });
}
const hm = t => { const d = new Date(t); return pad(d.getHours()) + ':' + pad(d.getMinutes()); };
/* alertas por artículo que todavía no se avisaron con esa firma (ni por la app ni por el service worker) */
async function alertasItems(s, sig) {
  const l = Array.isArray(s.items) ? s.items : [], out = []; /* 3.7.2: todas (la campana las recibe completas; el tope es del teléfono) */
  for (const x of l) { if (sig && sig[x.id] && sig[x.id].sig === x.sig) continue; if (await yaAvisado('it|' + x.id + '|' + x.sig)) continue; out.push(x); }
  return out;
}
/* Revisión periódica: arma el aviso del horario con el resumen que dejó la app (solo si hay algo para informar) */
async function revisar(forzar) {
  const m = await leerMeta(['notifEstado', 'avisos', 'alertSig']), s = m.notifEstado; if (!s || !s.on) return;
  const k = forzar ? hoy() + '|prueba-' + Date.now() : slot(); if (!k) return;
  if (!forzar && ((m.avisos && m.avisos.log && m.avisos.log[k]) || await yaAvisado(k))) return; /* la app ya avisó este horario */
  /* 3.3.0: si la app está a la vista, avisa ella (no se duplica) */
  if (!forzar) { try { const cs = await self.clients.matchAll({ type: 'window' }); if (cs.some(c => c.visibilityState === 'visible')) return; } catch (_) { } }
  /* 3.3.0: una notificación por artículo · 3.7.2: todas a la campana, al teléfono con el tope */
  const lista = [], at = new Date(), iso = at.getFullYear() + '-' + pad(at.getMonth() + 1) + '-' + pad(at.getDate()) + 'T' + pad(at.getHours()) + ':' + pad(at.getMinutes()) + ':' + pad(at.getSeconds());
  const destino = u => { try { const q = new URL(u, self.registration.scope).searchParams; return { v: q.get('v') || 'home', id: q.get('id') || undefined, tab: q.get('t') || undefined }; } catch (_) { return null; } };
  let nIt = 0;
  if (!forzar) { const al = await alertasItems(s, m.alertSig), reg = [];
    for (const x of al) { const u = x.url || './', g = destino(u);
      await marcar('it|' + x.id + '|' + x.sig); reg.push({ at: iso, itemId: x.id, sig: x.sig, tipo: x.tipo, motivo: x.motivo, tit: limpio(x.tit), txt: limpio(x.txt), prio: x.prio, go: g, k: x.id + '|' + x.sig }); nIt++;
      lista.push({ tit: limpio(x.tit), txt: limpio(x.txt), tag: 'gsa-it-' + x.id, url: u, go: g, corto: limpio(x.nom || x.tit) }); }
    await anotar(reg); }
  const l = s.dia === hoy() && Array.isArray(s.avisos) ? s.avisos : [];
  if (l.length) {
    const a = l[0], resto = l.length - 1, u = a.url || './';
    if (!forzar) await anotar(l.filter(x => x.id).map(x => ({ at: iso, tipo: 'general', tit: limpio(x.tit), txt: limpio(x.txt), prio: x.prio, go: x.go || destino(x.url || './'), k: 'gen|' + x.id + '|' + hoy() })));
    lista.push({ tit: 'GSA · ' + limpio(a.tit), txt: limpio(a.txt) + (resto ? ` · y ${resto} ${resto === 1 ? 'aviso más' : 'avisos más'}` : ''), tag: 'gsa-avisos', url: u, go: destino(u), corto: limpio(a.tit) });
  } else if (!nIt && s.dia !== hoy() && !(await yaAvisado(hoy() + '|dia'))) {
    /* la app no se abrió hoy: un solo recordatorio en el día */
    const u = './?v=' + (s.modo === 'admin' ? 'avisos' : 'metas') + '&m=' + (s.modo === 'admin' ? 'a' : 'u');
    lista.push({ tit: 'GSA · Avisos de hoy', txt: s.modo === 'admin' ? 'Abrí GSA para ver las metas, los pedidos y lo que requiere atención.' : 'Abrí GSA para ver qué ítems hay que contar hoy.', tag: 'gsa-avisos', url: u, go: destino(u), corto: 'Avisos de hoy' });
    await marcar(hoy() + '|dia');
  }
  await marcar(k);
  if (!lista.length) return; /* nada para informar: no se molesta */
  /* el tope: la prueba pedida a mano sale siempre (una) y no cuenta */
  const now = Date.now(), c = forzar ? 1 : await tomar(lista.length, now);
  if (!c) return; /* en pausa: quedó todo en la campana */
  let out = lista.slice(0, c);
  if (lista.length > c) { const r = lista.slice(c - 1), nom = r.map(x => x.corto).filter(Boolean), n = r.length;
    out = lista.slice(0, c - 1).concat([{ tit: `GSA · ${n} ${n === 1 ? 'aviso más' : 'avisos más'} en la campana`, txt: `${nom.slice(0, 2).join(' · ')}${nom.length > 2 ? ` y ${nom.length - 2} más` : ''}. Para no llenar el teléfono, hasta las ${hm(now + PAUSA)} quedan solo en la campana, completos.`, tag: 'gsa-resumen', url: './?v=avisos&t=hist', go: { v: 'avisos', tab: 'hist' } }]); }
  for (const x of out) { try { await self.registration.showNotification(x.tit, { body: x.txt, tag: x.tag, renotify: true, icon: 'icons/icon-192.png', badge: 'icons/badge-96.png', data: { url: x.url, abrir: x.go && x.go.v, go: x.go } }); } catch (e) { console.warn(e); } }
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
