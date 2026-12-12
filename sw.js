
const prefix='pingpal-'+self.registration.scope+'-'
const cache=prefix+'0c0d77098e021c'
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(["./credits.txt","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./play.svg","./assets/barlow-condensed-latin-700-normal-v1xN8_Wq.woff2","./assets/index-DuKDde4d.js","./assets/index-OKI0q09A.css","./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","./audio/sv-377a23a42c7f.bin","./models/hand.task","./wasm/vision_wasm_internal.js","./wasm/vision_wasm_internal.wasm","./wasm/vision_wasm_nosimd_internal.js","./wasm/vision_wasm_nosimd_internal.wasm"])))
self.onactivate=e=>e.waitUntil((async()=>{
for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cache)await caches.delete(key)
await clients.claim()
})())
self.onfetch=e=>{
const url=new URL(e.request.url)
if(url.origin!==location.origin||e.request.method!=='GET')return
e.respondWith(caches.open(cache).then(async c=>await c.match(e.request.mode==='navigate'?'./index.html':url.pathname)||fetch(e.request)))
}
