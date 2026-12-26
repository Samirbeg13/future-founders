// Offline support: keeps the game playable without internet once installed.
const CACHE='founders-v42';
const FILES=['./','index.html','config.js','account.js','tier2.js','cases.js','logic.js','play.js','tier3.js','tier4.js','junior.js','deep.js','manifest.webmanifest','fonts/manrope.woff2','fonts/manrope-ext.woff2','icons/apple-touch-icon-v2.png','icons/icon-192-v2.png','icons/icon-512-v2.png','icons/icon-maskable-512-v2.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// The page itself and the manifest: newest from the network when online (so updates show straight away), cached copy when offline.
// Everything else: serve from cache straight away and refresh the cache in the background.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const u=new URL(e.request.url),fresh=e.request.mode==='navigate'||/(\/|\.html|\.webmanifest|manifest\.json)$/.test(u.pathname);
  if(fresh){e.respondWith(caches.open(CACHE).then(c=>fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request,{ignoreSearch:true}).then(h=>h||c.match('index.html')))));return}
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);
    return hit||net;
  }));
});
