
const prefix='pingpal-'+self.registration.scope+'-'
const cache=prefix+'ada9ad4dbbcf04'
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(["./credits.txt","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./play.svg","./assets/barlow-condensed-latin-700-normal-v1xN8_Wq.woff2","./assets/index-GEVADg9l.js","./assets/index-OKI0q09A.css","./assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","./audio/0.wav","./audio/1.wav","./audio/10.wav","./audio/11.wav","./audio/12.wav","./audio/13.wav","./audio/14.wav","./audio/15.wav","./audio/16.wav","./audio/17.wav","./audio/18.wav","./audio/19.wav","./audio/2.wav","./audio/20.wav","./audio/21.wav","./audio/22.wav","./audio/23.wav","./audio/24.wav","./audio/25.wav","./audio/26.wav","./audio/27.wav","./audio/28.wav","./audio/29.wav","./audio/3.wav","./audio/30.wav","./audio/31.wav","./audio/32.wav","./audio/33.wav","./audio/34.wav","./audio/35.wav","./audio/36.wav","./audio/37.wav","./audio/38.wav","./audio/39.wav","./audio/4.wav","./audio/40.wav","./audio/41.wav","./audio/42.wav","./audio/43.wav","./audio/44.wav","./audio/45.wav","./audio/46.wav","./audio/47.wav","./audio/48.wav","./audio/49.wav","./audio/5.wav","./audio/50.wav","./audio/51.wav","./audio/6.wav","./audio/7.wav","./audio/8.wav","./audio/9.wav","./models/hand.task","./wasm/vision_wasm_internal.js","./wasm/vision_wasm_internal.wasm","./wasm/vision_wasm_nosimd_internal.js","./wasm/vision_wasm_nosimd_internal.wasm"])))
self.onactivate=e=>e.waitUntil((async()=>{
for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cache)await caches.delete(key)
await clients.claim()
})())
self.onfetch=e=>{
const url=new URL(e.request.url)
if(url.origin!==location.origin||e.request.method!=='GET')return
e.respondWith(caches.open(cache).then(async c=>await c.match(e.request.mode==='navigate'?'./index.html':url.pathname)||fetch(e.request)))
}
