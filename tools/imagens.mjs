#!/usr/bin/env node
// Gera imagens de aprovação (cenário e personagem) com a própria engine.
//   node tools/imagens.mjs            -> out/imagens/*.png
//   ILHA=ilha-elam SEM_PERSONAGEM=1 SO=0 node tools/imagens.mjs  -> só o cenário novo, sem o personagem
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
for (const d of ["postprocessing", "shaders", "geometries", "objects"]) copiar(`node_modules/three/examples/jsm/${d}`, `assets/lib/three/addons/${d}`);

fs.writeFileSync(path.join(OUT, "index.html"), `<!doctype html><html><head><meta charset="utf-8">
<script type="importmap">{ "imports": { "three": "./assets/lib/three/three.module.js", "three/addons/": "./assets/lib/three/addons/" } }</script>
<style>html,body{margin:0;background:#000}canvas{display:block}</style></head><body>
<canvas id="c"></canvas>
<script>window.ELAM_LADO = ${JSON.stringify(process.env.LADO || "")}; window.ELAM_BONECO = ${JSON.stringify(process.env.BONECO || "")}; window.ELAM_CABELO = ${JSON.stringify(process.env.CABELO || "")}; window.ELAM_CABELO_COR = ${JSON.stringify(process.env.CABCOR || "")}; window.ELAM_CEU = ${JSON.stringify(process.env.CEU || "")}; window.ELAM_MOLETOM = ${JSON.stringify(process.env.MOLETOM || "")};</script>
<script type="module">
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import * as kit from "./assets/engine/lib/kit.js";
import { expressao, gesto, GESTO_DA_EXPRESSAO } from "./assets/engine/lib/acting.js";
import * as Ilha from "./assets/scenes/${process.env.ILHA || "ilha-flutuante"}.js";
import * as Rua from "./assets/scenes/rua-bicicleta.js";
import * as Miguel from "./assets/characters/miguel.js";
import { criar } from "./assets/engine/lib/elenco.js";
import * as Cen from "./assets/engine/lib/cenario.js";
import { montarChiqueiro } from "./assets/scenes/porcos.js";
import { construir as construirEspelho } from "./assets/scenes/espelho.js";
import { construir as construirEscolaJames } from "./assets/scenes/escola-james.js";
import { construir as construirHospital } from "./assets/scenes/hospital.js";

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
  if (!${process.env.SEM_PERSONAGEM ? "true" : "false"}) scene.add(m.root); // SEM_PERSONAGEM=1: só o cenário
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
// reações do ELAM (perfil novo): SO=reacao node tools/imagens.mjs
const REACOES = ["el_fofura", "el_testa", "el_vitoria", "el_seila", "el_pedindo", "el_queixo", "el_aconchego", "el_atento", "el_oi", "el_desanimo", "el_cabeca", "el_eu", "el_piscadinha", "el_coracao", "el_preguica"];
REACOES.forEach((n, i) => {
  window.TOMADAS["reacao-" + String(i + 1).padStart(2, "0") + "-" + n.slice(3)] = () => {
    mE.atualizar(1, { e: expressao(n), g: gesto(n), olhar: { yaw: 0, pitch: 0 } });
    olhar(V(0.35, 2.0, 4.6), V(0, 1.55, -0.42), 40, 700, 900); compor(estudio, 700, 900, 1.0).render();
  };
});
for (let i = 1; i <= 9; i++) window.TOMADAS["p3v-" + i] = () => {
  mE.atualizar(1, { e: expressao("el_p3v" + i), g: gesto("repouso"), olhar: { yaw: 0, pitch: 0, elamMov: 1 } });
  olhar(V(0.0, 2.55, 4.2), V(0, 2.1, -0.42), 34, 700, 800); compor(estudio, 700, 800, 1.0).render();
};
for (let i = 1; i <= 9; i++) window.TOMADAS["perg-" + i] = () => {
  mE.atualizar(1, { e: expressao("el_perg" + i), g: gesto("repouso"), olhar: { yaw: 0, pitch: 0, elamMov: 1 } });
  olhar(V(0.0, 2.55, 4.2), V(0, 2.1, -0.42), 34, 700, 800); compor(estudio, 700, 800, 1.0).render();
};
// (20/dez) rostos de garoto curioso: SO=cur node tools/imagens.mjs
["curioso", "el_cur1", "el_cur2", "el_cur3", "el_cur4", "el_cur5", "el_cur6", "el_cur7", "el_cur8"].forEach((x, i) => { window.TOMADAS["cur-" + i + "-" + x] = () => {
  mE.atualizar(1, { e: expressao(x), g: gesto("repouso"), olhar: { yaw: 0, pitch: -0.05 } });
  olhar(V(0.25, 2.3, 5.2), V(0, 2.05, -0.42), 32, 600, 700); compor(estudio, 600, 700, 1.0).render(); }; });
// (14/dez) opções do rosto "tentando entender": SO=entende node tools/imagens.mjs
for (let i = 1; i <= 8; i++) window.TOMADAS["entende-" + i] = () => {
  mE.atualizar(1, { e: expressao("el_entende" + i), g: gesto("repouso"), olhar: { yaw: 0, pitch: 0, elamMov: 1 } });
  olhar(V(0.0, 2.55, 4.2), V(0, 2.1, -0.42), 34, 700, 800); compor(estudio, 700, 800, 1.0).render();
};
// cabelo do Elam (CABELO=<estilo> SO=cabelo node tools/imagens.mjs): frente e 3/4
window.TOMADAS["cabelo-frente"] = () => { mE.atualizar(1, { e: expressao("sorriso"), g: gesto("repouso"), olhar: { yaw: 0, pitch: 0 } });
  olhar(V(0.0, 2.9, 5.3), V(0, 2.4, -0.42), 36, 600, 700); compor(estudio, 600, 700, 1.0).render(); };
for (const gn of ["explicar", "surpresa", "esperto", "abrir"]) window.TOMADAS["bracos-" + gn] = () => { mE.atualizar(1, { e: expressao("atento"), g: gesto(gn), olhar: { yaw: 0, pitch: 0, elamMov: 1 } });
  olhar(V(-0.8, 2.3, 6.6), V(0, 1.6, -0.42), 36, 600, 700); compor(estudio, 600, 700, 1.0).render(); };
for (const [n, o, gn] of [["tosse", { yaw: 0, pitch: 0.12, mao: 1 }, "repouso"], ["cocar", { yaw: 0, pitch: 0 }, "el_cocar"]])
  window.TOMADAS["acao-" + n] = () => { mE.atualizar(1, { e: expressao("el_normal"), g: gesto(gn), olhar: o, pulso: n === "tosse" ? 1 : 0 });
    olhar(V(-0.6, 2.4, 6.4), V(0, 1.8, -0.42), 36, 600, 700); compor(estudio, 600, 700, 1.0).render(); };
window.TOMADAS["corpo-frente"] = () => { mE.atualizar(1, { e: expressao("sorriso"), g: gesto("repouso"), olhar: { yaw: 0, pitch: 0 } });
  olhar(V(0, 2.2, 7.0), V(0, 1.5, -0.42), 36, 600, 700); compor(estudio, 600, 700, 1.0).render(); };
window.TOMADAS["corpo-lado"] = () => { mE.atualizar(1, { e: expressao("sorriso"), g: gesto("repouso"), olhar: { yaw: 0, pitch: 0 } });
  olhar(V(-6.2, 2.2, 2.6), V(0, 1.5, -0.42), 36, 600, 700); compor(estudio, 600, 700, 1.0).render(); };
for (const [n, x, z] of [["frente", 0, 5.3], ["esquerda", 5.3, -0.42], ["direita", -5.3, -0.42], ["costas", 0, -6.1]])
  window.TOMADAS["vista-" + n] = () => { mE.atualizar(1, { e: expressao("sorriso"), g: gesto("repouso"), olhar: { yaw: 0, pitch: 0 } });
    olhar(V(x, 2.9, z), V(0, 2.4, -0.42), 36, 600, 700); compor(estudio, 600, 700, 1.0).render(); };
for (const xn of ["duvida", "desconfiado", "el_vantagem", "el_vergonha", "ironico", "esperto", "confuso", "tristeza", "preocupacao", "surpresa", "alegria", "el_uau"])
  window.TOMADAS["xp-" + xn] = () => { mE.atualizar(1, { e: expressao(xn), g: gesto(GESTO_DA_EXPRESSAO[xn] || "repouso"), olhar: { yaw: 0, pitch: 0, elamMov: 1 } });
    olhar(V(-0.6, 2.6, 5.6), V(0, 2.0, -0.42), 36, 600, 700); compor(estudio, 600, 700, 1.0).render(); };
for (const [xn, gn] of [["el_baixo", "el_v"], ["el_triste", "el_v_triste"]])
  window.TOMADAS["pose-" + xn] = () => { mE.atualizar(1, { e: expressao(xn), g: gesto(gn), olhar: { yaw: 0, pitch: -0.14, elamMov: 1 } });
    olhar(V(-1.2, 2.3, 6.0), V(0, 1.7, -0.42), 36, 600, 700); compor(estudio, 600, 700, 1.0).render(); };
window.TOMADAS["cabelo-34"] = () => { mE.atualizar(1, { e: expressao("sorriso"), g: gesto("repouso"), olhar: { yaw: 0, pitch: 0 } });
  olhar(V(-3.2, 3.2, 4.3), V(0, 2.45, -0.42), 36, 600, 700); compor(estudio, 600, 700, 1.0).render(); };
// expressões
const EXPR = ["neutro", "sorriso", "alegria", "risada", "surpresa", "espanto", "tristeza", "preocupacao", "medo", "curioso", "pensativo", "esperto", "confuso", "vergonha", "lembrando", "paz"];
EXPR.forEach((e, i) => {
  window.TOMADAS["expr-" + String(i).padStart(2, "0") + "-" + e] = () => {
    mE.atualizar(1, { e: expressao(e), g: gesto(GESTO_DA_EXPRESSAO[e] || "repouso"), olhar: { yaw: 0, pitch: 0 } });
    olhar(V(0.25, 2.15, 2.9), V(0, 1.75, -0.42), 40, 600, 600); compor(estudio, 600, 600, 1.0).render();
  };
});
// foto de perfil (Instagram): Miguel sozinho no espaço, quadrada, rosto no centro (cabe no recorte redondo)
const espaco = new THREE.Scene();
{
  const cv = document.createElement("canvas"); cv.width = cv.height = 1024;
  const g = cv.getContext("2d");
  const fundo = g.createRadialGradient(330, 300, 40, 512, 512, 760);
  fundo.addColorStop(0, "#5b3f9a"); fundo.addColorStop(0.45, "#241a5c"); fundo.addColorStop(1, "#0b0b26");
  g.fillStyle = fundo; g.fillRect(0, 0, 1024, 1024);
  // nebulosa: manchas suaves rosa/azul
  for (const [x, y, r, c] of [[300, 260, 260, "rgba(255,140,190,0.22)"], [700, 700, 320, "rgba(90,150,255,0.18)"], [220, 760, 220, "rgba(160,110,255,0.18)"], [760, 260, 200, "rgba(255,200,120,0.12)"]]) {
    const n = g.createRadialGradient(x, y, 0, x, y, r); n.addColorStop(0, c); n.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = n; g.fillRect(0, 0, 1024, 1024);
  }
  // estrelas
  let sd = 7; const rr = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 700; i++) { const a = 0.3 + rr() * 0.7; g.fillStyle = "rgba(255,255,255," + a + ")"; const t = rr() < 0.08 ? 3 : rr() < 0.3 ? 2 : 1; g.fillRect(rr() * 1024, rr() * 1024, t, t); }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  espaco.background = tex;
  // brilho dourado (estrela) no alto à esquerda
  const glow = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 24), new THREE.MeshBasicMaterial({ color: 0xffe9a0 }));
  glow.position.set(-1.25, 3.35, -5.5); espaco.add(glow);
  const hc = document.createElement("canvas"); hc.width = hc.height = 256; const hg = hc.getContext("2d");
  const hr = hg.createRadialGradient(128, 128, 0, 128, 128, 128); hr.addColorStop(0, "rgba(255,230,150,0.9)"); hr.addColorStop(0.25, "rgba(255,200,110,0.35)"); hr.addColorStop(1, "rgba(255,180,90,0)");
  hg.fillStyle = hr; hg.fillRect(0, 0, 256, 256);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(hc), transparent: true, depthWrite: false }));
  halo.scale.set(1.8, 1.8, 1); halo.position.copy(glow.position); espaco.add(halo);
  // planeta voxel com anel à direita
  const pl = new kit.Batch({ radius: 0.03 });
  for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) for (let z = -4; z <= 4; z++) {
    const d = Math.hypot(x, y, z); if (d > 4.2 || d < 3.2) continue;
    pl.add(x * 0.16, y * 0.16, z * 0.16, 0.16, 0.16, 0.16, (x + y * 2 + z) % 5 === 0 ? 0x3fae6a : (y > 1 ? 0x4f7ee8 : 0x3a62c8));
  }
  const planeta = pl.build(); planeta.position.set(2.35, 2.75, -4.5); planeta.scale.setScalar(0.62); planeta.rotation.set(0.3, 0.5, 0.2); espaco.add(planeta);
  const anel = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.06, 6, 40), new THREE.MeshStandardMaterial({ color: 0xf2c94a, roughness: 0.6 }));
  anel.position.copy(planeta.position); anel.scale.setScalar(0.62); anel.rotation.set(1.25, 0.2, 0.35); espaco.add(anel);
  espaco.add(new THREE.HemisphereLight(0xe6dcff, 0x2a2350, 1.25));
  const key = new THREE.DirectionalLight(0xfff0dc, 2.4); key.position.set(-3, 4, 6); espaco.add(key);
  const aro = new THREE.DirectionalLight(0xa0b4ff, 1.8); aro.position.set(4, 3, -5); espaco.add(aro);
  const quente = new THREE.PointLight(0xffd890, 6, 8, 1.5); quente.position.set(-2.2, 3.2, -2.5); espaco.add(quente);
}
const mP = Miguel.construir(THREE, kit, { ancoras: {} });
mP.root.position.set(0, 0.62, -0.42);
espaco.add(mP.root);
const PERFIS = [
  ["09-perfil-a", "sorriso", { yaw: -0.3, pitch: -0.28 }, V(-1.0, 1.75, 4.8), V(-0.05, 2.1, -0.4), 32],
  ["09-perfil-b", "sorriso", { yaw: -0.5, pitch: -0.45 }, V(-1.0, 1.6, 4.8), V(-0.05, 2.1, -0.4), 32],
  ["09-perfil-c", "alegria", { yaw: -0.2, pitch: -0.15 }, V(-0.7, 1.9, 4.9), V(0, 2.08, -0.4), 32],
];
PERFIS.forEach(([n, e, o, pos, alvo, fov]) => {
  window.TOMADAS[n] = () => {
    mP.atualizar(2, { e: expressao(e), g: gesto("repouso"), olhar: o });
    olhar(pos, alvo, fov, 1080, 1080); compor(espaco, 1080, 1080, 1.0).render();
  };
});
// foto de perfil v2 (refeita a partir do desenho do usuário): galáxia espiral, Terra, planeta com anel, rochas voando
const cosmos = new THREE.Scene();
{
  const mkTex = (w, h, fn) => { const c = document.createElement("canvas"); c.width = w; c.height = h; fn(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  let sd = 11; const rr = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  cosmos.background = mkTex(1024, 1024, (g) => {
    const f = g.createLinearGradient(0, 0, 0, 1024); f.addColorStop(0, "#0d1240"); f.addColorStop(0.55, "#1b1650"); f.addColorStop(1, "#0a0a26");
    g.fillStyle = f; g.fillRect(0, 0, 1024, 1024);
    for (const [x, y, r, c] of [[780, 230, 380, "rgba(255,100,200,0.45)"], [200, 260, 340, "rgba(60,190,255,0.38)"], [520, 640, 420, "rgba(150,80,255,0.42)"], [920, 780, 300, "rgba(255,150,70,0.32)"], [110, 840, 280, "rgba(40,220,190,0.30)"]]) {
      const n = g.createRadialGradient(x, y, 0, x, y, r); n.addColorStop(0, c); n.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = n; g.fillRect(0, 0, 1024, 1024);
    }
    for (let i = 0; i < 900; i++) { const a = 0.25 + rr() * 0.75; g.fillStyle = "rgba(255,255,255," + a + ")"; const t = rr() < 0.06 ? 3 : rr() < 0.3 ? 2 : 1; g.fillRect(rr() * 1024, rr() * 1024, t, t); }
  });
  // galáxia espiral (sprite)
  const gal = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, map: mkTex(512, 512, (g) => {
    const cx = 256, cy = 256;
    const core = g.createRadialGradient(cx, cy, 0, cx, cy, 70); core.addColorStop(0, "rgba(255,245,220,1)"); core.addColorStop(0.4, "rgba(255,200,150,0.7)"); core.addColorStop(1, "rgba(255,150,200,0)");
    g.fillStyle = core; g.fillRect(0, 0, 512, 512);
    for (let arm = 0; arm < 2; arm++) for (let i = 0; i < 2600; i++) {
      const t = rr() * 3.6, ang = arm * Math.PI + t * 1.9, rad = 18 + t * 62;
      const x = cx + Math.cos(ang) * rad + (rr() - 0.5) * 26, y = cy + Math.sin(ang) * rad * 0.55 + (rr() - 0.5) * 16;
      const k = t / 3.6; g.fillStyle = k < 0.4 ? "rgba(255,210,170,0.55)" : (rr() < 0.5 ? "rgba(255,130,210,0.45)" : "rgba(140,170,255,0.5)");
      g.fillRect(x, y, rr() < 0.1 ? 2.5 : 1.5, rr() < 0.1 ? 2.5 : 1.5);
    }
  }) }));
  gal.scale.set(3.6, 3.6, 1); gal.material.rotation = -0.35; gal.position.set(2.1, 3.7, -5); cosmos.add(gal);
  // Terra voxel
  const terra = new kit.Batch({ radius: 0.02 });
  for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) for (let z = -5; z <= 5; z++) {
    const d = Math.hypot(x, y, z); if (d > 5.2 || d < 4.2) continue;
    const n = Math.sin(x * 1.3 + z * 0.7) + Math.cos(y * 1.1 - x * 0.5);
    const cor = Math.abs(y) >= 5 ? 0xffffff : n > 0.8 ? 0x4caf50 : n > 0.55 ? 0x8bc34a : (rr() < 0.08 ? 0xffffff : 0x2f6fe0);
    terra.add(x * 0.1, y * 0.1, z * 0.1, 0.1, 0.1, 0.1, cor);
  }
  const T = terra.build(); window.__T = T; T.position.set(-2.0, 3.55, -4.6); T.rotation.set(0.4, 0.9, 0.1); cosmos.add(T);
  // planeta com anel (laranja)
  const pl = new kit.Batch({ radius: 0.02 });
  for (let x = -4; x <= 4; x++) for (let y = -4; y <= 4; y++) for (let z = -4; z <= 4; z++) {
    const d = Math.hypot(x, y, z); if (d > 4.2 || d < 3.2) continue;
    pl.add(x * 0.09, y * 0.09, z * 0.09, 0.09, 0.09, 0.09, [0xf0a04b, 0xe07a3a, 0xf5c26b][(y + 9) % 3]);
  }
  const P = pl.build(); window.__P = P; P.position.set(2.6, 2.1, -4.2); cosmos.add(P); window.__G = gal;
  const anel = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.045, 6, 48), new THREE.MeshStandardMaterial({ color: 0xffe0a0, roughness: 0.5, emissive: 0x332200 }));
  anel.rotation.set(1.2, 0.25, 0.3); window.__A = anel; cosmos.add(anel);
  // rochas voxel flutuando
  const rochas = new kit.Batch({ radius: 0.03 });
  for (const [x, y, z, s] of [[-2.3, 1.2, -2.5, 0.28], [-1.9, 0.75, -1.6, 0.18], [2.0, 1.1, -2.2, 0.24], [1.55, 0.55, -1.2, 0.16], [-1.4, 2.6, -3.5, 0.14], [1.2, 3.3, -3.8, 0.12], [-2.7, 2.2, -3.2, 0.2], [2.6, 3.0, -3.0, 0.15]])
    for (let k = 0; k < 4; k++) rochas.add(x + (rr() - 0.5) * s, y + (rr() - 0.5) * s, z + (rr() - 0.5) * s, s, s, s, [0x7a5a8a, 0x5a4a7a, 0x8a6a5a][k % 3], rr() * 2);
  cosmos.add(rochas.build());
  cosmos.add(new THREE.HemisphereLight(0xe8dcff, 0x2a2350, 1.3));
  const key = new THREE.DirectionalLight(0xfff0dc, 2.4); key.position.set(-3, 4, 6); cosmos.add(key);
  const aro = new THREE.DirectionalLight(0xff9ad8, 1.6); aro.position.set(4, 3, -5); cosmos.add(aro);
  const aro2 = new THREE.DirectionalLight(0x7fd8ff, 1.2); aro2.position.set(-5, 2, -4); cosmos.add(aro2);
}
const mC = Miguel.construir(THREE, kit, { ancoras: {} });
mC.root.position.set(0, 0.62, -0.42);
cosmos.add(mC.root);
[
  ["10-perfil2-a", "atento", { yaw: 0.12, pitch: -0.22 }, V(-3.7, 2.35, 2.4), V(0.5, 2.42, -0.3), 36],
  ["10-perfil2-b", "pensativo", { yaw: 0.15, pitch: -0.25 }, V(-4.0, 2.3, 1.6), V(0.5, 2.42, -0.35), 36],
  ["10-perfil2-c", "neutro", { yaw: 0.2, pitch: -0.3 }, V(-3.4, 2.2, 3.0), V(0.5, 2.42, -0.3), 36],
].forEach(([n, e, o, pos, alvo, fov]) => {
  window.TOMADAS[n] = () => {
    mC.atualizar(2, { e: expressao(e), g: gesto("repouso"), olhar: o });
    olhar(pos, alvo, fov, 1080, 1080);
    // objetos do céu posicionados na tela (x,y de -1 a 1) a uma distância da câmera
    cam.updateMatrixWorld();
    const naTela = (obj, x, y, d) => { const q = new THREE.Vector3(x, y, 0.5).unproject(cam).sub(cam.position).normalize(); obj.position.copy(cam.position).addScaledVector(q, d); };
    naTela(window.__T, 0.62, -0.38, 10); naTela(window.__G, 0.45, 0.5, 11); naTela(window.__P, 0.8, 0.08, 12); window.__A.position.copy(window.__P.position);
    compor(cosmos, 1080, 1080, 1.0).render();
  };
});
// thumb do vídeo 1: Miguel na ilha com uma ampulheta dourada quase no fim (o "último segundo")
{
  const amp = new THREE.Group();
  const madeira = 0x6b3f22, vidro = new THREE.MeshPhysicalMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0, depthWrite: false });
  for (const y of [0, 1.25]) { const b = kit.box(0.78, 0.12, 0.78, madeira, { radius: 0.03 }); b.position.y = y; amp.add(b); }
  for (const [x, z] of [[-0.32, -0.32], [0.32, -0.32], [-0.32, 0.32], [0.32, 0.32]]) { const p = kit.box(0.07, 1.25, 0.07, 0x8a5a30, { radius: 0.02 }); p.position.set(x, 0.62, z); amp.add(p); }
  for (let i = 0; i < 10; i++) {
    const t = i / 9, w = 0.12 + Math.abs(t - 0.5) * 0.9;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.11, w), vidro); m.position.y = 0.12 + t * 1.0; amp.add(m);
  }
  const areia = new kit.Batch({ radius: 0.01, emissive: 0x6a4a10 });
  for (let i = 0; i < 4; i++) { const w = 0.5 - i * 0.11; areia.add(0, 0.12 + i * 0.07, 0, w, 0.07, w, 0xf2c14a); }   // embaixo: quase tudo
  areia.add(0, 1.08, 0, 0.12, 0.05, 0.12, 0xf2c14a);                                                                   // em cima: só um restinho
  areia.add(0, 0.75, 0, 0.025, 0.4, 0.025, 0xffd56a);                                                                  // fio caindo
  amp.add(areia.build());
  const luzA = new THREE.PointLight(0xffb850, 2.2, 3.5, 1.5); luzA.position.set(0, 0.6, 0.4); amp.add(luzA);
  amp.scale.setScalar(0.42); amp.position.set(-1.2, 1.3, 0.55); amp.rotation.y = 0.5; amp.visible = false;
  ilha.scene.add(amp);
  window.__amp = amp;
}
[["11-thumb-ep1-a", "espanto", { yaw: -0.55, pitch: 0.3 }], ["11-thumb-ep1-b", "preocupacao", { yaw: -0.55, pitch: 0.28 }]].forEach(([n, e, o]) => {
  window.TOMADAS[n] = () => {
    window.__amp.visible = true;
    ilha.cena.atualizar(2, {}); ilha.m.atualizar(2, { e: expressao(e), g: gesto("repouso"), olhar: { ...o, ex: -0.035, ey: -0.035 }, piscada: 0 });
    olhar(V(-1.8, 1.75, 4.1), V(-0.5, 2.62, -0.2), 46, 1080, 1920); compor(ilha.scene, 1080, 1920, 1.0).render();
    window.__amp.visible = false;
  };
});
// thumb do vídeo 5: Miguel (sem livros) olhando o céu, procurando Deus; um "?" de estrelas no céu
{
  const ilhaSL = (() => { const scene = new THREE.Scene(); const cena = Ilha.construir(THREE, kit, { semLivros: true }); scene.add(cena.root);
    const m = Miguel.construir(THREE, kit, cena); m.root.position.fromArray(cena.lugares.principal.pos); m.root.rotation.y = cena.lugares.principal.rotY || 0; scene.add(m.root); return { scene, cena, m }; })();
  const Q = [".###.", "#...#", "....#", "...#.", "..#..", ".....", "..#.."];
  const est = new kit.Batch({ radius: 0.05, emissive: 0xffd36a, emissiveIntensity: 1.6 });
  Q.forEach((l, y) => [...l].forEach((c, x) => { if (c === "#") est.cube((x - 2) * 0.62, (6 - y) * 0.62, 0, 0.42, 0xffe69a); }));
  const q = new THREE.Group(); q.add(est.build());
  const brilhoQ = new THREE.PointLight(0xffd070, 6, 14, 1.2); brilhoQ.position.set(0, 2, 1.5); q.add(brilhoQ);
  q.visible = false; ilhaSL.scene.add(q);
  const fillQ = new THREE.PointLight(0xffe2c0, 3.5, 6, 1.5); fillQ.position.set(-1.3, 2.9, 1.6); ilhaSL.scene.add(fillQ);
  [["12-thumb-ep5-a", "curioso", { yaw: -0.5, pitch: 0.42, ex: -0.04, ey: 0.04 }], ["12-thumb-ep5-b", "admirado", { yaw: -0.5, pitch: 0.42, ex: -0.04, ey: 0.04 }]].forEach(([n, e, o]) => {
    window.TOMADAS[n] = () => {
      q.visible = false; // o "?" já está no título
      ilhaSL.cena.atualizar(2, {}); ilhaSL.m.atualizar(2, { e: expressao(e), g: gesto("repouso"), olhar: o, piscada: 0 });
      olhar(V(-2.0, 1.75, 5.1), V(-0.5, 3.35, -0.2), 50, 1080, 1920);
      cam.updateMatrixWorld();
      const d = new THREE.Vector3(-0.5, 0.1, 0.5).unproject(cam).sub(cam.position).normalize();
      q.position.copy(cam.position).addScaledVector(d, 22); q.lookAt(cam.position); q.scale.setScalar(0.62);
      compor(ilhaSL.scene, 1080, 1920, 1.0).render();
    };
  });
}
// thumb do vídeo 2: Miguel triste/chorando olhando para Deus (fato triste: lágrima permitida)
{
  const W2 = (() => { const scene = new THREE.Scene(); const cena = Ilha.construir(THREE, kit, { semLivros: true }); scene.add(cena.root);
    const m = Miguel.construir(THREE, kit, cena); m.root.position.fromArray(cena.lugares.principal.pos); m.root.rotation.y = cena.lugares.principal.rotY || 0; scene.add(m.root); return { scene, cena, m }; })();
  const fill2 = new THREE.PointLight(0xdfe6ff, 3.0, 6, 1.5); fill2.position.set(-1.3, 2.9, 1.6); W2.scene.add(fill2);
  [["14-thumb-ep2-choro", "choro", { yaw: -0.45, pitch: 0.22, ex: -0.04, ey: 0.04 }], ["14-thumb-ep2-triste", "tristeza", { yaw: -0.3, pitch: -0.12, ex: -0.03, ey: -0.03 }]].forEach(([n, e, o]) => {
    window.TOMADAS[n] = () => {
      W2.cena.atualizar(2, {}); W2.m.atualizar(2, { e: expressao(e), g: gesto("repouso"), olhar: o, piscada: 0 });
      olhar(V(-1.45, 1.85, 3.7), V(-0.4, 2.55, -0.2), 46, 1080, 1920);
      compor(W2.scene, 1080, 1920, 1.0).render();
    };
  });
}
// thumb do vídeo 2 (v2): cenário ligado ao título — cemitério ao entardecer, Miguel sentado ao lado do túmulo do Vitor
{
  const scene = new THREE.Scene();
  const root = new THREE.Group(); scene.add(root);
  const { Batch, rng, jitter } = kit;
  const r = rng(77);
  root.add(Cen.ceu(THREE, { topo: 0x4c5a8a, horizonte: 0xf4b48a }));
  scene.fog = new THREE.Fog(0xc9a3a0, 13, 40);
  Cen.luzes(THREE, root, { ceuCor: 0xd8d6f0, chaoCor: 0x5a6a48, hemi: 1.1, solCor: 0xffd2a8, sol: 2.4, pos: [-7, 6, 9], area: 9 });
  root.add(Cen.chao(kit, { de: -14, ate: 14, deZ: -16, ateZ: 8, cor: 0x6f9a4e, semente: 21 }));
  // túmulo do Vitor: lápide com cruz + montinho de terra + flores
  const lap = new Batch({ radius: 0.05 });
  const pedra = 0x9a9aa6;
  for (let x = -3; x <= 3; x++) for (let y = 0; y <= 7; y++) {
    if (y >= 6 && Math.abs(x) === 3) continue; if (y === 7 && Math.abs(x) === 2) continue;
    lap.add(x * 0.16, y * 0.16 + 0.08, 0, 0.16, 0.16, 0.22, jitter(pedra, r, 0.05));
  }
  [[0, 2], [0, 3], [0, 4], [0, 5], [-1, 4], [1, 4]].forEach(([x, y]) => lap.add(x * 0.16, y * 0.16 + 0.08, 0.1, 0.12, 0.12, 0.04, 0xe8e2d0));
  for (let z = 1; z <= 7; z++) for (let x = -2; x <= 2; x++) lap.add(x * 0.18, 0.06, z * 0.18, 0.18, 0.12 + (2 - Math.abs(x)) * 0.03, 0.18, jitter(0x6a4a32, r, 0.08));
  const tumulo = new THREE.Group(); tumulo.add(lap.build());
  tumulo.add(Cen.flores(kit, 18, { x0: -0.5, x1: 0.5, z0: 0.15, z1: 0.5, cores: [0xffffff, 0xfff2a0, 0xf6a6c0], semente: 5 }));
  tumulo.position.set(-1.35, 0, -0.55); tumulo.rotation.y = 0.35; root.add(tumulo);
  // outras lápides ao fundo
  const fundo = new Batch({ radius: 0.05 });
  for (let i = 0; i < 16; i++) {
    const x = -9 + (i % 8) * 2.4 + r() * 0.6, z = -4 - Math.floor(i / 8) * 3 - r() * 0.8;
    if (Math.abs(x + 1.3) < 1.2 && z > -4.5) continue;
    const h = 0.7 + r() * 0.5, c = jitter(0x8e8e9c, r, 0.08);
    if (i % 3 === 0) { fundo.add(x, 0.6, z, 0.18, 1.2, 0.18, c); fundo.add(x, 0.85, z, 0.6, 0.16, 0.16, c); }
    else fundo.add(x, h / 2, z, 0.7, h, 0.2, c);
  }
  root.add(fundo.build());
  root.add(Cen.arvore(kit, 4.5, -6, { esc: 1.4, folhas: [0x6f8a4a, 0x7a9450, 0x5f7a40], semente: 9 }));
  root.add(Cen.arvore(kit, -8, -9, { esc: 1.6, folhas: [0x6f8a4a, 0x7a9450, 0x5f7a40], semente: 4 }));
  // cerquinha ao fundo
  const cerca = new Batch({ radius: 0.02 });
  for (let x = -12; x <= 12; x += 0.6) cerca.add(x, 0.55, -11, 0.08, 1.1, 0.08, 0x3a3440);
  cerca.add(0, 0.95, -11, 24, 0.08, 0.08, 0x3a3440); cerca.add(0, 0.35, -11, 24, 0.08, 0.08, 0x3a3440);
  root.add(cerca.build());
  // raio de luz suave vindo do céu (esperança) atrás do túmulo
  const raio = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 1.3, 14, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0d0, transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  raio.position.set(-1.6, 7, -1.5); raio.rotation.z = -0.25; root.add(raio);
  const fill = new THREE.PointLight(0xffe2c8, 3.5, 6, 1.5); fill.position.set(-1.6, 2.4, 2.2); root.add(fill);
  const m = Miguel.construir(THREE, kit, { ancoras: {}, lugares: {} });
  m.root.position.set(0, 0.05, 0); m.root.rotation.y = -0.25; root.add(m.root);
  [["15-thumb-ep2-cemiterio", "choro", { yaw: -0.55, pitch: -0.05, ex: -0.04, ey: -0.02 }], ["15-thumb-ep2-cemiterio-triste", "tristeza", { yaw: -0.55, pitch: -0.12, ex: -0.04, ey: -0.03 }]].forEach(([n, e, o]) => {
    window.TOMADAS[n] = () => {
      m.atualizar(2, { e: expressao(e), g: gesto("repouso"), olhar: o, piscada: 0 });
      olhar(V(-2.3, 2.0, 5.4), V(-0.5, 1.55, -0.4), 50, 1080, 1920);
      compor(scene, 1080, 1920, 1.0).render();
    };
  });
}
// thumb do vídeo 5 (v2): Jesus descendo do céu, de branco com a faixa vermelha, o rosto tampado por luz branca
{
  const W5 = (() => { const scene = new THREE.Scene(); const cena = Ilha.construir(THREE, kit, { semLivros: true }); scene.add(cena.root);
    const m = Miguel.construir(THREE, kit, cena); m.root.position.fromArray(cena.lugares.principal.pos); m.root.rotation.y = cena.lugares.principal.rotY || 0; scene.add(m.root); return { scene, cena, m }; })();
  const J = criar(THREE, kit, "jesus");
  const grupo = new THREE.Group(); grupo.add(J.root); W5.scene.add(grupo);
  // nuvens voxel sob os pés
  const nuv = new kit.Batch({ radius: 0.15, emissive: 0xffffff, emissiveIntensity: 0.25 });
  for (let i = 0; i < 16; i++) { const a = i * 2.39, r = 0.4 + (i % 5) * 0.28; nuv.add(Math.cos(a) * r * 1.3, -0.2 + (i % 3) * 0.14, Math.sin(a) * r * 0.5, 0.6, 0.42, 0.55, 0xffffff); }
  grupo.add(nuv.build());
  const cv = document.createElement("canvas"); cv.width = cv.height = 256;
  const g2 = cv.getContext("2d"); const gr = g2.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.42, "rgba(255,255,255,1)"); gr.addColorStop(0.62, "rgba(255,250,235,0.75)"); gr.addColorStop(1, "rgba(255,240,210,0)");
  g2.fillStyle = gr; g2.fillRect(0, 0, 256, 256);
  const luzRosto = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthTest: false, depthWrite: false, toneMapped: false }));
  luzRosto.renderOrder = 999; W5.scene.add(luzRosto);
  const aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: luzRosto.material.map, transparent: true, opacity: 0.35, depthWrite: false, toneMapped: false }));
  W5.scene.add(aura);
  const luzJ = new THREE.PointLight(0xfff4e0, 8, 10, 1.3); grupo.add(luzJ); luzJ.position.set(0, 2, 1.5);
  W5.scene.add(window.__X = new THREE.Group());
  [["13-thumb-ep5-jesus", false], ["13-thumb-ep5-jesus-x", true]].forEach(([n, comX]) => {
    window.TOMADAS[n] = () => {
      W5.cena.atualizar(2, {}); W5.m.atualizar(2, { e: expressao("admirado"), g: gesto("repouso"), olhar: { yaw: -0.5, pitch: 0.42, ex: -0.04, ey: 0.04 }, piscada: 0 });
      olhar(V(-2.3, 1.6, 6.2), V(-0.7, 3.9, -0.2), 54, 1080, 1920);
      cam.updateMatrixWorld();
      const d = new THREE.Vector3(-0.1, -0.05, 0.5).unproject(cam).sub(cam.position).normalize();
      grupo.position.copy(cam.position).addScaledVector(d, 13);
      grupo.lookAt(cam.position.x, grupo.position.y, cam.position.z);
      grupo.scale.setScalar(0.9);
      J.pose(1, { bracos: { lx: -0.3, lz: 0.9, le: 0, rx: -0.3, rz: -0.9, re: 0 }, cabeca: { pitch: 0.15 }, expr: { smile: 0.5 } });
      grupo.updateMatrixWorld(true);
      const hp = new THREE.Vector3(); J.cabeca.getWorldPosition(hp);
      const paraCam = cam.position.clone().sub(hp).normalize();
      luzRosto.position.copy(hp).add(new THREE.Vector3(0, 0.55, 0)).addScaledVector(paraCam, 0.9); luzRosto.scale.setScalar(2.7);
      aura.position.copy(grupo.position).add(new THREE.Vector3(0, 2.0, 0)).addScaledVector(paraCam, -1.5); aura.scale.setScalar(9);
      compor(W5.scene, 1080, 1920, 1.0).render();
    };
  });
}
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
// thumb do vídeo 8 ("I did it again"): Miguel envergonhado, cabisbaixo, na ilha à noite; espaço no topo para o título
{
  const W8 = (() => { const scene = new THREE.Scene(); const cena = Ilha.construir(THREE, kit, { semLivros: true }); scene.add(cena.root);
    const m = Miguel.construir(THREE, kit, cena); m.root.position.fromArray(cena.lugares.principal.pos); m.root.rotation.y = cena.lugares.principal.rotY || 0; scene.add(m.root); return { scene, cena, m }; })();
  const fill8 = new THREE.PointLight(0xffe2c0, 3.2, 6, 1.5); fill8.position.set(-1.3, 2.9, 1.8); W8.scene.add(fill8);
  [["16-thumb-ep8-vergonha", "vergonha", { yaw: -0.25, pitch: 0.3, ex: -0.03, ey: -0.04 }], ["16-thumb-ep8-triste", "tristeza", { yaw: -0.3, pitch: 0.22, ex: -0.03, ey: -0.04 }]].forEach(([n, e, o]) => {
    window.TOMADAS[n] = () => {
      W8.cena.atualizar(2, {}); W8.m.atualizar(2, { e: expressao(e), g: gesto("repouso"), olhar: o, piscada: 0 });
      olhar(V(-1.7, 3.0, 4.6), V(-0.35, 2.75, -0.2), 50, 1080, 1920);
      compor(W8.scene, 1080, 1920, 1.0).render();
    };
  });
}
// thumb do vídeo 8 (v2): o Miguel sentado num balde virado no meio do chiqueiro do filho pródigo, roupa com lama,
// porcos em volta (um cheirando o tênis dele), envergonhado — "caí de novo no mesmo lugar"
{
  const CQ = montarChiqueiro(THREE, kit);
  const sc = new THREE.Scene(); sc.add(CQ.root);
  const m = Miguel.construir(THREE, kit); m.root.position.set(0.6, 0.62, 2.2); m.root.rotation.y = -0.15; sc.add(m.root);
  const balde = kit.box(0.9, 0.62, 0.8, 0x6a6a72, { radius: 0.1 }); balde.position.set(0.6, 0.31, 2.1); sc.add(balde);
  const lama = new kit.Batch({ radius: 0.04 });
  [[0.28, 0.9, 0.5], [-0.3, 1.2, 0.48], [0.32, 1.35, 0.5], [-0.15, 0.72, 0.5]].forEach(([x, y, z]) => lama.add(x, y, z, 0.26, 0.2, 0.06, 0x5a4026));
  const lm = lama.build(); lm.position.copy(m.root.position).add(new THREE.Vector3(0, -0.62, 0)); lm.rotation.y = m.root.rotation.y; sc.add(lm);
  // porquinhos extras perto dele
  const porco = (x, z, ry, s = 1) => { const g = new THREE.Group();
    const c = kit.box(1.3 * s, 0.8 * s, 0.85 * s, 0xf0a0a8, { radius: 0.2 }); c.position.y = 0.6 * s; g.add(c);
    const h = kit.box(0.6 * s, 0.55 * s, 0.6 * s, 0xf0a0a8, { radius: 0.15 }); h.position.set(0.85 * s, 0.7 * s, 0); g.add(h);
    const f = kit.box(0.15 * s, 0.25 * s, 0.32 * s, 0xe07a8a, { radius: 0.05 }); f.position.set(1.18 * s, 0.62 * s, 0); g.add(f);
    for (const k of [-1, 1]) { const o = kit.box(0.12 * s, 0.18 * s, 0.15 * s, 0xe07a8a, { radius: 0.03 }); o.position.set(0.8 * s, 1.05 * s, k * 0.22 * s); g.add(o);
      const olho = kit.box(0.08 * s, 0.1 * s, 0.04 * s, 0x1a1414); olho.position.set(1.13 * s, 0.85 * s, k * 0.16 * s); g.add(olho); }
    for (const [px, pz] of [[0.4, 0.3], [0.4, -0.3], [-0.4, 0.3], [-0.4, -0.3]]) { const p = kit.box(0.18 * s, 0.35 * s, 0.18 * s, 0xe08a94, { radius: 0.04 }); p.position.set(px * s, 0.17 * s, pz * s); g.add(p); }
    g.position.set(x, 0, z); g.rotation.y = ry; sc.add(g); return g; };
  porco(3.0, 3.3, Math.PI * 0.9, 0.85);   // cheirando o tênis
  porco(-1.4, 2.0, -0.4, 0.95);
  const fill = new THREE.PointLight(0xffe6c8, 3.5, 7, 1.4); fill.position.set(-0.6, 3.2, 4.6); sc.add(fill);
  [["17-thumb-ep8-chiqueiro-vergonha", "vergonha", { yaw: -0.2, pitch: 0.12, ex: -0.03, ey: -0.02 }], ["17-thumb-ep8-chiqueiro-triste", "tristeza", { yaw: -0.25, pitch: 0.05, ex: -0.03, ey: -0.01 }]].forEach(([n, e, o]) => {
    window.TOMADAS[n] = () => {
      CQ.atualizar(1.3); m.atualizar(2, { e: expressao(e), g: gesto("repouso"), olhar: o, piscada: 0 });
      olhar(V(-1.0, 3.3, 8.4), V(0.5, 2.75, 2.0), 52, 1080, 1920);
      compor(sc, 1080, 1920, 1.0).render();
    };
  });
}
// thumb do vídeo 13 ("Why is it so hard to love myself?"): o Miguel no quarto, sentado diante do espelho,
// triste olhando o próprio reflexo. Tomada A: por cima do ombro (o rosto no espelho); B: de lado (rosto de verdade + reflexo)
{
  const E13 = construirEspelho(THREE, kit);
  const sc = new THREE.Scene(); sc.add(E13.root);
  const m = Miguel.construir(THREE, kit); m.root.position.set(0, 0.62, -1.8); m.root.rotation.y = Math.PI; sc.add(m.root);
  const fill = new THREE.PointLight(0xffe2c0, 2.6, 6, 1.5); fill.position.set(0.2, 2.6, -3.3); sc.add(fill);
  const tomadas = [
    ["18-thumb-ep13-reflexo", "tristeza", { yaw: 0.05, pitch: 0.06, ex: 0, ey: -0.02 }, [2.2, 2.35, 0.6], [0.05, 1.75, -6.12], 40],
    ["18-thumb-ep13-reflexo2", "tristeza", { yaw: 0.05, pitch: 0.06, ex: 0, ey: -0.02 }, [2.9, 2.5, 1.6], [-0.1, 2.25, -6.12], 46],
    ["18-thumb-ep13-reflexo3", "preocupacao", { yaw: 0.05, pitch: 0.06, ex: 0, ey: -0.02 }, [2.2, 2.35, 0.6], [0.05, 2.35, -6.12], 44],
  ];
  tomadas.forEach(([n, e, o, cam, alvo, fov]) => {
    window.TOMADAS[n] = () => {
      E13.atualizar(1, {}); m.atualizar(2, { e: expressao(e), g: gesto("repouso"), olhar: o, piscada: 0 });
      olhar(V(...cam), V(...alvo), fov, 1080, 1920);
      compor(sc, 1080, 1920, 1.05).render();
    };
  });
}
// thumb do vídeo 3 ("Is God a little selfish?"): Miguel na ilha à noite, desconfiado, olhando para cima (para Deus)
{
  const W3 = (() => { const scene = new THREE.Scene(); const cena = Ilha.construir(THREE, kit, { semLivros: true }); scene.add(cena.root);
    const m = Miguel.construir(THREE, kit, cena); m.root.position.fromArray(cena.lugares.principal.pos); m.root.rotation.y = cena.lugares.principal.rotY || 0; scene.add(m.root); return { scene, cena, m }; })();
  const fill3 = new THREE.PointLight(0xffe2c0, 3.2, 6, 1.5); fill3.position.set(-1.3, 2.9, 1.8); W3.scene.add(fill3);
  [["19-thumb-ep3-desconfiado", "desconfiado", { yaw: -0.5, pitch: 0.38, ex: -0.04, ey: 0.04 }], ["19-thumb-ep3-ironico", "ironico", { yaw: -0.5, pitch: 0.38, ex: -0.04, ey: 0.04 }], ["19-thumb-ep3-duvida", "duvida", { yaw: -0.5, pitch: 0.38, ex: -0.04, ey: 0.04 }]].forEach(([n, e, o]) => {
    window.TOMADAS[n] = () => {
      W3.cena.atualizar(2, {}); W3.m.atualizar(2, { e: expressao(e), g: gesto("repouso"), olhar: o, piscada: 0 });
      olhar(V(-1.8, 2.0, 3.9), V(-0.3, 2.35, -0.2), 46, 1080, 1920);
      compor(W3.scene, 1080, 1920, 1.0).render();
    };
  });
}
// thumb do vídeo 7 ("Does God love bad people?"): no pátio da escola, o James (boné vermelho) rindo e apontando,
// o Miguel triste no banco com o lanche derrubado no chão
{
  const EJ = construirEscolaJames(THREE, kit);
  const sc = new THREE.Scene(); sc.add(EJ.root);
  const m = Miguel.construir(THREE, kit); sc.add(m.root);
  const fill = new THREE.PointLight(0xffe6c8, 2.2, 7, 1.4); fill.position.set(0.2, 3.0, 2.6); sc.add(fill);
  const tomadas = [
    ["20-thumb-ep7-a", "tristeza", [0.9, 2.1, 6.4], [0.25, 2.55, -0.6], 44],
    ["20-thumb-ep7-b", "tristeza", [-1.6, 2.1, 6.0], [0.35, 2.5, -0.6], 44],
  ];
  tomadas.forEach(([n, e, cam, alvo, fov]) => {
    window.TOMADAS[n] = () => {
      EJ.planos({}, 4, 0);
      const r = EJ.atualizar(0.47 * 4, { inicio: 0 }).miguel;
      m.root.position.copy(r.pos); m.root.rotation.set(0, 0.35, 0);
      m.atualizar(2, { e: expressao(e), g: gesto("repouso"), olhar: { yaw: 0.25, pitch: -0.12, ex: 0.02, ey: -0.03 }, piscada: 0 });
      // James virado 3/4 para a câmera, ainda rindo e apontando
      const J = EJ.root.children.find((o) => o.position.x > 0.8 && o.position.x < 1.2 && Math.abs(o.position.z - 0.2) < 0.1);
      if (J) J.rotation.y = -0.75;
      olhar(V(...cam), V(...alvo), fov, 1080, 1920);
      compor(sc, 1080, 1920, 1.0).render();
    };
  });
}
// thumb "A selfish God?": Miguel de braços cruzados na ilha e Jesus ao lado dele, de médico (jaleco), sorrindo
{
  const scene = new THREE.Scene(); const cena = Ilha.construir(THREE, kit, { semLivros: true }); scene.add(cena.root);
  const m = Miguel.construir(THREE, kit, cena); m.root.position.fromArray(cena.lugares.principal.pos); scene.add(m.root);
  const jm = criar(THREE, kit, "jesusMedico"); scene.add(jm.root);
  const fillJ = new THREE.PointLight(0xffe2c0, 3.0, 7, 1.5); fillJ.position.set(-0.6, 3.2, 2.6); scene.add(fillJ);
  [["21-thumb-selfish-a", "desconfiado", [-0.6, 2.6, 7.8], [0.6, 3.35, -0.2], 50], ["21-thumb-selfish-b", "duvida", [-0.6, 2.6, 7.8], [0.6, 3.35, -0.2], 50]].forEach(([n, e, cam, alvo, fov]) => {
    window.TOMADAS[n] = () => {
      cena.atualizar(2, {});
      m.atualizar(2, { e: expressao(e), g: gesto("cruzados"), olhar: { yaw: -0.35, pitch: 0.05, ex: -0.03, ey: 0 }, piscada: 0 });
      jm.root.position.set(1.2, 0, -0.15); jm.root.rotation.y = -0.45;
      jm.pose(2, { bracos: { lx: -0.15, lz: 0.12, le: 0, rx: -0.15, rz: -0.12, re: 0 }, cabeca: { yaw: -0.25, pitch: -0.15 }, expr: { smile: 0.7 } });
      olhar(V(...cam), V(...alvo), fov, 1080, 1920);
      compor(scene, 1080, 1920, 1.0).render();
    };
  });
}
// thumb "A selfish God?" (v2, no hospital): Miguel sentado de braços cruzados numa cadeira, Jesus de médico
// em pé ao lado dele; ao fundo a menina doente na cama (o Médico que cura)
{
  const H = construirHospital(THREE, kit);
  const sc = new THREE.Scene(); sc.add(H.root);
  const m = Miguel.construir(THREE, kit); sc.add(m.root);
  const jm = criar(THREE, kit, "jesusMedico"); sc.add(jm.root);
  const cad = new kit.Batch({ radius: 0.05 });
  cad.add(0, 0.31, 0, 1.0, 0.12, 0.9, 0x4a7ab8); cad.add(0, 0.9, -0.42, 1.0, 1.2, 0.12, 0x4a7ab8);
  for (const [x, z] of [[-0.42, -0.38], [0.42, -0.38], [-0.42, 0.38], [0.42, 0.38]]) cad.add(x, 0.13, z, 0.1, 0.26, 0.1, 0x6a6a72);
  const cadeira = cad.build(); sc.add(cadeira);
  const fill = new THREE.PointLight(0xffe8d0, 2.0, 8, 1.4); fill.position.set(0.8, 3.2, 3.4); sc.add(fill);
  [["22-thumb-selfish-hosp-a", "desconfiado", [0.2, 3.6, 9.8], [0.1, 2.7, -0.8], 52], ["22-thumb-selfish-hosp-b", "desconfiado", [2.8, 3.6, 9.4], [0.1, 2.7, -0.8], 52]].forEach(([n, e, cam, alvo, fov]) => {
    window.TOMADAS[n] = () => {
      H.atualizar(1, { inicio: 0 });
      // só a menina fica (na cama); os outros personagens da cena saem
      H.root.children.forEach((o) => { const p = o.position; if (o.type === "Group" && ((Math.abs(p.x - 0.9) < 0.05 && Math.abs(p.z + 0.9) < 0.05) || Math.abs(p.x - 2.4) < 0.05 || Math.abs(p.x + 3.4) < 0.05 || Math.abs(p.x + 4.3) < 0.05)) o.visible = false; });
      H.root.children.forEach((o) => { if (o.geometry && o.geometry.parameters && Math.abs((o.geometry.parameters.height || 0) - 0.55) < 0.01) o.visible = false; });
      cadeira.position.set(0.05, 0, 1.0); cadeira.rotation.y = 0.2;
      m.root.position.set(0.05, 0.62 - 0.25, 1.0); m.root.rotation.y = 0.2;
      m.atualizar(2, { e: expressao(e), g: gesto("cruzados"), olhar: { yaw: 0.45, pitch: 0.2, ex: 0.04, ey: 0.02 }, piscada: 0 });
      jm.root.position.set(1.55, 0, 0.65); jm.root.rotation.y = -0.55;
      jm.pose(2, { bracos: { lx: -0.15, lz: 0.12, le: 0, rx: -0.15, rz: -0.12, re: 0 }, cabeca: { yaw: -0.2, pitch: -0.2 }, expr: { smile: 0.75 } });
      olhar(V(...cam), V(...alvo), fov, 1080, 1920);
      compor(sc, 1080, 1920, 1.0).render();
    };
  });
}
// thumb "A selfish God?" (v3, composição da imagem aprovada): plano próximo no hospital; Miguel na frente
// de braços cruzados olhando de lado, desconfiado; Jesus de médico logo atrás, mão no ombro dele e a outra aberta
{
  const H = construirHospital(THREE, kit);
  const sc = new THREE.Scene(); sc.add(H.root);
  const m = Miguel.construir(THREE, kit); sc.add(m.root);
  const jm = criar(THREE, kit, "jesusMedico"); sc.add(jm.root);
  // estetoscópio (tubo escuro em volta do pescoço + campânula prateada)
  const est = new THREE.Group();
  const tubo = kit.box(0.08, 0.9, 0.08, 0x2a2a30, { radius: 0.03 });
  const tubo2 = tubo.clone();
  tubo.position.set(-0.28, -0.35, 0.18); tubo2.position.set(0.28, -0.35, 0.18);
  const camp = kit.box(0.22, 0.22, 0.08, 0xc8ccd4, { radius: 0.06 }); camp.position.set(0.28, -0.85, 0.22);
  est.add(tubo, tubo2, camp); sc.add(est);
  const fill = new THREE.PointLight(0xffe8d0, 2.4, 8, 1.4); fill.position.set(0.4, 3.4, 3.6); sc.add(fill);
  const T3 = [
    ["23-thumb-selfish-close-a", [0.7, 2.75, 8.6], [0.5, 3.05, 0.5], 42],
    ["23-thumb-selfish-close-b", [-0.6, 2.75, 8.4], [0.55, 3.05, 0.5], 42],
  ];
  T3.forEach(([n, cam, alvo, fov]) => {
    window.TOMADAS[n] = () => {
      H.atualizar(1, { inicio: 0 });
      H.root.children.forEach((o) => { const p = o.position; if (o.type === "Group" && ((Math.abs(p.x - 0.9) < 0.05 && Math.abs(p.z + 0.9) < 0.05) || Math.abs(p.x - 2.4) < 0.05 || Math.abs(p.x + 3.4) < 0.05 || Math.abs(p.x + 4.3) < 0.05)) o.visible = false; });
      H.root.children.forEach((o) => { if (o.geometry && o.geometry.parameters && Math.abs((o.geometry.parameters.height || 0) - 0.55) < 0.01) o.visible = false; });
      m.root.position.set(0.0, 0.62 - 0.25, 1.3); m.root.rotation.y = 0.0;
      m.atualizar(2, { e: expressao("desconfiado"), g: gesto("cruzados"), olhar: { yaw: 0.32, pitch: 0.08, ex: 0.1, ey: 0.02 }, piscada: 0 });
      jm.root.position.set(1.0, 0, 0.6); jm.root.rotation.y = -0.35;
      // braço direito dele (lado do Miguel) no ombro do Miguel; o esquerdo aberto, palma para cima
      jm.pose(2, { bracos: { rx: -0.75, rz: -0.55, re: 0.35, lx: -1.15, lz: 0.45, le: 0.4 }, cabeca: { yaw: -0.3, pitch: -0.18 }, expr: { smile: 0.8 } });
      jm.root.updateMatrixWorld(true);
      // estetoscópio acompanha o peito de Jesus
      est.position.set(jm.root.position.x, 3.05, jm.root.position.z); est.rotation.y = jm.root.rotation.y;
      olhar(V(...cam), V(...alvo), fov, 1080, 1920);
      compor(sc, 1080, 1920, 1.0).render();
    };
  });
}
// thumb "A selfish God?" (v4): plano fechado, luz quente de cinema + recorte, sem a menina e sem céu
{
  const H = construirHospital(THREE, kit);
  const sc = new THREE.Scene(); sc.add(H.root);
  const m = Miguel.construir(THREE, kit); sc.add(m.root);
  const jm = criar(THREE, kit, "jesusMedico"); sc.add(jm.root);
  const key = new THREE.SpotLight(0xffc98a, 7, 16, 0.7, 0.7, 1.2); key.position.set(-2.6, 4.2, 4.2); key.target.position.set(0.5, 2.6, 0.9); sc.add(key, key.target);
  const rim = new THREE.PointLight(0x9fd0ff, 3.5, 6, 1.2); rim.position.set(1.6, 4.4, -1.2); sc.add(rim);
  const fillW = new THREE.PointLight(0xffe0c0, 2.0, 8, 1.4); fillW.position.set(1.8, 2.6, 4.0); sc.add(fillW);
  const T4 = [
    ["24-thumb-selfish-v4-a", [0.35, 2.8, 8.6], [0.4, 2.85, 0.9], 39, "desconfiado"],
    ["24-thumb-selfish-v4-b", [-0.4, 2.85, 8.2], [0.55, 2.95, 0.9], 37, "desconfiado"],
    ["24-thumb-selfish-v4-c", [0.35, 2.8, 8.6], [0.4, 2.85, 0.9], 39, "duvida"],
  ];
  T4.forEach(([n, cam, alvo, fov, e]) => {
    window.TOMADAS[n] = () => {
      H.atualizar(1, { inicio: 0 });
      H.root.children.forEach((o) => { const p = o.position; if (o.type === "Group" && ((Math.abs(p.x - 0.9) < 0.05 && Math.abs(p.z + 0.9) < 0.05) || Math.abs(p.x - 2.4) < 0.05 || Math.abs(p.x + 3.4) < 0.05 || Math.abs(p.x + 4.3) < 0.05 || (Math.abs(p.x + 1.4) < 0.05 && Math.abs(p.z + 2.2) < 0.05))) o.visible = false; });
      H.root.children.forEach((o) => { if (o.geometry && o.geometry.parameters && Math.abs((o.geometry.parameters.height || 0) - 0.55) < 0.01) o.visible = false; });
      m.root.position.set(-0.2, 0.62 - 0.25, 1.4); m.root.rotation.y = 0.05;
      m.atualizar(2, { e: expressao(e), g: gesto("cruzados"), olhar: { yaw: 0.34, pitch: 0.12, ex: 0.1, ey: 0.03 }, piscada: 0 });
      jm.root.position.set(1.25, 0, 0.7); jm.root.rotation.y = -0.3;
      jm.pose(2, { bracos: { rx: -0.6, rz: -0.75, re: 0.5, lx: -1.25, lz: 0.5, le: 0.35 }, cabeca: { yaw: -0.32, pitch: -0.2 }, expr: { smile: 1, aberta: 0.35 } });
      olhar(V(...cam), V(...alvo), fov, 1080, 1920);
      compor(sc, 1080, 1920, 1.0).render();
    };
  });
}
// thumb "A selfish God?" (v5): Jesus sentado ao lado do Miguel, sorrindo para ele, com a mão no ombro dele.
// O braço direito de Jesus é montado à parte (manga do jaleco do ombro dele até a mão no ombro do Miguel).
{
  const H = construirHospital(THREE, kit);
  const sc = new THREE.Scene(); sc.add(H.root);
  const m = Miguel.construir(THREE, kit); sc.add(m.root);
  const jm = criar(THREE, kit, "jesusMedico"); sc.add(jm.root);
  const banco = kit.box(0.9, 0.55, 0.8, 0x6a7a8a, { radius: 0.08 }); sc.add(banco);
  const manga = kit.box(0.3, 1, 0.32, 0xf6f6f6, { radius: 0.07 }); sc.add(manga);
  const mao = kit.box(0.3, 0.22, 0.34, 0xd9a273, { radius: 0.07 }); sc.add(mao);
  const key = new THREE.SpotLight(0xffc98a, 7, 16, 0.7, 0.7, 1.2); key.position.set(-2.6, 4.2, 4.2); key.target.position.set(0.5, 2.6, 0.9); sc.add(key, key.target);
  const rim = new THREE.PointLight(0x9fd0ff, 3.5, 6, 1.2); rim.position.set(1.6, 4.4, -1.2); sc.add(rim);
  const fillW = new THREE.PointLight(0xffe0c0, 2.0, 8, 1.4); fillW.position.set(1.8, 2.6, 4.0); sc.add(fillW);
  const W = new THREE.Vector3(), A = new THREE.Vector3();
  const T5 = [
    ["25-thumb-selfish-v5-a", "desconfiado", -0.3],
    ["25-thumb-selfish-v5-b", "desconfiado", -0.45],
    ["25-thumb-selfish-v5-c", "duvida", -0.3],
  ];
  T5.forEach(([n, e, yawJ]) => {
    window.TOMADAS[n] = () => {
      H.atualizar(1, { inicio: 0 });
      H.root.children.forEach((o) => { const p = o.position; if (o.type === "Group" && ((Math.abs(p.x - 0.9) < 0.05 && Math.abs(p.z + 0.9) < 0.05) || Math.abs(p.x - 2.4) < 0.05 || Math.abs(p.x + 3.4) < 0.05 || Math.abs(p.x + 4.3) < 0.05 || (Math.abs(p.x + 1.4) < 0.05 && Math.abs(p.z + 2.2) < 0.05))) o.visible = false; });
      H.root.children.forEach((o) => { if (o.geometry && o.geometry.parameters && Math.abs((o.geometry.parameters.height || 0) - 0.55) < 0.01 && o !== banco) o.visible = false; });
      m.root.position.set(-0.35, 0.62 - 0.25, 1.4); m.root.rotation.y = 0.05;
      m.atualizar(2, { e: expressao(e), g: gesto("cruzados"), olhar: { yaw: 0.34, pitch: 0.12, ex: 0.1, ey: 0.03 }, piscada: 0 });
      jm.root.position.set(1.15, 0.55, 1.45); jm.root.rotation.y = -0.35; banco.position.set(1.15, 0.27, 1.35);
      jm.pose(2, { sentado: true, bracos: { lx: -1.15, lz: 0.45, le: 0.4, rx: 0, rz: 0, re: 0 }, cabeca: { yaw: yawJ, pitch: -0.22 }, expr: { smile: 1, aberta: 0.3 } });
      sc.updateMatrixWorld(true);
      const dir = jm.bracos.find((b) => b.lado === -1) || jm.bracos[1];
      dir.ombro.visible = false;
      dir.ombro.getWorldPosition(A);
      m.cabeca.getWorldPosition(W);
      const B = new THREE.Vector3(W.x + 0.4, W.y - 0.68, W.z + 0.22);
      const d = B.clone().sub(A); const len = d.length();
      manga.scale.set(0.3, len - 0.12, 0.32); manga.position.copy(A).addScaledVector(d, 0.45);
      manga.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
      mao.position.copy(B).add(new THREE.Vector3(0, 0.08, 0)); mao.quaternion.copy(manga.quaternion);
      console.log(n, "distância do ombro de Jesus ao do Miguel:", len.toFixed(2));
      olhar(V(0.4, 2.7, 8.8), V(0.4, 2.7, 0.9), 39, 1080, 1920);
      compor(sc, 1080, 1920, 1.0).render();
    };
  });
}
// thumb simbólica do vídeo 13 ("Do I have to be perfect to be loved?"): coração de voxel rachado e
// consertado com ouro (kintsugi) flutuando na frente do Miguel, na ilha à noite
{
  const K = (() => { const scene = new THREE.Scene(); const cena = Ilha.construir(THREE, kit, { semLivros: true }); scene.add(cena.root);
    const m = Miguel.construir(THREE, kit, cena); m.root.position.fromArray(cena.lugares.principal.pos); m.root.rotation.y = cena.lugares.principal.rotY || 0; scene.add(m.root); return { scene, cena, m }; })();
  const s = 0.08;
  const verm = new kit.Batch({ radius: 0.02, roughness: 0.6 });
  const ouro = new kit.Batch({ radius: 0.02, roughness: 0.35, emissive: 0xffb020, emissiveIntensity: 1.15 });
  const PIX = ["..XXX...XXX..", ".XXXXX.XXXXX.", "XXXXXXXXXXXXX", "XXXXXXXXXXXXX", "XXXXXXXXXXXXX", ".XXXXXXXXXXX.",
    "..XXXXXXXXX..", "...XXXXXXX...", "....XXXXX....", ".....XXX.....", "......X......"];
  // rachadura em zigue-zague do "v" de cima até a ponta, com dois galhos
  const rach = new Set(["6,1", "6,2", "7,3", "7,4", "6,5", "5,6", "6,7", "7,8", "6,9", "6,10", "8,4", "9,4", "10,3", "4,6", "3,5"]);
  PIX.forEach((linha, r) => [...linha].forEach((ch, c) => {
    if (ch !== "X") return;
    const x = (c - 6) * s, y = (5 - r) * s;
    for (let z = -1; z <= 1; z++) {
      if (rach.has(c + "," + r)) ouro.cube(x, y, z * s * 1.02, s * 1.04, 0xffd257);
      else verm.cube(x, y, z * s, s * 0.98, kit.jitter(0xd8283a, kit.rng(c * 31 + r * 7 + z + 50), 0.06));
    }
  }));
  const coracao = new THREE.Group(); coracao.add(verm.build(), ouro.build());
  K.scene.add(coracao);
  const brilho = new THREE.PointLight(0xffc860, 1.6, 2.6, 1.8); K.scene.add(brilho);
  const fill = new THREE.PointLight(0xffe2c0, 2.4, 6, 1.5); fill.position.set(-1.3, 2.9, 1.8); K.scene.add(fill);
  const W = new THREE.Vector3();
  [["26-thumb-ep13-kintsugi-a", "comovido", -0.42], ["26-thumb-ep13-kintsugi-b", "admirado", -0.42], ["26-thumb-ep13-kintsugi-c", "tristeza", -0.5]].forEach(([n, e, pitch]) => {
    window.TOMADAS[n] = () => {
      K.cena.atualizar(2, {});
      K.m.atualizar(2, { e: expressao(e), g: gesto("repouso"), olhar: { yaw: -0.15, pitch, ex: 0, ey: -0.05 }, piscada: 0 });
      K.scene.updateMatrixWorld(true);
      K.m.cabeca.getWorldPosition(W);
      const ry = K.m.root.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry);
      coracao.position.set(W.x + fx * 1.25 - 0.12, W.y - 0.4, W.z + fz * 1.25);
      coracao.rotation.set(0.05, ry - 0.2, -0.08);
      brilho.position.copy(coracao.position).add(new THREE.Vector3(-fx * 0.45, 0.35, -fz * 0.45));
      const alvo = V(W.x + fx * 0.4 - 0.1, W.y + 0.45, W.z + fz * 0.4);
      olhar(V(W.x + fx * 6.2 - 1.7, W.y + 0.15, W.z + fz * 6.2), alvo, 42, 1080, 1920);
      compor(K.scene, 1080, 1920, 1.0).render();
    };
  });
}
// thumb simbólica do vídeo 13 (v2): museu de arte; o desenho torto de giz de cera do Miguel exposto como
// obra-prima (moldura dourada, holofote, cordão de veludo, placa "MASTERPIECE"); Miguel no banco, admirado
{
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x1b1420);
  const tex = (w, h, fn) => { const c = document.createElement("canvas"); c.width = w; c.height = h; fn(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const tremido = (g, pts, cor, lw) => { g.strokeStyle = cor; g.lineWidth = lw; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); pts.forEach(([x, y], i) => { const jx = x + (Math.sin(i * 7.3) * 4), jy = y + (Math.cos(i * 5.1) * 4); i ? g.lineTo(jx, jy) : g.moveTo(jx, jy); }); g.stroke(); };
  const circ = (cx, cy, r, n = 28) => Array.from({ length: n + 1 }, (_, i) => [cx + Math.cos(i / n * 6.283) * r * (1 + 0.06 * Math.sin(i * 3)), cy + Math.sin(i / n * 6.283) * r]);
  const desenho = tex(600, 760, (g, w, h) => {
    g.fillStyle = "#fbf6e8"; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(120,170,255,.25)"; g.fillRect(0, 0, w, 260);
    g.fillStyle = "#7cc35a"; g.beginPath(); g.moveTo(0, 600); g.quadraticCurveTo(300, 560, 600, 610); g.lineTo(600, 760); g.lineTo(0, 760); g.fill();
    g.fillStyle = "#ffd23a"; g.beginPath(); circ(470, 120, 62).forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill();
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; tremido(g, [[470 + Math.cos(a) * 80, 120 + Math.sin(a) * 80], [470 + Math.cos(a) * 118, 120 + Math.sin(a) * 118]], "#f2a51a", 10); }
    // Miguel de palitinho: cabelo cacheado, moletom amarelo
    g.fillStyle = "#6b3a1c"; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(225 + Math.cos(i * 0.8) * 52, 270 + Math.sin(i * 0.8) * 30 - 20, 26, 0, 6.283); g.fill(); }
    g.fillStyle = "#f1c69a"; g.beginPath(); circ(230, 300, 58).forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill();
    g.fillStyle = "#222"; g.beginPath(); g.arc(210, 292, 8, 0, 6.283); g.arc(252, 290, 8, 0, 6.283); g.fill();
    tremido(g, [[205, 322], [228, 336], [256, 320]], "#c0392b", 7);
    g.fillStyle = "#ffcf2e"; g.beginPath(); g.moveTo(170, 365); g.lineTo(292, 362); g.lineTo(300, 500); g.lineTo(162, 505); g.fill();
    tremido(g, [[170, 380], [105, 300]], "#ffcf2e", 22); tremido(g, [[292, 378], [355, 430]], "#ffcf2e", 22);
    tremido(g, [[195, 505], [185, 600]], "#24346e", 26); tremido(g, [[268, 505], [282, 600]], "#24346e", 26);
    // coração grande e torto na mão
    g.fillStyle = "#e3263b"; g.beginPath(); g.moveTo(395, 470); g.bezierCurveTo(330, 420, 340, 360, 395, 385); g.bezierCurveTo(445, 350, 470, 420, 395, 470); g.fill();
    g.fillStyle = "#2b2b2b"; g.font = "bold 54px 'Comic Sans MS', cursive"; g.fillText("ME", 60, 690); g.fillText("+ GOD", 330, 700);
    tremido(g, [[30, 30], [570, 34]], "rgba(0,0,0,.06)", 3);
  });
  const placa = tex(512, 160, (g, w, h) => { g.fillStyle = "#c9a24a"; g.fillRect(0, 0, w, h); g.strokeStyle = "#7a5a1a"; g.lineWidth = 10; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = "#2a1c06"; g.textAlign = "center"; g.font = "bold 58px Georgia, serif"; g.fillText("MASTERPIECE", w / 2, 78); g.font = "italic 34px Georgia, serif"; g.fillText("Miguel, age 9 · Priceless", w / 2, 126); });
  const quadroGen = (cores) => tex(300, 380, (g, w, h) => { cores.forEach((c, i) => { g.fillStyle = c; g.fillRect((i % 2) * w / 2, Math.floor(i / 2) * h / 3, w / 2, h / 3); }); });
  // sala
  const piso = new kit.Batch({ radius: 0.01, roughness: 0.55 });
  for (let x = -6; x <= 6; x += 0.6) for (let z = -5; z <= 8; z += 1.2) piso.add(x, -0.05, z + (Math.round(x / 0.6) % 2 ? 0.6 : 0), 0.58, 0.1, 1.18, kit.jitter(0x7a4a2a, kit.rng(Math.round(x * 10 + z * 3) + 99), 0.08));
  sc.add(piso.build());
  const parede = (x, y, z, sx, sy, sz, cor) => { const b = kit.box(sx, sy, sz, cor, { radius: 0.02 }); b.position.set(x, y, z); sc.add(b); return b; };
  parede(-3.4, 3, 1, 0.2, 6, 14, 0x5a2232); parede(0, 3, -3.6, 14, 6, 0.2, 0x4a1c2a);
  parede(-3.3, 0.25, 1, 0.12, 0.5, 14, 0x2c0f17);
  const quadro = (x, y, z, ry, w, h, map, moldura = 0xd4a640, emis = 0.0) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; sc.add(g);
    const f = 0.16; [[0, h / 2 + f / 2, w + 2 * f, f], [0, -h / 2 - f / 2, w + 2 * f, f]].forEach(([px, py, sw, sh]) => { const b = kit.box(sw, sh, 0.14, moldura, { radius: 0.03, roughness: 0.3, emissive: 0x3a2400, emissiveIntensity: 0.4 }); b.position.set(px, py, 0); g.add(b); });
    [[-w / 2 - f / 2], [w / 2 + f / 2]].forEach(([px]) => { const b = kit.box(f, h, 0.14, moldura, { radius: 0.03, roughness: 0.3, emissive: 0x3a2400, emissiveIntensity: 0.4 }); b.position.set(px, 0, 0); g.add(b); });
    const tela = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, roughness: 0.9, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: emis }));
    tela.position.z = 0.02; g.add(tela); return g;
  };
  const obra = quadro(-3.25, 2.95, 0.4, Math.PI / 2, 2.3, 2.9, desenho, 0xe0b24a, 0.04);
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.53), new THREE.MeshStandardMaterial({ map: placa, roughness: 0.35, metalness: 0.3 }));
  pl.position.set(-3.27, 1.05, 0.4); pl.rotation.y = Math.PI / 2; sc.add(pl);
  quadro(-3.25, 2.6, 4.4, Math.PI / 2, 1.2, 1.5, quadroGen(["#2c4a7a", "#c94f2b", "#e8c25a", "#2f6b4f", "#1d1d2b", "#a8352e"]), 0xb08a3a);
  quadro(-1.4, 2.7, -3.48, 0, 1.3, 1.6, quadroGen(["#3b2f63", "#d98c3a", "#7c2a3a", "#e6d9b5", "#244a63", "#c2a24a"]), 0xb08a3a);
  // cordão de veludo
  [[-2.4, -0.7], [-2.4, 0.6], [-2.4, 1.9]].forEach(([x, z]) => { const p = kit.box(0.09, 1.0, 0.09, 0xd4a640, { radius: 0.03, roughness: 0.3 }); p.position.set(x, 0.5, z); sc.add(p); const t = kit.box(0.16, 0.08, 0.16, 0xd4a640, { radius: 0.03 }); t.position.set(x, 1.02, z); sc.add(t); });
  [[-0.7, 0.6], [0.6, 1.9]].forEach(([z0, z1]) => { for (let k = 0; k <= 10; k++) { const u = k / 10, z = z0 + (z1 - z0) * u, y = 0.95 - Math.sin(u * Math.PI) * 0.22; const b = kit.box(0.08, 0.08, 0.15, 0xa3122a, { radius: 0.03 }); b.position.set(-2.4, y, z); sc.add(b); } });
  // banco e Miguel
  const banco = kit.box(1.5, 0.5, 0.75, 0x3a2a24, { radius: 0.05 }); banco.position.set(0.55, 0.25, 2.2); sc.add(banco);
  const almof = kit.box(1.45, 0.12, 0.7, 0x8a1d2e, { radius: 0.05 }); almof.position.set(0.55, 0.56, 2.2); sc.add(almof);
  const m = Miguel.construir(THREE, kit, { ancoras: {} }); m.root.position.set(0.45, 0.62, 2.2); m.root.rotation.y = 0.15; sc.add(m.root);
  // luz de museu
  sc.add(new THREE.HemisphereLight(0xc0b0d8, 0x4a3020, 1.7)); { const teto = new THREE.PointLight(0xffe6c8, 6, 12, 1.2); teto.position.set(-0.5, 5.4, 2.5); sc.add(teto); }
  const spot = new THREE.SpotLight(0xfff0d0, 22, 9, 0.42, 0.45, 1.2); spot.position.set(-1.2, 5.6, 0.6); spot.target.position.set(-3.25, 2.6, 0.6); spot.castShadow = true; sc.add(spot, spot.target);
  const spot2 = new THREE.SpotLight(0xffe2b8, 18, 9, 0.5, 0.6, 1.4); spot2.position.set(1.8, 5.2, 3.4); spot2.target.position.set(0.5, 1.9, 2.2); spot2.castShadow = true; sc.add(spot2, spot2.target);
  const fillM = new THREE.PointLight(0xffd9b0, 4, 5, 1.4); fillM.position.set(-0.1, 2.8, 4.3); sc.add(fillM);
  [["27-thumb-ep13-museu-a", "admirado", [2.6, 2.4, 9.8], [-1.25, 2.75, 0.4], 46], ["27-thumb-ep13-museu-b", "comovido", [2.6, 2.4, 9.8], [-1.25, 2.75, 0.4], 46], ["27-thumb-ep13-museu-c", "admirado", [3.4, 2.0, 8.4], [-1.7, 2.7, 0.3], 50]].forEach(([n, e, c, a, fov]) => {
    window.TOMADAS[n] = () => {
      m.atualizar(2, { e: expressao(e), g: gesto("repouso"), olhar: { yaw: -0.5, pitch: 0.16, ex: -0.08, ey: 0.03 }, piscada: 0 });
      olhar(V(...c), V(...a), fov, 1080, 1920);
      compor(sc, 1080, 1920, 1.0).render();
    };
  });
}
// thumb do vídeo 6 ("Did God create hell?"): no vazio estrelado, um pedaço de ilha; atrás do Miguel, a porta
// de casa (de Deus) aberta derramando luz dourada; do outro lado o chão rachado cai num abismo de brilho vermelho.
// A porta está aberta: quem fica de fora é que se afasta.
{
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0x0a0718);
  const rr = (k) => kit.rng(k)();
  const add = (x, y, z, sx, sy, sz, cor, o = {}) => { const b = kit.box(sx, sy, sz, cor, { radius: 0.02, ...o }); b.position.set(x, y, z); sc.add(b); return b; };
  // estrelas
  for (let i = 0; i < 260; i++) { const r = rr(i + 700), r2 = rr(i + 1700), r3 = rr(i + 2700);
    const s = 0.035 + r3 * 0.06; { const st = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), new THREE.MeshBasicMaterial({ color: 0xffffff })); st.position.set(-12 + r * 24, -2 + r2 * 16, -8 - r3 * 3); sc.add(st); } }
  // ilha: lado esquerdo inteiro (grama), lado direito quebrado
  const ch = new kit.Batch({ radius: 0.02, roughness: 0.8 });
  for (let x = -4; x <= 4; x += 0.5) for (let z = -3; z <= 3.5; z += 0.5) {
    const borda = 1.4 + Math.sin(z * 1.7) * 0.35;
    if (x > borda) continue;
    const r = rr(Math.round(x * 13 + z * 7) + 400);
    ch.add(x, -0.25, z, 0.49, 0.5, 0.49, kit.jitter(0x4f9a3a, kit.rng(Math.round(r*1e4)), 0.1));
    ch.add(x, -0.75, z, 0.49, 0.5, 0.49, kit.jitter(0x7a5432, kit.rng(Math.round(r*1e4)+1), 0.1));
    if (x > borda - 1.3 || r > 0.6) ch.add(x, -1.25 - r * 0.6, z, 0.49, 0.5 + r * 0.6, 0.49, kit.jitter(0x5e3f26, kit.rng(Math.round(r*1e4)+2), 0.1));
  }
  // pedaços caindo no abismo
  for (let i = 0; i < 18; i++) { const r = rr(i + 90), r2 = rr(i + 190), s = 0.25 + r2 * 0.3;
    const b = add(1.9 + r * 2, -0.9 - r2 * 3, -0.5 + rr(i + 290) * 4, s, s, s, i % 3 ? 0x5e3f26 : 0x4f9a3a); b.rotation.set(r * 2, r2 * 2, r); }
  sc.add(ch.build());
  // brilho vermelho do abismo
  const fogo = new THREE.PointLight(0xff3a12, 60, 10, 1.2); fogo.position.set(2.2, -2.6, 2.4); sc.add(fogo);
  for (let i = 0; i < 60; i++) { const r = rr(i + 5000), r2 = rr(i + 6000), s = 0.4 + r2 * 0.5;
    add(-2 + r * 7, -4.2 - r2 * 1.2, -1 + rr(i + 7000) * 6, s, s * 0.6, s, i % 2 ? 0xff4a14 : 0xb3200c, { emissive: i % 2 ? 0xff4a14 : 0xb3200c, emissiveIntensity: 1.6 }); }
  // porta (à esquerda, atrás do Miguel), aberta para dentro, com luz dourada
  const px = -3.0, pz = -1.8;
  add(px - 0.95, 1.6, pz, 0.3, 3.4, 0.4, 0xa58a68); add(px + 0.95, 1.6, pz, 0.3, 3.4, 0.4, 0xa58a68); add(px, 3.4, pz, 2.2, 0.3, 0.4, 0xa58a68);
  add(px, 1.5, pz - 0.02, 1.6, 3.0, 0.06, 0xffe6a0, { emissive: 0xffd36b, emissiveIntensity: 2.4 });
  const folha = new THREE.Group(); folha.position.set(px - 0.8, 0, pz - 0.05); folha.rotation.y = 1.15; sc.add(folha);
  { const b = kit.box(1.6, 3.0, 0.12, 0x7a4a26, { radius: 0.02 }); b.position.set(0.8, 1.5, 0); folha.add(b);
    const m2 = kit.box(0.12, 0.12, 0.12, 0xd9b04a, { radius: 0.02 }); m2.position.set(1.4, 1.5, -0.1); folha.add(m2); }
  const ouro = new THREE.PointLight(0xffc860, 26, 9, 1.3); ouro.position.set(px, 1.8, pz + 0.9); sc.add(ouro);
  // feixe de luz no chão saindo da porta
  for (let k = 0; k < 6; k++) add(px + 0.15 * k, 0.005, pz + 0.6 + k * 0.5, 1.5 + k * 0.3, 0.01, 0.48, 0xffe39a, { emissive: 0xffd36b, emissiveIntensity: 0.9 - k * 0.12 });
  // pedra e Miguel
  add(0.5, 0.25, 1.1, 1.0, 0.5, 0.7, 0x8a8494);
  const m = Miguel.construir(THREE, kit, { ancoras: {} }); m.root.position.set(0.4, 0.52, 1.1); m.root.rotation.y = 0.2; sc.add(m.root);
  sc.add(new THREE.HemisphereLight(0x8a7ac8, 0x2a1010, 1.1));
  const fillM = new THREE.PointLight(0xffe0c0, 7, 6, 1.4); fillM.position.set(0.6, 2.8, 4.0); sc.add(fillM);
  [["28-thumb-ep06-inferno-a", "preocupacao", 0.55, -0.1, [1.6, 2.3, 9.4], [-0.7, 1.0, 0], 56],
   ["28-thumb-ep06-inferno-b", "curioso", 0.0, 0.05, [1.6, 2.3, 9.4], [-0.7, 1.0, 0], 56],
   ["28-thumb-ep06-inferno-c", "preocupacao", 0.6, -0.2, [0.6, 3.2, 10.5], [-0.4, 0.4, 0], 60],
   ["28-thumb-ep06-inferno-d", "preocupacao", 0.6, -0.25, [1.0, 2.6, 8.6], [-0.5, 0.2, 0], 58]].forEach(([n, e, yaw, pitch, c, a, fov]) => {
    window.TOMADAS[n] = () => {
      m.atualizar(2, { e: expressao(e), g: gesto("repouso"), olhar: { yaw, pitch, ex: yaw * 0.15, ey: pitch * 0.2 }, piscada: 0 });
      olhar(V(...c), V(...a), fov, 1080, 1920);
      compor(sc, 1080, 1920, 1.0).render();
    };
  });
}
// thumb do vídeo 15 ("Is it wrong to be happy when someone loses?"): coração de voxel na frente do Miguel, com
// uma erva daninha escura e espinhosa nascendo de uma rachadura (a inveja que cresce se não for arrancada cedo)
{
  const K = (() => { const scene = new THREE.Scene(); const cena = Ilha.construir(THREE, kit, { semLivros: true }); scene.add(cena.root);
    const m = Miguel.construir(THREE, kit, cena); m.root.position.fromArray(cena.lugares.principal.pos); m.root.rotation.y = cena.lugares.principal.rotY || 0; scene.add(m.root); return { scene, cena, m }; })();
  const s = 0.08;
  const verm = new kit.Batch({ radius: 0.02, roughness: 0.6 });
  const escuro = new kit.Batch({ radius: 0.02, roughness: 0.9 });
  const erva = new kit.Batch({ radius: 0.015, roughness: 0.7 });
  const PIX = ["..XXX...XXX..", ".XXXXX.XXXXX.", "XXXXXXXXXXXXX", "XXXXXXXXXXXXX", "XXXXXXXXXXXXX", ".XXXXXXXXXXX.",
    "..XXXXXXXXX..", "...XXXXXXX...", "....XXXXX....", ".....XXX.....", "......X......"];
  const rach = new Set(["7,1", "7,2", "6,2", "6,3", "7,3", "7,4", "6,5", "6,6", "8,3", "9,4"]);
  PIX.forEach((linha, r) => [...linha].forEach((ch, c) => {
    if (ch !== "X") return;
    const x = (c - 6) * s, y = (5 - r) * s;
    for (let z = -1; z <= 1; z++) {
      if (rach.has(c + "," + r)) escuro.cube(x, y, z * s, s * 0.98, 0x1a0d12);
      else verm.cube(x, y, z * s, s * 0.98, kit.jitter(0xd8283a, kit.rng(c * 31 + r * 7 + z + 50), 0.06));
    }
  }));
  // a erva daninha sai da rachadura (topo do coração) e sobe torta para a direita, grossa, com folhas e espinhos
  const caule = [[0.7, 4.0], [0.9, 4.9], [1.3, 5.8], [1.4, 6.8], [1.2, 7.8], [1.5, 8.8], [2.1, 9.6], [2.6, 10.5], [2.7, 11.5]];
  caule.forEach(([cx, cy], i) => { const x = cx * s, y = cy * s;
    erva.cube(x, y, s * 0.3, s * 1.1, kit.jitter(0x2c4a17, kit.rng(i + 900), 0.08));
    if (i % 2 === 1) { erva.cube(x - s * 0.75, y + s * 0.3, s * 0.3, s * 0.38, 0x140a0a); erva.cube(x + s * 0.75, y - s * 0.2, s * 0.3, s * 0.38, 0x140a0a); }
  });
  [[2, -1], [3, 1], [5, -1], [6, 1], [8, -1], [8, 1]].forEach(([i, lado]) => { const [cx, cy] = caule[i];
    for (let k = 1; k <= 4; k++) for (let d = 0; d < 2; d++) erva.cube((cx + lado * k * 0.95) * s, (cy + k * 0.5 + d * 0.9 - (k > 2 ? 0 : 0.45)) * s, s * 0.35, s * (d && k > 3 ? 0 : 1.0), kit.jitter(0x6a3a8f, kit.rng(i * 7 + k + d * 50 + 990 + lado), 0.12)); });
  const coracao = new THREE.Group(); coracao.add(verm.build(), escuro.build(), erva.build());
  K.scene.add(coracao);
  const fill = new THREE.PointLight(0xffe2c0, 2.4, 6, 1.5); fill.position.set(-1.3, 2.9, 1.8); K.scene.add(fill);
  const roxo = new THREE.PointLight(0xb07cff, 2.4, 2.6, 1.6); K.scene.add(roxo);
  const W = new THREE.Vector3();
  [["29-thumb-ep15-erva-a", "preocupacao", -0.42], ["29-thumb-ep15-erva-b", "pensativo", -0.42], ["29-thumb-ep15-erva-c", "tristeza", -0.5]].forEach(([n, e, pitch]) => {
    window.TOMADAS[n] = () => {
      K.cena.atualizar(2, {});
      K.m.atualizar(2, { e: expressao(e), g: gesto("repouso"), olhar: { yaw: -0.15, pitch, ex: 0, ey: -0.05 }, piscada: 0 });
      K.scene.updateMatrixWorld(true);
      K.m.cabeca.getWorldPosition(W);
      const ry = K.m.root.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry);
      const alvo = V(W.x + fx * 0.4 - 0.1, W.y + 0.2, W.z + fz * 0.4);
      const C = V(W.x + fx * 6.2 - 1.7, W.y + 0.05, W.z + fz * 6.2);
      olhar(C, alvo, 44, 1080, 1920); cam.updateMatrixWorld();
      const dir = C.clone().sub(W).normalize(), dir_r = V(1, 0, 0).applyQuaternion(cam.quaternion), dir_u = V(0, 1, 0).applyQuaternion(cam.quaternion);
      coracao.position.copy(W).addScaledVector(dir, 1.6).addScaledVector(dir_r, 0.42).addScaledVector(dir_u, -0.95);
      coracao.scale.setScalar(1.25); coracao.lookAt(C); coracao.rotateZ(-0.06);
      roxo.position.copy(coracao.position).addScaledVector(dir, 0.6).addScaledVector(dir_u, 0.6);
      compor(K.scene, 1080, 1920, 1.0).render();
    };
  });
}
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
page.on("console", (msg) => { if (msg.text().includes("distância")) console.log(msg.text()); });
await page.goto(`http://localhost:${porta}/index.html`);
await page.waitForFunction(() => window.PRONTO === true, null, { timeout: 120000 });
const nomes = (await page.evaluate(() => Object.keys(window.TOMADAS))).filter((n) => !process.env.SO || n.startsWith(process.env.SO));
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
