#!/usr/bin/env node
// Gera imagens de aprovação (cenário e personagem) com a própria engine.
//   node tools/imagens.mjs            -> out/imagens/*.png
// O que for aprovado aqui é exatamente o que aparece no vídeo.
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(RAIZ, "out", "previa");
const IMGS = path.join(RAIZ, "out", "imagens");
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
import { expressao, gesto, GESTO_DA_EXPRESSAO } from "./assets/engine/lib/acting.js";
import * as Ilha from "./assets/scenes/ilha-flutuante.js";
import * as Rua from "./assets/scenes/rua-bicicleta.js";
import * as Miguel from "./assets/characters/miguel.js";

const canvas = document.getElementById("c");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const cam = new THREE.PerspectiveCamera(40, 1, 0.05, 1000);

function mundo(mod) {
  const scene = new THREE.Scene();
  const cena = mod.construir(THREE, kit);
  scene.add(cena.root);
  if (cena.nevoa) scene.fog = new THREE.FogExp2(cena.nevoa.cor, cena.nevoa.densidade);
  const m = Miguel.construir(THREE, kit, cena);
  const lugar = cena.lugares.principal;
  m.root.position.fromArray(lugar.pos);
  m.root.rotation.y = lugar.rotY || 0;
  scene.add(m.root);
  return { scene, cena, m };
}
const ilha = mundo(Ilha);

// estúdio neutro para o personagem (giro e expressões)
const estudio = new THREE.Scene();
estudio.background = new THREE.Color(0x2a2350);
estudio.add(new THREE.HemisphereLight(0xdad6ff, 0x3a3050, 1.4));
const kL = new THREE.DirectionalLight(0xfff0dc, 2.2); kL.position.set(3, 5, 6); kL.castShadow = true; estudio.add(kL);
const rim = new THREE.DirectionalLight(0x9fb0ff, 1.2); rim.position.set(-4, 3, -5); estudio.add(rim);
const piso = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.2, 48), new THREE.MeshStandardMaterial({ color: 0x3b3466, roughness: 0.9 }));
piso.position.y = -0.1; piso.receiveShadow = true; estudio.add(piso);
const banco = kit.box(1.5, 0.62, 0.9, 0x8c8597, { radius: 0.06 }); banco.position.set(0, 0.31, -0.42); estudio.add(banco);
const mE = Miguel.construir(THREE, kit, { ancoras: {} });
mE.root.position.set(0, 0.62, -0.42);
estudio.add(mE.root);

function compor(scene, W, H, exp = 0.95) {
  renderer.setSize(W, H, false);
  const c = new EffectComposer(renderer);
  c.setPixelRatio(1); c.setSize(W, H);
  c.addPass(new RenderPass(scene, cam));
  c.addPass(new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), 0.35, 0.5, 0.9));
  c.addPass(new OutputPass());
  renderer.toneMappingExposure = exp;
  return c;
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function olhar(pos, alvo, fov, W, H) { cam.position.copy(pos); cam.fov = fov; cam.aspect = W / H; cam.updateProjectionMatrix(); cam.lookAt(alvo); }
const ceu = V(-3.2, 8.5, 3.2);

window.TOMADAS = {
  "01-cenario-aberto": () => {
    ilha.cena.atualizar(2, {}); ilha.m.atualizar(2, { e: expressao("atento"), g: gesto("repouso"), olhar: { yaw: -0.35, pitch: -0.35 } });
    olhar(V(-3.0, 5.2, 16.5), V(0.6, 0.9, -0.6), 44, 1080, 1920); compor(ilha.scene, 1080, 1920).render();
  },
  "02-cenario-miguel": () => {
    ilha.cena.atualizar(2, {}); ilha.m.atualizar(2, { e: expressao("curioso"), g: gesto("repouso"), olhar: { yaw: -0.3, pitch: -0.3 } });
    olhar(V(2.4, 2.6, 6.8), V(0, 1.6, -0.3), 42, 1080, 1920); compor(ilha.scene, 1080, 1920).render();
  },
  "03-miguel-close": () => {
    ilha.cena.atualizar(2, {}); ilha.m.atualizar(2, { e: expressao("sorriso"), g: gesto("repouso"), olhar: { yaw: 0.05, pitch: -0.05 } });
    olhar(V(1.1, 2.3, 4.0), V(0, 1.75, -0.35), 40, 1080, 1920); compor(ilha.scene, 1080, 1920).render();
  },
  "04-ilha-de-cima": () => {
    ilha.cena.atualizar(2, {}); ilha.m.atualizar(2, { e: expressao("paz"), g: gesto("repouso"), olhar: { yaw: 0, pitch: 0 } });
    olhar(V(-6, 9, 9), V(0, -0.5, 0), 46, 1920, 1080); compor(ilha.scene, 1920, 1080).render();
  },
};
// giro do personagem: frente, 3/4, perfil, costas
[["frente", 0], ["tres-quartos", 0.75], ["perfil", Math.PI / 2], ["costas", Math.PI]].forEach(([nome, a], i) => {
  window.TOMADAS["giro-" + i + "-" + nome] = () => {
    mE.atualizar(1, { e: expressao("neutro"), g: gesto("repouso"), olhar: { yaw: 0, pitch: 0 } });
    const d = 5.2;
    olhar(V(Math.sin(a) * d, 1.7, -0.42 + Math.cos(a) * d), V(0, 1.25, -0.42), 40, 800, 1100); compor(estudio, 800, 1100, 1.0).render();
  };
});
// expressões
const EXPR = ["neutro", "sorriso", "alegria", "risada", "surpresa", "espanto", "tristeza", "preocupacao", "medo", "curioso", "pensativo", "esperto", "confuso", "vergonha", "lembrando", "paz"];
EXPR.forEach((e, i) => {
  window.TOMADAS["expr-" + String(i).padStart(2, "0") + "-" + e] = () => {
    mE.atualizar(1, { e: expressao(e), g: gesto(GESTO_DA_EXPRESSAO[e] || "repouso"), olhar: { yaw: 0, pitch: 0 } });
    olhar(V(0.25, 2.15, 2.9), V(0, 1.75, -0.42), 40, 600, 600); compor(estudio, 600, 600, 1.0).render();
  };
});
// novas expressões e gestos (rosto + braços)
const NOVOS = [["desconfiado"], ["ironico", "cruzados"], ["emburrado", "cruzados"], ["duvida", "cocar"], ["admirado"], ["aliviado"], ["timido"], ["indignado", "protesto"],
  ["alegria", "abrir"], ["curioso", "apontar"], ["esperto", "cruzados"], ["vergonha", "maoboca"]];
