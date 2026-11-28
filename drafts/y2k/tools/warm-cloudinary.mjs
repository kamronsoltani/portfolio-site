// Pre-generate every image size the 3D site requests, so Cloudinary never has to build one on the fly
// (a never-requested size takes ~1 s the first time; once generated it comes back in a few ms for everyone).
// Re-run after adding photos:   node drafts/y2k/tools/warm-cloudinary.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const noop = () => {}, ctx = { window: { addEventListener: noop }, addEventListener: noop, document: { addEventListener: noop, querySelector: () => null, querySelectorAll: () => [] }, localStorage: { getItem: () => null, setItem: noop } };
vm.createContext(ctx);
for (const f of ["film-data.js", "content.js", "projects-full.js"]) vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx);
const K = ctx.window.KS, P = ctx.window.KS_PROJ || {};

const B = (p, w, q = "q_auto") => {
  const id = ("portfolio/" + p).replace(/\.(jpe?g|png|gif|webp|avif)$/i, "").split("/").map((s) => encodeURIComponent(s.trim())).join("/");
  return `https://res.cloudinary.com/ybzqvvbv/image/upload/f_auto,${q},w_${w},c_limit/${id}`;
};
const urls = new Set(), tiny = (x) => urls.add(B(x, 48, "q_auto:low,e_blur:900"));
// sizes for normal (×0.75) and retina (×1) screens, matching K.img in world.html
K.film.forEach((a) => a.photos.forEach((x) => { [760, 1000, 480, 640].forEach((w) => urls.add(B(x, w))); [1200, 1600].forEach((w) => urls.add(B(x, w, "q_auto:good"))); [120, 160, 280].forEach((w) => urls.add(B(x, w, "q_auto:eco"))); tiny(x); }));
K.projects.forEach((p) => { const F = P[p.id]; [p.img, ...((F && [...F.hero, ...F.gallery].filter((m) => m.type === "img").map((m) => m.src)) || [])].forEach((x) => { [480, 640, 560, 760, 1040].forEach((w) => urls.add(B(x, w))); [1200, 1400, 1600].forEach((w) => urls.add(B(x, w, "q_auto:good"))); tiny(x); }); });
K.hobbies.forEach((h) => h.photos.forEach((x) => { [480, 640, 1040].forEach((w) => urls.add(B(x, w))); [1200, 1400].forEach((w) => urls.add(B(x, w, "q_auto:good"))); [120, 160].forEach((w) => urls.add(B(x, w, "q_auto:eco"))); tiny(x); }));

const list = [...urls], ACCEPTS = ["image/avif,image/webp,image/*,*/*;q=0.8", "image/webp,image/*,*/*;q=0.8", "image/jpeg,*/*"];
let done = 0, failed = 0;
for (const accept of ACCEPTS) {
  let i = 0;
  await Promise.all(Array.from({ length: 12 }, async () => {
    while (i < list.length) {
      const u = list[i++];
      try { const r = await fetch(u, { headers: { Accept: accept } }); if (!r.ok) failed++; await r.arrayBuffer(); } catch { failed++; }
      if (++done % 500 === 0) console.log(`${done}/${list.length * ACCEPTS.length}`);
    }
  }));
}
console.log(`done: ${list.length} sizes × ${ACCEPTS.length} formats, ${failed} failed`);
