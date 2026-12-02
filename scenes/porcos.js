// Ep8: o chiqueiro. Dia nublado, cerca de madeira, lama, porcos voxel cor-de-rosa comendo
// num cocho. O filho, sujo e com fome, se ajoelha e come as vagens do cocho dos porcos.
import { ceu, chao, luzes, criar, plano } from "../engine/lib/cenario.js";

export function montarChiqueiro(THREE, kit) {
  const { Batch, rng, jitter, box } = kit;
  const root = new THREE.Group();
  const r = rng(828);
  root.add(ceu(THREE, { topo: 0x7a8494, horizonte: 0xc8c0b0 }));
  root.add(chao(kit, { de: -14, ate: 14, deZ: -14, ateZ: 12, s: 1, f: (x, z, rr) => (Math.hypot(x, z - 0.5) < 6 ? (rr() < 0.35 ? 0x5a4632 : 0x6a523a) : rr() < 0.2 ? 0x7a8a50 : 0x8a9a5a) }));
  const b = new Batch({ radius: 0.04 });
  for (let a = 0; a < 40; a++) { const ang = (a / 40) * Math.PI * 2; b.add(Math.cos(ang) * 6.5, 0.7, 0.5 + Math.sin(ang) * 6.5, 0.18, 1.4, 0.18, 0x7a5a3a); }
  for (const y of [0.5, 1.1]) for (let a = 0; a < 40; a++) { const ang = (a / 40) * Math.PI * 2 + 0.08; b.add(Math.cos(ang) * 6.5, y, 0.5 + Math.sin(ang) * 6.5, 0.9, 0.1, 0.1, 0x8a6a4a, -ang); }
  // cocho com vagens
  b.add(-1.4, 0.3, 0, 2.6, 0.5, 0.8, 0x6a4a2a);
  for (let k = 0; k < 10; k++) b.add(-2.4 + k * 0.22, 0.6, (r() - 0.5) * 0.4, 0.18, 0.08, 0.5, 0x8a9a3a, r());
  // celeiro velho
  for (let y = 0; y < 4; y++) b.add(4, y + 0.5, -8, 6, 1, 4, jitter(0x8a5a4a, r, 0.06));
  root.add(b.build());
  const porcos = [[-2.2, 0.9, 0.2], [-0.6, 1.0, -0.4], [2, -2, 1.2], [-3, -3, 2.2], [1.5, 3, 4]].map(([x, z, ry]) => {
    const g = new THREE.Group();
    const corpo = box(1.3, 0.8, 0.85, 0xf0a0a8, { radius: 0.2 }); corpo.position.y = 0.6; g.add(corpo);
    const cab = box(0.6, 0.55, 0.6, 0xf0a0a8, { radius: 0.15 }); cab.position.set(0.85, 0.7, 0); g.add(cab);
    const foc = box(0.15, 0.25, 0.32, 0xe07a8a, { radius: 0.05 }); foc.position.set(1.18, 0.62, 0); g.add(foc);
    for (const s of [-1, 1]) { const o = box(0.12, 0.18, 0.15, 0xe07a8a, { radius: 0.03 }); o.position.set(0.8, 1.05, s * 0.22); g.add(o); }
    for (const [px, pz] of [[0.4, 0.3], [0.4, -0.3], [-0.4, 0.3], [-0.4, -0.3]]) { const p = box(0.18, 0.35, 0.18, 0xe08a94, { radius: 0.04 }); p.position.set(px, 0.17, pz); g.add(p); }
    g.position.set(x, 0, z); g.rotation.y = ry;
    root.add(g);
    return g;
  });
  luzes(THREE, root, { ceuCor: 0xd8dce0, chaoCor: 0x6a5a40, hemi: 1.2, solCor: 0xe8e4d8, sol: 1.6, pos: [-5, 9, 10], area: 12 });
  function atualizar(t) {
    porcos.forEach((g, i) => { g.children[1].rotation.z = -0.2 + Math.sin(t * 3 + i) * 0.15; g.position.y = Math.abs(Math.sin(t * 2 + i)) * 0.02; });
  }
  return { root, atualizar };
}

export const perfil = { id: "porcos", nome: "Comendo a comida dos porcos", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const chq = montarChiqueiro(THREE, kit);
  const root = chq.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const filho = criar(THREE, kit, "filhoSujo");
  root.add(filho.root);
  const vagem = box(0.16, 0.08, 0.45, 0x8a9a3a, { radius: 0.03 });
  root.add(vagem);
  let C = { inicio: 0, fim: 6 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    chq.atualizar(t);
    const ajoelha = smooth(0.1, 0.3, u);
    const come = smooth(0.4, 0.55, u);
    filho.root.position.set(-1.4, -0.9 * ajoelha, 1.45);
    filho.root.rotation.y = Math.PI;
    filho.pose(t, {
      lean: 0.2 + 0.15 * ajoelha,
      bracos: { lx: -0.4, lz: 0.1, le: 0, rx: -0.6 - 1.4 * come + Math.max(0, Math.sin(t * 5)) * 0.2 * come, rz: -0.1 + 0.25 * come, re: 0 },
      cabeca: { pitch: 0.35 - 0.2 * come },
      expr: { triste: 1, smile: 0, aberta: 0.3 * come },
    });
    vagem.position.copy(come > 0.5 ? filho.root.position.clone().add(v3(0.15, 2.85, -0.45)) : v3(-1.2, 0.65, 0.1));
    vagem.rotation.set(0.4, 0, 0.3);
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    const D = fim - inicio;
    return [
      { inicio, fim: inicio + D * 0.4, fn: plano(THREE, [5, 4.5, 9], [4.4, 4.2, 8], [-1, 1.4, 0.8], [-1, 1.5, 0.8], 42) },
      { inicio: inicio + D * 0.4, fim, fn: plano(THREE, [-4.6, 5.2, -6.5], [-4.2, 5.0, -6.0], [-1.4, 1.8, 1.2], [-1.4, 1.9, 1.2], 42) },
    ];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
