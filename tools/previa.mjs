#!/usr/bin/env node
// Prévia rápida (sem vozes) para desenvolver personagens e cenas novas.
//   node tools/previa.mjs elenco                       -> out/previa-img/elenco.png (todos os figurinos)
//   node tools/previa.mjs cena <id> [dur] [marcos] [ts] -> out/previa-img/<id>.png (folha com vários instantes)
//      dur = duração da cena em s (padrão 8); marcos = JSON {"queda":0.5} em FRAÇÃO da duração;
//      ts = frações separadas por vírgula (padrão 0.05,0.3,0.55,0.8,0.97)
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(RAIZ, "out", "previa-pagina");
const IMGS = path.join(RAIZ, "out", "previa-img");
const [modo, idCena, durArg, marcosArg, tsArg] = process.argv.slice(2);
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(IMGS, { recursive: true });
const copiar = (de, para) => fs.cpSync(path.join(RAIZ, de), path.join(OUT, para), { recursive: true });
for (const d of ["engine", "characters", "scenes", "cameras", "props"]) copiar(d, `assets/${d}`);
copiar("node_modules/three/build/three.module.js", "assets/lib/three/three.module.js");
for (const d of ["postprocessing", "shaders", "geometries"]) copiar(`node_modules/three/examples/jsm/${d}`, `assets/lib/three/addons/${d}`);

fs.writeFileSync(path.join(OUT, "index.html"), `<!doctype html><html><head><meta charset="utf-8">
<script type="importmap">{ "imports": { "three": "./assets/lib/three/three.module.js", "three/addons/": "./assets/lib/three/addons/" } }</script>
<style>html,body{margin:0;background:#000}canvas{display:block}</style></head><body>
<canvas id="c"></canvas>
<script type="module">
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import * as kit from "./assets/engine/lib/kit.js";
import { passesEstilo } from "./assets/engine/lib/estilo.js";
import { expressao, gesto, nomeExpressao, amostrar } from "./assets/engine/lib/acting.js";
import { FIGURINOS, criar } from "./assets/engine/lib/elenco.js";
import * as Miguel from "./assets/characters/miguel.js";

const canvas = document.getElementById("c");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const cam = new THREE.PerspectiveCamera(40, 1, 0.05, 1000);
function compor(scene, W, H, exp = 0.95, estilo = null) {
  renderer.setSize(W, H, false);
  const c = new EffectComposer(renderer);
  c.setPixelRatio(1); c.setSize(W, H);
  c.addPass(new RenderPass(scene, cam));
  c.addPass(new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), 0.4, 0.5, 0.9));
  if (estilo) passesEstilo(THREE, c, scene, cam, W, H, estilo);
  c.addPass(new OutputPass());
  renderer.toneMappingExposure = exp;
  return c;
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const LARG = Number(new URLSearchParams(location.search).get("w") || 540);

window.ELENCO = (lista) => {
  const s = new THREE.Scene();
  s.background = new THREE.Color(0xf4f1ea);
  s.add(new THREE.HemisphereLight(0xffffff, 0x8a8070, 1.5));
  const k = new THREE.DirectionalLight(0xfff0dc, 2.2); k.position.set(3, 6, 8); k.castShadow = true;
  Object.assign(k.shadow.camera, { left: -16, right: 16, top: 8, bottom: -2 }); k.shadow.mapSize.set(2048, 2048); s.add(k);
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(60, 20), new THREE.MeshStandardMaterial({ color: 0xe8e2d6 }));
  chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; s.add(chao);
  const nomes = lista && lista.length ? lista : Object.keys(FIGURINOS);
  nomes.forEach((n, i) => {
    const b = criar(THREE, kit, n);
    b.root.position.set((i - (nomes.length - 1) / 2) * 1.75, 0, 0);
    b.pose(1.3 + i, {});
    s.add(b.root);
  });
  const larg = nomes.length * 1.75;
  cam.position.set(0, 2.6, Math.max(8, larg * 1.1)); cam.fov = 30; cam.aspect = 2400 / 900; cam.updateProjectionMatrix(); cam.lookAt(0, 1.8, 0);
  compor(s, 2400, 900, 1.0).render();
};

window.CENA = async (id, dur, marcosFr, ts) => {
  const mod = await import("./assets/scenes/" + id + ".js");
  const cena = mod.construir(THREE, kit);
  const scene = new THREE.Scene();
  scene.add(cena.root);
  if (cena.nevoa) scene.fog = new THREE.FogExp2(cena.nevoa.cor, cena.nevoa.densidade);
  const m = Miguel.construir(THREE, kit, cena);
  const lugar = (cena.lugares || {}).principal || { pos: [0, 0, 0] };
  m.root.position.fromArray(lugar.pos);
  scene.add(m.root);
  const C = { id, inicio: 0, fim: dur };
  const marcos = {};
  for (const [k, f] of Object.entries(marcosFr)) marcos[k] = f * dur;
  const planos = cena.planos(marcos, dur, 0);
  const trilha = mod.expressoes ? mod.expressoes(marcos, C).map((k) => ({ t: k.t, v: expressao(nomeExpressao(k.expr) || "neutro"), transicao: k.transicao ?? 0.25 })) : null;
  window.QUADRO = (f) => {
    const t = f * dur;
    const poses = cena.atualizar(t, { marcos, inicio: 0 }) || {};
    const pz = poses.miguel;
    m.root.visible = !(pz && pz.visivel === false);
    if (pz && pz.visivel !== false) {
      m.root.position.copy(pz.pos); m.root.rotation.set(...pz.rot);
      m.atualizar(t, { e: trilha ? amostrar(trilha, t, 0.25) : expressao("neutro"), g: gesto("repouso"), olhar: pz.olhar || { yaw: 0, pitch: 0 }, pose: pz.pose || null });
    }
    let p = planos[0];
    for (const q of planos) if (t >= q.inicio) p = q;
    const u = Math.min(1, Math.max(0, (t - p.inicio) / Math.max(0.01, p.fim - p.inicio)));
    const c = p.fn(t, kit.ease.inOut(u) * 0.6 + u * 0.4);
    cam.position.copy(c.pos); cam.fov = c.fov; cam.aspect = 1080 / 1920; cam.updateProjectionMatrix(); cam.lookAt(c.alvo);
    compor(scene, LARG, LARG * 16 / 9, cena.exposicao ?? 0.95, typeof cena.estilo === "function" ? cena.estilo(t) : cena.estilo).render();
  };
};
window.PRONTO = true;
</script></body></html>`);

