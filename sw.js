const CACHE='yueru-studio-v29',root=self.registration.scope;
const core=['./','./index.html','https://crystalll0.github.io/digital-playground/studio/studio.css?v=29','https://crystalll0.github.io/digital-playground/studio/data.js?v=28','https://crystalll0.github.io/digital-playground/studio/studio.js?v=28','./app.webmanifest?v=28','https://crystalll0.github.io/digital-playground/studio/assets/bloom.jpg','https://crystalll0.github.io/digital-playground/studio/assets/icon-192.png','https://crystalll0.github.io/digital-playground/studio/assets/icon-512.png','https://crystalll0.github.io/digital-playground/studio/assets/dm.ttf','https://crystalll0.github.io/digital-playground/studio/assets/anton.ttf'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(core.map(u=>new Request(new URL(u,root),{mode:'cors',credentials:'same-origin',cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('yueru-studio-')&&k!==CACHE)await caches.delete(k);await clients.claim()})()));
self.addEventListener('fetch',e=>{
 const q=e.request;
 if(q.method!=='GET'||(!q.url.startsWith(root)&&!q.url.startsWith('https://crystalll0.github.io/digital-playground/studio/'))||q.headers.has('Range')||/\.(mp4|pdf)(\?|$)/.test(q.url))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);
 const key=q.mode==='navigate' && new URL(q.url).pathname===new URL(root).pathname?root:q;
 try{const r=await fetch(q,{cache:'no-cache'});if(r.ok&&!r.redirected&&['basic','cors'].includes(r.type))await c.put(key,r.clone()).catch(()=>{});return r}
 catch{return (await c.match(key))||Response.error()}})())
});

