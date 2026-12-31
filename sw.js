const CACHE='yueru-studio-v1',root=self.registration.scope;
const core=['./','./index.html','/digital-playground/studio/studio.css','/digital-playground/studio/data.js','/digital-playground/studio/studio.js','./app.webmanifest','/digital-playground/studio/assets/bloom.jpg','/digital-playground/studio/assets/icon-192.png','/digital-playground/studio/assets/icon-512.png','/digital-playground/studio/assets/dm.ttf','/digital-playground/studio/assets/anton.ttf'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(core)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('yueru-studio-')&&k!==CACHE)await caches.delete(k);await clients.claim()})()));
self.addEventListener('fetch',e=>{
 const q=e.request;
 if(q.method!=='GET'||(!q.url.startsWith(root)&&!q.url.startsWith(self.location.origin+'/digital-playground/studio/'))||q.headers.has('Range')||/\.(mp4|pdf)(\?|$)/.test(q.url))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);
 const key=q.mode==='navigate'?root:q;
 try{const r=await fetch(q,{cache:'no-cache'});if(r.ok&&r.type==='basic')await c.put(key,r.clone()).catch(()=>{});return r}
 catch{return (await c.match(key))||Response.error()}})())
});
