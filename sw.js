// Offline support: keeps the game playable without internet once installed.
const CACHE='founders-v85';
const FILES=['./','index.html','config.js','account.js','tier2.js','cases.js','logic.js','play.js','tier3.js','tier4.js','junior.js','deep.js','gloss.js','vis.js','manifest.webmanifest','logos/buddy-float.svg','logos/buddy-still.svg','fonts/manrope.woff2','fonts/manrope-ext.woff2','icons/apple-touch-icon-v2.png','icons/icon-192-v2.png','icons/icon-512-v2.png','icons/icon-maskable-512-v2.png'];
// Install: fetch every file fresh (skip the browser's HTTP cache) so a new version never mixes in old files.
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
// Activate: drop old caches, take over open pages, and move them onto the new version.
// Pages in the background are reloaded at once. Pages in use get a message; the app reloads itself
// when no lesson or game is open. (Pages from versions before 47 can't hear the message, so they
// are reloaded straight away too, once, so that every tester ends up on the self-updating version.)
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()).then(()=>self.clients.matchAll({type:'window'})).then(cs=>Promise.all(cs.map(c=>{
  if(c.visibilityState==='hidden'&&c.navigate)return c.navigate(c.url).catch(()=>{});
  // Visible page: ask it to update. A current page answers and reloads when it is free;
  // an old page can't answer, so after 2 seconds it is reloaded directly.
  return new Promise(res=>{const ch=new MessageChannel();let done=0;ch.port1.onmessage=()=>{done=1;res()};
    c.postMessage({type:'ff-update',v:CACHE},[ch.port2]);
    setTimeout(()=>{if(!done&&c.navigate)c.navigate(c.url).catch(()=>{});res()},2000)});
}))))});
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
