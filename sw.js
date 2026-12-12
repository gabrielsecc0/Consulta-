// Consulta clínica — service worker
// Al publicar una versión nueva, cambiá el número de CACHE para forzar la actualización.
const CACHE = 'consulta-v9';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './fonts/ahn-400.woff2', './fonts/ahn-600.woff2', './fonts/ahn-800.woff2', './img/menu/vit.webp', './img/menu/lab.webp', './img/menu/calc.webp', './img/menu/flu.webp', './img/menu/med.webp', './img/menu/enf.webp', './img/menu/dia.webp', './img/vit/fc.webp', './img/vit/fcf.webp', './img/vit/fr.webp', './img/vit/pa.webp', './img/vit/temp.webp', './img/vit/sat.webp', './img/vit/diu.webp', './img/vit/gcs.webp', './img/vit/peso.webp', './img/lab/cardiaco.webp', './img/lab/coagulograma.webp', './img/lab/gases.webp', './img/lab/glucemia.webp', './img/lab/hemograma.webp', './img/lab/hepatograma.webp', './img/lab/inflamatorios.webp', './img/lab/lcr.webp', './img/lab/lipidos.webp', './img/lab/orina.webp', './img/lab/proteinas.webp', './img/lab/renal.webp', './img/lab/tiroides.webp', './img/calc/antropometria.webp', './img/calc/bishop.webp', './img/calc/edad_gestacional.webp', './img/calc/electrolitos.webp', './img/calc/funcion_renal.webp', './img/calc/glasgow.webp', './img/calc/goteo_hidratacion.webp', './img/calc/pediatria.webp', './img/calc/pulmones.webp', './img/flu/paro_cardiaco.webp', './img/flu/ritmos_cardiacos.webp', './img/flu/soporte_vital_basico.webp', './img/med/ampolla.webp', './img/med/comprimido_capsula.webp', './img/med/frasco.webp', './img/med/infusion.webp', './img/med/jeringa.webp', './img/extra/alvarado.webp', './img/extra/anafilaxia.webp', './img/extra/enfermedades_fichas.webp', './img/extra/hemorragia_posparto.webp', './img/extra/hipoglucemia.webp', './img/extra/interprete_laboratorio.webp', './img/extra/news2.webp', './img/extra/preeclampsia.webp', './img/extra/qsofa.webp', './img/extra/status_convulsivo.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Responde desde la caché al instante y, si hay internet, la actualiza en segundo plano.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
