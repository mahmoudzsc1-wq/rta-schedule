/* keeps the app itself on the phone so it opens without internet; schedule data is kept by the page */
const C='app-v11',SHELL=['./','manifest.webmanifest','archivo.woff2','bangers.woff2','hero.webp','bg.webp','hq-180.png','hq-192.png','hq-512.png'];
const ROOT=new URL('./',self.location).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('app-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;const u=new URL(e.request.url),p=u.origin+u.pathname;
  if(p===ROOT||p===ROOT+'index.html')e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',k)))}return r}).catch(()=>caches.match(ROOT)));
  else if(SHELL.some(s=>s!=='./'&&p===ROOT+s))e.respondWith(caches.match(p).then(r=>r||fetch(e.request)));
});
