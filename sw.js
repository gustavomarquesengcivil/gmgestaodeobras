/* Guarda os arquivos do app para abrir mais rápido e funcionar como aplicativo instalado. Dados sempre vêm do Firebase. */
const C="gdo-v2",A=["./","index.html","manifest.webmanifest","firebase-config.js","icone-app-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
  /* sempre confere com o servidor se há arquivo novo; usa a cópia guardada só sem internet */
  const net=r.mode==="navigate"?fetch(r):fetch(r.url,{cache:"no-cache"});
  e.respondWith(net.then(x=>{if(x.ok){const c=x.clone();caches.open(C).then(k=>k.put(r,c))}return x}).catch(()=>caches.match(r).then(x=>x||caches.match("index.html"))))});
