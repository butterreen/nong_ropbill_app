const CACHE='krobbin-v3';
const FILES=["kanit-latin-400-normal.woff2", "kanit-latin-500-normal.woff2", "kanit-latin-600-normal.woff2", "kanit-latin-700-normal.woff2", "kanit-thai-400-normal.woff2", "kanit-thai-500-normal.woff2", "kanit-thai-600-normal.woff2", "kanit-thai-700-normal.woff2", "./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('krobbin-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim())));
/* network first, so a new upload shows up; cache is for offline */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
