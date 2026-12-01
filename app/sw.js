// JellyList 0.5.2.2 — bump VERSION for every application release.
const VERSION='0.5.2.2';
const BASE=new URL(self.registration.scope);
const PREFIX='jellylist-shell:'+BASE.href+':';
const CACHE=PREFIX+VERSION;
const SHELL=['index.html','manifest.json','icon-192.png','icon-512.png','i18n.js','languages/en.json','languages/fr.json','languages/de.json'];
const url=p=>new URL(p,BASE).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  try {
    await cache.addAll(SHELL.map(p=>new Request(url(p),{cache:'reload',redirect:'error'})));
    const html=await (await cache.match(url('index.html'))).text();
    if(!html.includes('const APP_VERSION=\''+VERSION+'\';'))throw new Error('Release files do not match');
  } catch(error){await caches.delete(CACHE);throw error;}
  // One-time bridge: older app pages have no update notification handler.
  const names=await caches.keys();
  if(!self.registration.active || names.some(k=>k.startsWith('jellylist-v')&&k.endsWith(':'+BASE.href))) await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(k=>k!==CACHE&&(k.startsWith(PREFIX)||(k.startsWith('jellylist-v')&&k.endsWith(':'+BASE.href)))).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('message',event=>{
  if(event.data?.type==='VERSION')event.ports[0]?.postMessage(VERSION);
  if(event.data?.type==='ACTIVATE')event.waitUntil(self.skipWaiting());
});
self.addEventListener('fetch',event=>{
  const req=event.request,u=new URL(req.url);
  if(req.method!=='GET'||u.origin!==BASE.origin)return;
  // Version checks deliberately bypass Cache Storage.
  if(u.pathname===new URL('version.json',BASE).pathname)return;
  const page=req.mode==='navigate'&&(u.pathname===BASE.pathname||u.pathname===new URL('index.html',BASE).pathname);
  const asset=SHELL.find(p=>u.href===url(p));
  if(page||asset)event.respondWith(caches.open(CACHE).then(c=>c.match(url(page?'index.html':asset))).then(r=>r||fetch(req)));
});
