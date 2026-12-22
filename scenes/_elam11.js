// ELAM 11 (23/dez): cenas extras para mostrar o que está sendo dito (pedido do usuário: mais animações, cada uma com seu tempo).
//  dia      — "During the day there's noise, school, people": corredor da escola cheio, claro, Elam andando no meio da turma
//  outros   — "A lot of people smiling in those photos are lying in the dark right now": prédio à noite, janelas com gente
//             sozinha na cama, o rosto aceso só pela tela do celular
//  recebe   — "Ungrateful is someone who doesn't see what they receive": no quarto, presentes de luz dourada aparecem um a um em
//             volta do Elam (família, casa, comida, amigos, coração) — Deus usando elementos; em "still hurts" eles ficam suaves
//  acorda   — "And sometimes, the one I wake up is you": uma luz dourada desce do alto sobre o Elam, com partículas brancas
//  mensagem — "Tomorrow, text Lily": a tela do tablet, conversa com a Lily, a mensagem é digitada e enviada
import { pecas } from "./_redondo.js";
import { criar } from "../engine/lib/cenario.js";
import { matTex, ESTILO_DIA, ESTILO_NOITE, coracaoGeo } from "./_elam-mundos.js";
import { textoGlow } from "./_luz.js";
import { construir as quarto } from "./elam-quarto-azul.js";

const V_TRISTE = { lx: -0.62, lz: -0.28, le: 0.55, ly: -0.78, rx: -0.62, rz: 0.28, re: 0.55, ry: 0.78 };
const ELAM_QUARTO = { pos: [0, 0.62, -0.42], rot: [0, 0, 0] };

// partículas brancas/douradas (sprites) que sobem e somem
function particulas(THREE, kit, root, { n = 60, cor = "rgba(255,255,255,1)", centro = [0, 2, 0], raio = [1.5, 2, 1.5], tam = 0.12, semente = 7 } = {}) {
  const tex = textoGlow(THREE, cor, "rgba(255,240,200,0.5)"); const r = kit.rng(semente); const L = [];
  for (let i = 0; i < n; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 }));
    s.userData = { x: (r() - 0.5) * 2 * raio[0], y: (r() - 0.5) * 2 * raio[1], z: (r() - 0.5) * 2 * raio[2], v: 0.3 + r() * 0.6, f: r() * 6.28, k: 0.5 + r() };
    s.scale.setScalar(tam * s.userData.k); root.add(s); L.push(s);
  }
  return { atualizar(t, forca = 1) {
    L.forEach((s) => { const u = s.userData; const yy = ((u.y + raio[1] + t * u.v) % (2 * raio[1])) - raio[1];
      s.position.set(centro[0] + u.x + Math.sin(t * 0.8 + u.f) * 0.15, centro[1] + yy, centro[2] + u.z + Math.cos(t * 0.7 + u.f) * 0.15);
      const borda = 1 - Math.pow(Math.abs(yy / raio[1]), 3); s.material.opacity = Math.max(0, forca * borda * (0.6 + 0.4 * Math.sin(t * 3 + u.f))); s.visible = s.material.opacity > 0.01; }); } };
}
export { particulas };

