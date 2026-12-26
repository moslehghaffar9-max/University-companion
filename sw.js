const C='uc-v1';
const CORE=['./','./index.html','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js','https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js','https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap','https://unpkg.com/peerjs@1.5.5/dist/peerjs.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith('http')||r.url.includes('youtube'))return;
 const save=res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res};
 // the app itself: newest version when online, saved copy when offline
 if(r.mode==='navigate')return e.respondWith(fetch(r).then(save).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))));
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(save)));});