NOVOS.forEach(([e, g], i) => {
  window.TOMADAS["novo-" + String(i).padStart(2, "0") + "-" + e] = () => {
    const mao = g === "maoboca";
    mE.atualizar(1, { e: expressao(e), g: gesto(mao ? "repouso" : g || GESTO_DA_EXPRESSAO[e] || "repouso"), olhar: mao ? { yaw: -0.2, pitch: 0.24, mao: 1 } : { yaw: -0.15, pitch: -0.05 } });
    olhar(V(-1.3, 2.05, 3.7), V(0, 1.45, -0.42), 40, 600, 750); compor(estudio, 600, 750, 1.0).render();
  };
});
// rua do flashback
const rua = mundo(Rua);
window.TOMADAS["05-flashback-rua"] = () => {
  const marcos = { inicio: 0, queda: 4, "carro-passa": 7 };
  const poses = rua.cena.atualizar(1.6, { marcos });
  const pz = poses.miguel;
  rua.m.root.position.copy(pz.pos); rua.m.root.rotation.set(...pz.rot);
  rua.m.atualizar(1.6, { e: expressao("alegria"), g: gesto("repouso"), olhar: pz.olhar, pose: pz.pose });
  const x = pz.pos.x;
  olhar(V(x + 4.6, 2.2, -2.1), V(x + 0.3, 1.5, 1.6), 46, 1080, 1920); compor(rua.scene, 1080, 1920, 1.0).render();
};
window.PRONTO = true;
</script></body></html>`);

// servidor estático simples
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
const page = await browser.newPage({ viewport: { width: 1920, height: 1920 } });
page.on("pageerror", (e) => console.error("ERRO na página:", e.message));
await page.goto(`http://localhost:${porta}/index.html`);
await page.waitForFunction(() => window.PRONTO === true, null, { timeout: 120000 });
const nomes = await page.evaluate(() => Object.keys(window.TOMADAS));
for (const n of nomes) {
  await page.evaluate((n) => window.TOMADAS[n](), n);
  const { w, h } = await page.evaluate(() => ({ w: document.getElementById("c").width, h: document.getElementById("c").height }));
  await page.setViewportSize({ width: w, height: h });
  await page.locator("#c").screenshot({ path: path.join(IMGS, n + ".png") });
  console.log("▸", n);
}
await browser.close();
srv.close();

// montagens: giro (4 lado a lado) e folha de expressões (4x4)
const lista = (pref) => fs.readdirSync(IMGS).filter((f) => f.startsWith(pref)).sort().map((f) => path.join(IMGS, f));
const giro = lista("giro-");
execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...giro.flatMap((f) => ["-i", f]), "-filter_complex", `hstack=inputs=${giro.length}`, path.join(IMGS, "06-miguel-giro.png")]);
const ex = lista("expr-");
execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...ex.flatMap((f) => ["-i", f]), "-filter_complex",
  `${ex.map((_, i) => `[${i}]`).join("")}xstack=inputs=${ex.length}:layout=${ex.map((_, i) => `${(i % 4) * 600}_${Math.floor(i / 4) * 600}`).join("|")}`,
  path.join(IMGS, "07-miguel-expressoes.png")]);
const nv = lista("novo-");
execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...nv.flatMap((f) => ["-i", f]), "-filter_complex",
  `${nv.map((_, i) => `[${i}]`).join("")}xstack=inputs=${nv.length}:layout=${nv.map((_, i) => `${(i % 4) * 600}_${Math.floor(i / 4) * 750}`).join("|")}`,
  path.join(IMGS, "08-miguel-novos.png")]);
for (const f of [...giro, ...ex, ...nv]) fs.unlinkSync(f);
console.log("Imagens em", IMGS);
