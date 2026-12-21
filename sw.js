const CACHE='khabeer-v1';
const SHELL=['/','/index.html','/styles.css','/app.js','/manifest.webmanifest','/offline.html',
  '/icons/icon-192.png','/icons/icon-512.png','/icons/icon-180.png'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

function isStatic(url){
  return /\/icons\//.test(url) || /\/styles\.css(\?|$)/.test(url) || /\/manifest\.webmanifest(\?|$)/.test(url);
}

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET') return;
  const url=req.url;
  if(new URL(url).origin!==self.location.origin) return;

  // icons, CSS and the manifest: cache first, refreshed in the background
  if(isStatic(url)){
    e.respondWith(caches.match(req).then(hit=>{
      const net=fetch(req).then(res=>{ const c=res.clone(); caches.open(CACHE).then(x=>x.put(req,c)); return res; }).catch(()=>hit);
      return hit||net;
    }));
    return;
  }

  // pages and everything else: network first, so a deploy shows up on the next load
  e.respondWith(fetch(req).then(res=>{
    const c=res.clone(); caches.open(CACHE).then(x=>x.put(req,c)); return res;
  }).catch(()=>caches.match(req).then(hit=>{
    if(hit) return hit;
    if(req.mode==='navigate') return caches.match('/offline.html');
    return new Response('',{status:504,statusText:'offline'});
  })));
});
