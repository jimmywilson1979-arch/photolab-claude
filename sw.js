// Photo Lab + Claude: lets it install as an app and open without signal.
// Network first, so every update shows straight away; the saved copy is only used when there's no connection.
// Only this site's own files are handled. Model downloads, Supabase and AI calls go straight to the network.
const CACHE='plc-shell-v1', SHELL=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install', e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())) });
self.addEventListener('activate', e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('plc-shell-') && k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())) });
self.addEventListener('fetch', e=>{
  const r=e.request; if(r.method!=='GET' || new URL(r.url).origin!==location.origin) return;
  e.respondWith(fetch(r).then(res=>{ if(res.ok && res.type==='basic'){ const c=res.clone(); caches.open(CACHE).then(x=>x.put(r.mode==='navigate' ? './' : r, c)) } return res })
    .catch(()=>caches.match(r.mode==='navigate' ? './' : r).then(m=>m || caches.match('./'))));
});
