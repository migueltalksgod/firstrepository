// Ep6: "O Meu desejo é que eles Me conheçam… e saibam que Eu cuido e amo quem confia em Mim, todos os dias."
// Manhã num quintal: uma vovó lendo a Bíblia no banco e uma família orando à mesa do café.
// A bola de luz passa pela vovó e depois rodeia a família; um brilho suave fica no peito de cada um.
import { ceu, chao, luzes, criar, arvore, flores, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { criarOrbe, textoGlow } from "./_luz.js";

export const perfil = { id: "amor-todo-dia", nome: "Quem confia em Deus", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.2), vol: 0.2 }, { som: "brilho", t: fr(c, 0.6), vol: 0.2 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, box, ease } = kit;
  const root = new THREE.Group();
  const r = rng(919);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x7ab0ea, horizonte: 0xffdcb0 }));
  root.add(chao(kit, { de: -20, ate: 20, deZ: -22, ateZ: 14, s: 1, f: (x, z, rr) => (rr() < 0.15 ? 0x8ac05a : 0x9ad068) }));
  root.add(flores(kit, 50, { x0: -9, x1: 9, z0: -8, z1: 6, evitar: (x, z) => Math.abs(x) < 4.5 && Math.abs(z) < 3 }));
  for (const [x, z, s] of [[-8, -7, 71], [7, -8, 72], [12, -5, 73], [-10, 1, 74]]) root.add(arvore(kit, x, z, { esc: 1, semente: s }));
  const b = new Batch({ radius: 0.04 });
  // casinha ao fundo
  for (let x = -2; x <= 2; x++) for (let y = 0; y < 3; y++) b.add(x, y + 0.5, -6, 1, 1, 1, (y === 1 && Math.abs(x) === 1) ? 0x6ab0d8 : (x === 0 && y < 2) ? 0x7a4a2a : jitter(0xf2e6d0, r, 0.04));
  for (let k = 0; k < 3; k++) b.add(0, 3.25 + k * 0.5, -6, 6 - k * 2, 0.5, 2.0, 0xc8503a);
  // mesa do café + bancos
  b.add(1.2, 0.95, 0, 2.6, 0.12, 1.2, 0xb8844a);
  for (const [x, z] of [[0.1, -0.45], [2.3, -0.45], [0.1, 0.45], [2.3, 0.45]]) b.add(x, 0.45, z, 0.12, 0.9, 0.12, 0x8a5a34);
  b.add(1.2, 0.5, -1.0, 2.6, 0.1, 0.5, 0x9a6a3a); for (const x of [-0.55, 2.95]) { b.add(x, 0.5, 0, 0.6, 0.1, 0.6, 0x9a6a3a); b.add(x, 0.25, 0, 0.12, 0.5, 0.12, 0x8a5a34); }
  // pão, xícaras, frutas
  b.add(1.2, 1.08, 0, 0.6, 0.18, 0.3, 0xd8a050); b.cube(0.4, 1.08, 0.2, 0.16, 0xffffff); b.cube(2.0, 1.08, -0.2, 0.16, 0xffffff); b.cube(1.7, 1.06, 0.25, 0.14, 0xe84a3a); b.cube(0.8, 1.06, -0.25, 0.14, 0xf2c94a);
  // banco da vovó
  b.add(-3.6, 0.5, -0.4, 1.6, 0.12, 0.6, 0x9a6a3a); b.add(-3.6, 0.95, -0.72, 1.6, 0.6, 0.1, 0x9a6a3a);
  root.add(b.build());
  const fam = [["pai", 0.6, -1.0, 0], ["mae", 1.8, -1.0, 0], ["menina", -0.55, 0, Math.PI / 2], ["menino", 2.95, 0, -Math.PI / 2]].map(([n, x, z, ry], i) => {
    const p = criar(THREE, kit, n, { semente: 930 + i }); p.root.position.set(x, 0.55, z); p.root.rotation.y = ry; root.add(p.root); return p;
  });
  const velha = criar(THREE, kit, "velha"); velha.root.position.set(-3.6, 0.55, -0.4); velha.root.rotation.y = 0.5; root.add(velha.root);
  const bib = new THREE.Group();
  const capa = box(0.5, 0.05, 0.36, 0x6a2e1e, { radius: 0.02 }); bib.add(capa);
  for (const s of [-1, 1]) { const pg = box(0.23, 0.04, 0.33, 0xe2d6b8, { radius: 0.01 }); pg.position.set(s * 0.12, 0.04, 0); bib.add(pg); }
  root.add(bib);
  const tex = textoGlow(THREE, "rgba(255,245,225,1)", "rgba(255,200,120,0.5)");
  const brilhos = [velha, ...fam].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })); root.add(s); return s; });
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.8, luz: 3, alcance: 5 });
  root.add(orbe.root, orbe.trilha);
  luzes(THREE, root, { ceuCor: 0xfff0d8, chaoCor: 0x8a9a5a, hemi: 1.2, solCor: 0xffe0b0, sol: 2.2, pos: [-5, 8, 10], area: 14 });

  let C = { inicio: 0, fim: 9 };
  const caminho = (t) => {
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const vovo = v3(-3.6, 2.0, -0.2), mesa = v3(1.2, 2.1, 0);
    if (u < 0.15) return v3(-6, 7, 3).lerp(vovo, ease.inOut(u / 0.15));
    if (u < 0.4) { const a = (u - 0.15) * 20; return vovo.clone().add(v3(Math.cos(a) * 0.9, Math.sin(a * 2) * 0.15, Math.sin(a) * 0.9)); }
    if (u < 0.55) { const k = ease.inOut((u - 0.4) / 0.15); return v3(-3.6 + 0.9 * Math.cos(5), 2.0, -0.2 + 0.9 * Math.sin(5)).lerp(mesa, k).add(v3(0, Math.sin(k * 3.14) * 0.8, 0)); }
    const a = (u - 0.55) * 16; return mesa.clone().add(v3(Math.cos(a) * 1.7, Math.sin(a * 2) * 0.15, Math.sin(a) * 1.3));
  };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    orbe.mover(caminho, t, { visivel: smooth(0, 0.04, u) });
    const acV = smooth(0.2, 0.32, u), acF = smooth(0.6, 0.75, u);
    velha.pose(t, { sentado: true, bracos: { lx: -0.9, lz: 0.25, le: 0, rx: -0.9, rz: -0.25, re: 0 }, cabeca: { pitch: 0.4 - 0.55 * acV * (1 - smooth(0.4, 0.5, u)), yaw: 0 }, expr: { smile: 0.4 + 0.5 * acV } });
    bib.position.copy(velha.root.position).add(v3(Math.sin(0.5) * 0.55, 0.62, Math.cos(0.5) * 0.55)); bib.rotation.set(0.5, 0.5, 0);
    fam.forEach((p, i) => p.pose(t + i, { sentado: true, bracos: { lx: -1.25, lz: -0.32, le: 0, rx: -1.25, rz: 0.32, re: 0 }, cabeca: { pitch: 0.38 - 0.5 * acF * (1 - smooth(0.85, 0.95, u)) }, expr: { smile: 0.35 + 0.55 * acF, fechados: 1 - acF } }));
    [velha, ...fam].forEach((p, i) => { const ac = i === 0 ? acV : acF; const pp = p.root.position.clone(); pp.y += 1.55; pp.x += Math.sin(p.root.rotation.y) * 0.25; pp.z += Math.cos(p.root.rotation.y) * 0.25; brilhos[i].position.copy(pp); brilhos[i].scale.setScalar(0.55 * ac * (1 + Math.sin(t * 5 + i) * 0.1)); brilhos[i].material.opacity = 0.8 * ac; });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // a vovó lendo a Bíblia e a luz chegando
      { de: 0, fn: plano(THREE, [0.2, 3.0, 5.8], [-0.4, 2.8, 5.0], [-3.2, 1.5, -0.4], [-3.5, 1.5, -0.4], 42) },
      // a família orando à mesa, a luz rodeando todos
      { de: 0.45, fn: plano(THREE, [2.2, 4.6, 12.5], [1.9, 4.2, 11.2], [1.2, 1.6, -0.4], [1.2, 1.6, -0.4], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
