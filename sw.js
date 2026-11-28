/*
 * Image cache for the desk drafts. Cloudinary photos are cached on the visitor's machine the
 * first time they load, so every later view (slideshow, film strip, billboards, return visits)
 * is instant. Cache-first for images, network-only for everything else (live feeds stay live).
 */
const CACHE = "ks-photos-v1";
const MAX = 2500; // room for every warmed photo size

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.hostname !== "res.cloudinary.com") return;
  e.respondWith((async () => {
    const cache = await caches.open(e.request.mode === "cors" ? CACHE + "-cors" : CACHE); // WebGL textures need real CORS responses, never an opaque copy
    const hit = await cache.match(e.request);
    if (hit) return hit;
    const res = await fetch(e.request);
    if (res.ok || res.type === "opaque") {
      cache.put(e.request, res.clone());
      cache.keys().then((keys) => { if (keys.length > MAX) keys.slice(0, keys.length - MAX).forEach((k) => cache.delete(k)); });
    }
    return res;
  })());
});
