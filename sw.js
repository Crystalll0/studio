const CACHE='yueru-studio-v55',root=self.registration.scope;
const assets='https://crystalll0.github.io/digital-playground/studio/';
const core=['./','./index.html','./app.webmanifest?v=55','./crystal-resume.jpg','./screen-play-pixel.jpg',...['studio.css?v=55','data.js?v=55','studio.js?v=55','assets/ink-lime-16.png','assets/dm.ttf','assets/anton.ttf','assets/ink-lime.svg','assets/ink-lime-32.png','assets/ink-lime-192.png','assets/ink-lime-512.png'].map(s=>assets+s)];
const fresh=new Set(core.slice(2).map(s=>new URL(s,root).href));
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(core.map(u=>new Request(new URL(u,root),{mode:'cors',credentials:'same-origin',cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('yueru-studio-')&&k!==CACHE)await caches.delete(k);
 await clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const q=e.request;
 if(q.method!=='GET'||q.headers.has('Range')||/\.(mp4|pdf)(\?|$)/i.test(q.url))return;
 const u=new URL(q.url),home=q.mode==='navigate'&&u.origin===new URL(root).origin&&[new URL(root).pathname,new URL('index.html',root).pathname].includes(u.pathname);
 if(!home&&!fresh.has(q.url)&&!q.url.startsWith(assets))return;
 // Never cache résumé previews, visitor records, form requests or third-party sites.
 if(q.url.startsWith(assets+'cv/'))return;
 const cache=caches.open(CACHE),key=home?root:q;
 const cached=cache.then(c=>c.match(key));
 let finish;
 const written=new Promise(resolve=>{finish=resolve});
 e.waitUntil(written);
 const retrieve=async()=>{
  const r=await fetch(q,home?{cache:'no-cache'}:{});
  if(r.ok&&!r.redirected&&['basic','cors'].includes(r.type)){
   const copy=r.clone();
   finish(cache.then(c=>c.put(key,copy)).catch(()=>{}));
  }else finish();
  return r
 };
 if(fresh.has(q.url)){
  e.respondWith(cached.then(v=>{if(v){finish();return v}return retrieve()}).catch(()=>{finish();return Response.error()}));return
 }
 if(home){
  const live=retrieve().catch(()=>{finish();return null});
  e.respondWith((async()=>{
   const prior=await cached;
   const r=prior?await Promise.race([live,new Promise(resolve=>setTimeout(()=>resolve(null),2400))]):await live;
   return r?.ok?r:prior||r||Response.error()
  })());return
 }
 const refresh=retrieve().catch(()=>{finish();return null});
 e.waitUntil(refresh);
 e.respondWith((async()=>await cached||await refresh||Response.error())())
});