const tipos = { ".html": "text/html", ".js": "text/javascript", ".png": "image/png" };
const srv = http.createServer((req, res) => {
  const p = path.join(OUT, decodeURIComponent(req.url.split("?")[0]));
  if (!p.startsWith(OUT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": tipos[path.extname(p)] || "application/octet-stream" });
  fs.createReadStream(p).pipe(res);
}).listen(0);
const porta = srv.address().port;
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 2400, height: 1920 } });
let erro = false;
page.on("pageerror", (e) => { erro = true; console.error("ERRO na página:", e.message); });
page.on("console", (m) => m.type() === "error" && console.error("console:", m.text()));
await page.goto(`http://localhost:${porta}/index.html?w=${process.env.PREVIA_W || 540}`);
await page.waitForFunction(() => window.PRONTO === true, null, { timeout: 120000 });
const tirar = async (arq) => {
  const { w, h } = await page.evaluate(() => ({ w: document.getElementById("c").width, h: document.getElementById("c").height }));
  await page.setViewportSize({ width: w, height: h });
  await page.locator("#c").screenshot({ path: arq });
};
if (modo === "elenco") {
  await page.evaluate((l) => window.ELENCO(l), idCena ? idCena.split(",") : null);
  await tirar(path.join(IMGS, "elenco.png"));
  console.log("▸", path.join(IMGS, "elenco.png"));
} else if (modo === "cena") {
  const dur = parseFloat(durArg || "8");
  const marcos = JSON.parse(marcosArg || "{}");
  const ts = (tsArg || "0.05,0.3,0.55,0.8,0.97").split(",").map(Number);
  await page.evaluate(([id, d, m, t]) => window.CENA(id, d, m, t), [idCena, dur, marcos, ts]);
  const arqs = [];
  for (const [i, f] of ts.entries()) {
    await page.evaluate((f) => window.QUADRO(f), f);
    const a = path.join(IMGS, `${idCena}-${i}.png`);
    await tirar(a);
    arqs.push(a);
  }
  const saida = path.join(IMGS, idCena + ".png");
  if (arqs.length === 1) fs.renameSync(arqs[0], saida);
  else {
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...arqs.flatMap((f) => ["-i", f]), "-filter_complex", `hstack=inputs=${arqs.length}`, saida]);
    for (const a of arqs) fs.unlinkSync(a);
  }
  console.log("▸", saida);
}
await browser.close();
srv.close();
process.exit(erro ? 1 : 0);