// ---------------- DIA: o corredor da escola, barulho e gente ----------------
export function dia(THREE, kit) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(14, 60), matTex(THREE, "madeira", [4, 16], { corTex: "#d8c8a8" })); chao.rotation.x = -Math.PI / 2; chao.receiveShadow = true; root.add(chao);
  const parede = matTex(THREE, "reboco", [6, 2], { corTex: "#f0ead8" });
  for (const sx of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(60, 7), parede); p.rotation.y = -sx * Math.PI / 2; p.position.set(sx * 4.2, 3.5, -10); root.add(p);
    for (let i = 0; i < 22; i++) { const z = 6 - i * 1.1; const cor = [0x4a8ad8, 0xe86a5a, 0xf2c94a, 0x5ac08a][i % 4];
      root.add(em(rb(0.5, 2.6, 1.0, cor, 0.06), sx * 3.9, 1.3, z)); root.add(em(rb(0.04, 0.3, 0.5, 0x333333, 0.02), sx * 3.63, 1.9, z)); }
  }
  const fimC = new THREE.Mesh(new THREE.PlaneGeometry(9, 7), new THREE.MeshStandardMaterial({ color: 0xbfe0f4, emissive: 0x9ad0f0, emissiveIntensity: 0.6 })); fimC.position.set(0, 3.5, -38); root.add(fimC); // janela clara no fim do corredor
  const teto = new THREE.Mesh(new THREE.PlaneGeometry(14, 60), new THREE.MeshStandardMaterial({ color: 0xf4f0e6 })); teto.rotation.x = Math.PI / 2; teto.position.set(0, 7, -10); root.add(teto);
  for (let i = 0; i < 8; i++) root.add(em(rb(1.6, 0.08, 0.5, 0xffffff, 0.02, { emissive: 0xffffff, emissiveIntensity: 1.2 }), 0, 6.95, 4 - i * 3.5));
  // cartazes coloridos
  for (let i = 0; i < 6; i++) root.add(em(rb(0.05, 1.0, 1.4, [0xff9ac8, 0x9ad8ff, 0xffe08a][i % 3], 0.03), (i % 2 ? 1 : -1) * 4.12, 4.0, 3 - i * 3.2));
  const turma = ["ava", "kai", "lilyElam"].map((n) => { const c = criar(THREE, kit, n); c.root.scale.setScalar(1.3); root.add(c.root); return c; });
  const extras = [["mamaeElam", { escala: 0.8, cabelo: { estilo: "rabo", cor: [0x2a1d16] }, roupa: { tronco: 0xe8a04a, calca: 0x3a4a6a, sapato: 0xffffff } }],
    ["papaiElam", { escala: 0.78, barba: null, cabelo: { estilo: "curto", cor: [0x1a120c] }, roupa: { tronco: 0x5aa0e8, calca: 0x2a2a3a, sapato: 0xffffff } }]]
    .map(([n, x]) => { const c = criar(THREE, kit, n, x); c.root.scale.setScalar(1.3); root.add(c.root); return c; });
  root.add(new THREE.HemisphereLight(0xffffff, 0xd8c8a8, 1.5));
  const sol = new THREE.DirectionalLight(0xfff2d8, 1.6); sol.position.set(3, 10, 8); sol.castShadow = true; root.add(sol);
  let C0 = { inicio: 0, fim: 4 };
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const tt = t - C0.inicio;
    // a turma andando nos dois sentidos, conversando
    const anda = (c, x, z0, v, ph, ry) => { c.root.position.set(x, 0, z0 + v * tt); c.root.rotation.y = ry; c.pose(t + ph, { andar: 1, fase: t * 2 + ph, cabeca: { yaw: Math.sin(t * 1.3 + ph) * 0.35, pitch: 0 }, expr: { smile: 0.6 } }); };
    anda(turma[0], -1.6, -3.0, 0.9, 0.3, 0); anda(turma[1], 1.5, -6.0, 1.0, 1.1, 0); anda(turma[2], -2.3, 2.0, -0.8, 2.0, Math.PI);
    anda(extras[0], 2.4, 3.0, -0.9, 0.7, Math.PI); anda(extras[1], 0.9, -9, 1.1, 1.6, 0);
    const passo = Math.abs(Math.sin(t * Math.PI * 1.6)) * 0.09;   // sobe e desce do passo
    const ba = Math.sin(t * Math.PI * 1.6) * 0.35;                 // braços balançando
    return { miguel: { visivel: true, pos: v3(0, 1.25 + passo, -1.2 + 0.85 * tt), rot: [0, Math.sin(t * Math.PI * 0.8) * 0.04, 0], pose: { lean: 0.03, bracos: { lx: ba, lz: 0.08, le: 0.25, rx: -ba, rz: -0.08, re: 0.25 } }, olhar: { yaw: Math.sin(t * 1.1) * 0.35, pitch: 0.05 } } };
  }
  function planos(m, fim, inicio) { C0 = { inicio, fim };
    return [{ inicio, fim, fn: (tt, u) => { const z = -1.2 + 0.85 * (tt - inicio); return { pos: v3(0.4, 4.3, z + 5.6 + 0.3 * u), alvo: v3(0, 3.95, z - 1), fov: 46 }; } }]; }
  return { root, atualizar, planos, estilo: ESTILO_DIA, nevoa: { cor: 0xf4eee0, densidade: 0.01 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------------- OUTROS: o prédio à noite, gente sozinha no escuro com o celular ----------------
export function outros(THREE, kit) {
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ceu = new THREE.Mesh(new THREE.PlaneGeometry(200, 120), new THREE.MeshBasicMaterial({ color: 0x18204a })); ceu.position.set(0, 30, -30); root.add(ceu);
  const lua = new THREE.Mesh(new THREE.SphereGeometry(1.6, 24, 16), new THREE.MeshBasicMaterial({ color: 0xf4f0dc })); lua.position.set(-9, 22, -25); root.add(lua);
  const tijolo = matTex(THREE, "reboco", [3, 3], { corTex: "#8a8aac" });
  // fachada: 3 colunas x 3 andares; cada janela tem um quartinho atrás
  const W = 4.2, H = 3.6, quartos = [];
  const pessoas = [
    ["mamaeElam", { cabelo: { estilo: "longo", cor: [0xc8904a] }, roupa: { tronco: 0xffffff, calca: 0x2a2a3a, sapato: 0xffffff } }, 1, 1],   // a noiva do casamento
    ["papaiElam", { barba: null, cabelo: { estilo: "curto", cor: [0x3a2618] }, roupa: { tronco: 0x2a2a3a, calca: 0x2a2a3a, sapato: 0x111111 } }, 0, 2],
    ["mamaeElam", { cabelo: { estilo: "longo", cor: [0x2a1d16] }, roupa: { tronco: 0xe85a5a, calca: 0x3a3a5a, sapato: 0xffffff } }, 2, 0],    // a moça de Paris
    ["voElam", {}, 2, 2],
  ];
  for (let c = 0; c < 3; c++) for (let a = 0; a < 3; a++) {
    const x = (c - 1) * W, y = 1 + a * H;
    // moldura da janela na parede
    root.add(em(rb(W, 0.6, 0.6, 0x7a7aa0, 0.05), x, y + H - 0.3, 0)); root.add(em(rb(W, 0.6, 0.6, 0x7a7aa0, 0.05), x, y + 0.3, 0));
    root.add(em(rb(0.7, H, 0.6, 0x7a7aa0, 0.05), x - W / 2 + 0.35, y + H / 2, 0)); root.add(em(rb(0.7, H, 0.6, 0x7a7aa0, 0.05), x + W / 2 - 0.35, y + H / 2, 0));
    const fundo = new THREE.Mesh(new THREE.BoxGeometry(W - 1.4, H - 1.2, 0.1), new THREE.MeshStandardMaterial({ color: 0x3a4678 })); fundo.position.set(x, y + H / 2, -2.6); root.add(fundo);
    const piso = new THREE.Mesh(new THREE.BoxGeometry(W - 1.4, 0.1, 2.6), new THREE.MeshStandardMaterial({ color: 0x4a5070 })); piso.position.set(x, y + 0.6, -1.3); root.add(piso);
    quartos.push({ c, a, x, y });
  }
  // o que aparece na tela do tablet: o feed (fotos coloridas de gente feliz), para ler como tela e não como papel branco
  const cf = document.createElement("canvas"); cf.width = 360; cf.height = 250; const gf = cf.getContext("2d");
  gf.fillStyle = "#f4f6fb"; gf.fillRect(0, 0, 360, 250);
  [["#cfe8f6", "#f7b8c8"], ["#ffb880", "#5a5a6a"], ["#ffe8c8", "#e85a5a"]].forEach(([f, d], i) => { const x = 12 + i * 116; gf.fillStyle = f; gf.fillRect(x, 14, 104, 150); gf.fillStyle = d; gf.fillRect(x + 30, 60, 44, 44); gf.fillStyle = "#f2c8a0"; gf.fillRect(x + 38, 40, 28, 28); gf.fillStyle = "#e0245e"; gf.font = "bold 26px Arial"; gf.fillText("♥", x + 4, 196); gf.fillStyle = "#999"; gf.fillRect(x + 34, 180, 60, 10); });
  const texFeed = new THREE.CanvasTexture(cf); texFeed.colorSpace = THREE.SRGBColorSpace;
  const gente = pessoas.map(([n, xtra, c, a]) => {
    const q = quartos.find((k) => k.c === c && k.a === a); const p = criar(THREE, kit, n, xtra); p.root.scale.setScalar(0.62); root.add(p.root);
    root.add(em(rb(2.2, 0.35, 1.4, 0x3a4a7a, 0.1), q.x, q.y + 0.85, -1.6));   // cama
    const tela = new THREE.Group(); root.add(tela);
    tela.add(new THREE.Mesh(new THREE.BoxGeometry(1, 0.72, 0.05), new THREE.MeshStandardMaterial({ color: 0x1a1e2a, roughness: 0.4 })));
    const tl = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.62), new THREE.MeshBasicMaterial({ map: texFeed, color: 0xb8c4dc })); tl.position.z = 0.03; tela.add(tl);
    const luz = new THREE.PointLight(0x9ab8ff, 4, 3, 1.4); root.add(luz);
    return { p, q, tela, luz };
  });
  // as outras janelas: apagadas ou com luz quente de outra casa
  root.add(new THREE.HemisphereLight(0x8a9ad8, 0x2a2a4a, 1.3));
  quartos.forEach((q) => { const l = new THREE.PointLight(0x5a6ab8, 1.2, 4, 1.5); l.position.set(q.x + 0.8, q.y + 2.6, -0.8); root.add(l); });
  const luar = new THREE.DirectionalLight(0x9ab0ff, 0.6); luar.position.set(-6, 10, 10); root.add(luar);
  let C0 = { inicio: 0, fim: 4 };
  function atualizar(t) {
    gente.forEach(({ p, q, tela, luz }, i) => {
      p.root.position.set(q.x - 0.3, q.y + 1.0, -1.5); p.root.rotation.y = 0.15;
      p.pose(t + i, { sentado: true, lean: 0.18, bracos: { lx: -0.55, lz: 0.12, le: 1.0, rx: -0.55, rz: -0.12, re: 1.0 }, cabeca: { pitch: 0.38 + Math.sin(t * 0.5 + i) * 0.03, yaw: 0 }, expr: { triste: 0.75, smile: 0 } });
      p.root.updateMatrixWorld(true);
      const m1 = p.bracos[0].segura.getWorldPosition(new THREE.Vector3()), m2 = p.bracos[1].segura.getWorldPosition(new THREE.Vector3());
      const larg = m1.distanceTo(m2); const meio = m1.clone().add(m2).multiplyScalar(0.5); tela.position.copy(meio).add(new THREE.Vector3(0, 0.06, 0));
      tela.scale.setScalar(Math.max(0.3, larg * 0.98));   // a largura do tablet = a distância entre as mãos (as duas mãos encostam nas bordas)
      const cab = p.cabeca.getWorldPosition(new THREE.Vector3()); tela.lookAt(cab); // a tela virada SÓ pra pessoa (de fora vemos as costas e o brilho), igual ao tablet do Elam 
      luz.position.copy(tela.position).add(new THREE.Vector3(0, 0.3, 0.35)); luz.intensity = 4 + Math.sin(t * 3 + i) * 0.4;
    });
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    const D = fim - inicio, a = inicio + D * 0.45;
    return [
      { inicio, fim: a, fn: (tt, u) => ({ pos: v3(-0.6 + 0.8 * u, 6.0, 21 - 2.0 * u), alvo: v3(0, 5.8, -1), fov: 46 }) },        // o prédio inteiro, janelas acesas por telas
      { inicio: a, fim, fn: (tt, u) => ({ pos: v3(4.0 - 0.3 * u, 2.9, 4.8 - 0.6 * u), alvo: v3(3.9, 2.4, -1.4), fov: 42 }) },   // perto: a moça sozinha com o celular
    ];
  }
  return { root, atualizar, planos, estilo: ESTILO_NOITE, nevoa: { cor: 0x18204a, densidade: 0.004 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------------- RECEBE / ACORDA: o quarto com elementos de luz de Deus ----------------
export function quartoLuz(THREE, kit, modo) {
  const q = quarto(THREE, kit); const root = q.root; const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const { rb, bola, cil, em } = pecas(THREE, kit);
  const ouro = (extra = {}) => new THREE.MeshStandardMaterial({ color: 0xffe4a0, emissive: 0xffc860, emissiveIntensity: 1.1, transparent: true, opacity: 0, roughness: 0.4, ...extra });
  const itens = [];
  if (modo === "recebe") {
    const mk = (geo, pos, s = 1) => { const m = new THREE.Mesh(geo, ouro()); m.position.set(...pos); m.scale.setScalar(s); root.add(m); itens.push(m); return m; };
    // família (3 bonequinhos), casa, prato, bola (amigos), coração
    const fam = new THREE.Group(); [[-0.22, 0.34], [0, 0.42], [0.2, 0.26]].forEach(([x, h]) => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, h, 4, 10), ouro()); c.position.set(x, h / 2, 0); fam.add(c); const cb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), ouro()); cb.position.set(x, h + 0.12, 0); fam.add(cb); });
    fam.position.set(-1.75, 2.9, 0.3); root.add(fam); itens.push(fam);
    const casa = new THREE.Group(); const cb = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.4), ouro()); casa.add(cb); const tl = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.32, 4), ouro()); tl.position.y = 0.36; tl.rotation.y = Math.PI / 4; casa.add(tl);
    casa.position.set(1.75, 3.0, 0.3); root.add(casa); itens.push(casa);
    mk(new THREE.CylinderGeometry(0.3, 0.24, 0.07, 24), [-1.3, 1.6, 0.9]);
    mk(new THREE.SphereGeometry(0.22, 20, 14), [1.45, 1.65, 0.9]);
    const cor = new THREE.Mesh(coracaoGeo(THREE, 0.32, 0.5).geo, ouro()); cor.position.set(0, 4.35, 0.2); root.add(cor); itens.push(cor);
  }
  // (apaga) luz do teto acesa que apaga em "lights", e a névoa escura da tristeza em "sadness"
  const lampTeto = new THREE.PointLight(0xffe2b0, modo === "apaga" ? 9 : 0, 14, 1.3); lampTeto.position.set(0.4, 6.2, 0.4); root.add(lampTeto);
  const lampM = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 0.25, 24), new THREE.MeshStandardMaterial({ color: 0xfff0d0, emissive: 0xffe0a0, emissiveIntensity: 0 })); lampM.position.set(0.4, 6.5, 0.4); lampM.visible = modo === "apaga"; root.add(lampM);
  const nevoaT = []; if (modo === "apaga") { const tx = textoGlow(THREE, "rgba(18,22,60,1)", "rgba(18,22,60,0.45)"); const r = kit.rng(91);
    for (let i = 0; i < 26; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0 })); sp.userData = { a: r() * 6.28, rr: 1.2 + r() * 1.4, y: 0.6 + r() * 1.6, k: 1.2 + r() * 1.4 }; sp.scale.setScalar(sp.userData.k); root.add(sp); nevoaT.push(sp); } }
  const brilho = new THREE.PointLight(0xffd890, 0, 6, 1.4); brilho.position.set(0, 3.2, 0.8); root.add(brilho);
  // feixe de luz (acorda): cone aditivo descendo do teto sobre o Elam
  const feixe = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.4, 6, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe8b0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  feixe.position.set(0, 4.0, -0.3); root.add(feixe);
  const part = particulas(THREE, kit, root, { n: modo === "acorda" ? 70 : 40, centro: [0, 2.4, -0.2], raio: [1.4, 1.6, 1.0], tam: 0.1, semente: modo === "acorda" ? 22 : 23 });
  let C0 = { inicio: 0, fim: 6 };
  let M = {};
  function atualizar(t, { inicio, marcos } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio }; if (marcos) M = { ...M, ...marcos };
    q.atualizar(t, { deusFala: true });
    const tt = t - C0.inicio, D = Math.max(1, C0.fim - C0.inicio);
    let forca = 0, sorri = 0;
    if (modo === "apaga") {
      const tA = (M.apaga ?? C0.inicio + 1.5), tS = (M.triste ?? C0.inicio + 3.5);
      const on = 1 - kit.smooth(tA, tA + 0.12, t); lampTeto.intensity = 9 * on; lampM.material.emissiveIntensity = 1.4 * on;
      const nv = kit.smooth(tS - 0.3, tS + 1.6, t) * (1 - kit.smooth(tS + 2.6, tS + 4.6, t));   // a névoa chega e depois se desfaz devagar (sem corte brusco)
      nevoaT.forEach((sp, i) => { const u = sp.userData; sp.position.set(Math.cos(u.a + t * 0.15) * u.rr, u.y + Math.sin(t * 0.5 + i) * 0.15, -0.3 + Math.sin(u.a + t * 0.15) * u.rr * 0.8); sp.material.opacity = 0.55 * nv; });
      return { miguel: { visivel: true, pos: v3(...ELAM_QUARTO.pos), rot: ELAM_QUARTO.rot, pose: { bracos: V_TRISTE, lean: 0.12 + 0.06 * nv }, olhar: { yaw: 0, pitch: 0.15 * nv } } };
    }
    if (modo === "recebe") {
      const dimm = 1 - 0.55 * kit.smooth(D * 0.72, D * 0.86, tt);            // "and it still hurts": as luzes ficam suaves
      itens.forEach((it, i) => { const k = kit.smooth(0.35 + i * 0.55, 0.85 + i * 0.55, tt);
        it.traverse((o) => { if (o.material) { o.material.opacity = k * 0.95 * dimm; o.material.emissiveIntensity = (0.6 + 0.6 * Math.sin(t * 2.4 + i)) * dimm; } });
        it.position.y += Math.sin(t * 1.6 + i) * 0.002; it.rotation.y = t * 0.6 + i; it.scale.setScalar((0.6 + 0.4 * k) * (it === itens[4] ? 1 : 1)); });
      forca = 0.5 * kit.smooth(0.2, 1.2, tt) * dimm; brilho.intensity = 3 * forca;
    } else {
      const k = kit.smooth(0.1, 1.0, tt); forca = k; feixe.material.opacity = 0.1 * k; brilho.intensity = 2.2 * k; brilho.position.set(0, 3.0, 0.2); sorri = kit.smooth(1.0, 2.0, tt);
      feixe.scale.set(1 + 0.03 * Math.sin(t * 2), 1, 1 + 0.03 * Math.sin(t * 2));
    }
    part.atualizar(t, forca);
    return { miguel: { visivel: true, pos: v3(...ELAM_QUARTO.pos), rot: ELAM_QUARTO.rot, pose: { bracos: V_TRISTE, lean: 0.12 }, olhar: { yaw: 0, pitch: modo === "acorda" ? -0.35 * sorri : -0.1 } } };
  }
  function planos(m, fim, inicio) { C0 = { inicio, fim };
    if (modo === "apaga") { const a = Math.max(inicio + 1, fim - 3.2); return [
      { inicio, fim: a, fn: (tt, u) => ({ pos: v3(3.0 - 1.0 * u, 4.4 - 0.4 * u, 5.2 - 0.6 * u), alvo: v3(0, 2.1, -0.3), fov: 46 }) },   // do alto e de lado: a luz apaga, a tristeza chega
      // contínuo: a câmera vem pela frente e DESCE até o tablet no colo dele, emendando na tela do feed
      { inicio: a, fim, fn: (tt, u) => { const e = u * u * (3 - 2 * u); return { pos: v3(0.6 - 0.6 * e, 3.6 + 1.8 * e, 5.4 - 3.3 * e), alvo: v3(0, 2.2 - 0.62 * e, -0.1 + 0.45 * e), fov: 46 - 25 * e }; } },
    ]; }
    if (modo === "acorda") return [{ inicio, fim, fn: (tt, u) => ({ pos: v3(0.1, 2.6 + 0.5 * u, 5.6 - 0.9 * u), alvo: v3(0, 2.3 + 0.2 * u, -0.3), fov: 46 }) }];
    return [{ inicio, fim, fn: (tt, u) => ({ pos: v3(0.2 - 0.4 * u, 3.1, 8.6 - 1.2 * u), alvo: v3(0, 2.7, -0.2), fov: 50 }) }];
  }
  return { root, atualizar, planos, estilo: q.estilo, nevoa: q.nevoa, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}

