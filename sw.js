const C="musawiq-v1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","manifest.webmanifest","icon-192.png","icon-512.png"])))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("musawiq-")&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  const lib=u.href.startsWith("https://www.gstatic.com/firebasejs/")||u.host==="fonts.gstatic.com"||u.host==="fonts.googleapis.com";
  if(r.method!=="GET"||(!lib&&u.origin!==location.origin))return;
  if(u.pathname.endsWith("/version.txt"))return;
  const net=()=>fetch(r).then(res=>{if(res.ok||res.type==="opaque"){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res});
  e.respondWith(lib?caches.match(r).then(m=>m||net()):net().catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("./"))));
});
