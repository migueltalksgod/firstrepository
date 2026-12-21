// Mede no navegador onde ficam a mão direita do Elam e a mão esquerda da mãe num instante t (cena de segurar a mão).
// Uso: node tools/elam-maos.mjs <ep> <t> [<t>...]   (precisa de: node tools/build.mjs episodes/<ep> --sem-render)
import { createRequire } from "node:module";
const { chromium } = createRequire("/")("playwright");
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const [ep, ...ts] = process.argv.slice(2);
const raiz = path.resolve("out", ep);
const tipos = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".jpg": "image/jpeg", ".mp3": "audio/mpeg", ".wav": "audio/wav" };
const srv = http.createServer((q, r) => {
  const f = path.join(raiz, decodeURIComponent(q.url.split("?")[0]));
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "content-type": tipos[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
}).listen(0);
const porta = srv.address().port;
const nav = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader"] });
const pg = await nav.newPage({ viewport: { width: 540, height: 960 } });
pg.on("pageerror", (e) => console.log("ERRO", e.message)); pg.on("console", (m) => { if (1) console.log("CONSOLE", m.text().slice(0, 300)); });
await pg.addInitScript((bt) => { window.__palcoPronto = () => (window.__pronto = true); if (bt) window.BRTEST = JSON.parse(bt); }, process.env.BRTEST || "");
await pg.goto(`http://localhost:${porta}/index.html`);
await pg.waitForFunction(() => window.__motor, null, { timeout: 40000 });
for (const t of ts) {
  const r = await pg.evaluate((t) => {
    for (let k = 45; k >= 0; k--) window.__motor.render(+t - k / 30);
    const m = window.__mundoAtual, el = m.atores.miguel;
    const f = (v) => v ? [v.x, v.y, v.z].map((x) => +x.toFixed(3)) : null;
    return { cena: m.id, elam: f(el?.ancoras?.mao?.(-1)), elamE: f(el?.ancoras?.mao?.(1)), raiz: f(el?.root?.position), mae: f(m.cena.debug?.maoMae?.()), br: m.cena.debug?.BR_SEGURA?.(), erro: m.cena.debug?.erro?.(), caixa: (() => { const T = el.root.parent.constructor; void T; const b = { min: [1e9, 1e9, 1e9], max: [-1e9, -1e9, -1e9] }; el.root.updateMatrixWorld(true); el.root.traverse((o) => { if (o.isMesh && o.geometry) { o.geometry.computeBoundingBox(); const bb = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld); for (let i = 0; i < 3; i++) { const k = 'xyz'[i]; b.min[i] = Math.min(b.min[i], bb.min[k]); b.max[i] = Math.max(b.max[i], bb.max[k]); } } }); return { min: b.min.map((x) => +x.toFixed(2)), max: b.max.map((x) => +x.toFixed(2)) }; })() };
  }, t);
  console.log(t, JSON.stringify(r));
}
await nav.close(); srv.close();
