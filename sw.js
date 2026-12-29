/* Recorrido CSH: guarda la app en el celular para abrirla sin senal */
const C='recorrido-csh-c03463de43',F=['./','guia.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('recorrido-csh-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;const k=r.mode==='navigate'?'./':r;
  e.respondWith((async()=>{const c=await caches.open(C),g=await c.match(k),red=fetch(r).then(x=>{if(x.ok)c.put(k,x.clone());return x});
    if(!g)return red;red.catch(()=>{});return Promise.race([red.then(x=>x.ok?x:g).catch(()=>g),new Promise(o=>setTimeout(()=>o(g),4000))])})())});
