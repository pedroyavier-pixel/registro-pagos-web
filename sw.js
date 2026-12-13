// Cache only public app assets. Never cache API responses or personal records.
const CACHE='registro-pages-shell-v3';
const BASE=self.registration.scope;
const asset=path=>new URL(path,BASE).href;
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll([BASE,asset('icon-192.png'),asset('icon-512.png')]))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',event=>{
 const u=new URL(event.request.url);
 if(event.request.method!=='GET'||u.origin!==self.location.origin)return;
 if(event.request.mode==='navigate'&&u.href.startsWith(BASE))event.respondWith(fetch(event.request).catch(async()=>await caches.match(BASE)||Response.error()));
 else if(u.href.startsWith(asset('assets/'))||u.href.startsWith(asset('icon-')))event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));}return r;})));
});