// ---------------- MENSAGEM: a conversa com a Lily na tela ----------------
export function mensagem(THREE, kit) {
  const root = new THREE.Group(); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const W = 720, H = 1100; const c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const TXT = "hey Lily, are you ok? 🙂";
  function desenha(n, enviado) {
    g.fillStyle = "#f4f6fb"; g.fillRect(0, 0, W, H);
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, 130); g.fillStyle = "#7fcab4"; g.beginPath(); g.arc(70, 65, 38, 0, 7); g.fill();
    g.fillStyle = "#222"; g.font = "bold 40px Arial"; g.fillText("lily-rose", 130, 80);
    g.fillStyle = "#e4e8f0"; g.beginPath(); g.roundRect(40, 200, 360, 90, 40); g.fill(); g.fillStyle = "#333"; g.font = "34px Arial"; g.fillText("see you tomorrow!", 70, 258);
    g.fillStyle = "#999"; g.font = "26px Arial"; g.fillText("last week", 50, 330);
    const s = TXT.slice(0, n);
    if (enviado) { g.font = "bold 40px Arial"; const w = Math.min(600, g.measureText(TXT).width + 70); g.fillStyle = "#3a86ff"; g.beginPath(); g.roundRect(W - 40 - w, 620, w, 100, 46); g.fill(); g.fillStyle = "#fff"; g.fillText(TXT, W - 40 - w + 35, 685); g.fillStyle = "#999"; g.font = "26px Arial"; g.fillText("Sent", W - 110, 760); }
    g.fillStyle = "#ffffff"; g.fillRect(0, H - 170, W, 170); g.fillStyle = "#eef1f6"; g.beginPath(); g.roundRect(30, H - 140, W - 160, 96, 48); g.fill();
    g.fillStyle = enviado ? "#aaa" : "#111"; g.font = "bold 40px Arial"; g.fillText(enviado ? "Message…" : s + (n < TXT.length ? "|" : ""), 64, H - 78);
    g.fillStyle = "#3a86ff"; g.beginPath(); g.arc(W - 70, H - 92, 46, 0, 7); g.fill(); g.fillStyle = "#fff"; g.font = "bold 44px Arial"; g.fillText("➤", W - 90, H - 76);
    tex.needsUpdate = true;
  }
  desenha(0, false);
  const fundo = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ color: 0x141a30 })); fundo.position.z = -3; root.add(fundo);
  const corpo = new THREE.Mesh(new THREE.BoxGeometry(3.3, 5.0, 0.18), new THREE.MeshStandardMaterial({ color: 0x1e2230, roughness: 0.4 })); root.add(corpo);
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 4.6), new THREE.MeshBasicMaterial({ map: tex, color: 0xdadada })); tela.position.z = 0.095; root.add(tela);
  const pele = new THREE.MeshStandardMaterial({ color: 0xf6d2b0, roughness: 0.6 });
  const pol = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.4, 4, 12), pele); root.add(pol);
  root.add(new THREE.AmbientLight(0xffffff, 0.8));
  let C0 = { inicio: 0, fim: 2 }, ult = -1;
  function atualizar(t, { inicio } = {}) {
    if (inicio !== undefined) C0 = { ...C0, inicio };
    const tt = t - C0.inicio, n = Math.min(TXT.length, Math.floor(tt / 0.6 * TXT.length)), env = tt > 0.85;
    const chave = env ? 999 : n; if (chave !== ult) { desenha(n, env); ult = chave; }
    // o polegar digitando e depois tocando em enviar
    pol.position.set(env ? 1.05 : -0.6 + 0.9 * ((n % 6) / 6), env ? -1.75 : -1.9 - 0.06 * Math.abs(Math.sin(t * 22)), 0.4);
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) { C0 = { inicio, fim }; return [{ inicio, fim, fn: (tt, u) => ({ pos: v3(0, -0.1, 6.9 - 0.4 * u), alvo: v3(0, 0, 0), fov: 46 }) }]; }
  return { root, atualizar, planos, nevoa: { cor: 0x141a30, densidade: 0.001 }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } } };
}
