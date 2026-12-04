// Ep19: "A father once said it to Jesus. 'Lord, I believe; help thou mine unbelief.'" (Mc 9:24)
// Numa rua de vila, um pai ajoelhado diante de Jesus, abraçando o filho; ele chora e levanta as mãos; Jesus se inclina e toca o menino.
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
export const perfil = { id: "pai-cre", nome: "Eu creio, ajuda a minha incredulidade", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01 } = kit;
  const root = new THREE.Group();
  const r = rng(1921);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x6aa0e0, horizonte: 0xffe6b8 }));
  root.add(chao(kit, { de: -16, ate: 16, deZ: -12, ateZ: 14, s: 1, f: (x, z, rr) => jitter(0xd8c49a, rr, 0.06) }));
  const b = new Batch({ radius: 0.05 });
  for (const [x0, w] of [[-9, 5], [-2, 4], [5, 5]]) for (let x = 0; x < w; x++) for (let y = 0; y < 4; y++) b.add(x0 + x, y + 0.5, -6, 1, 1, 1, (y === 1 && x === 1) ? 0x3a2a1a : jitter(0xe6d6b0, r, 0.05));
  root.add(b.build());
  luzes(THREE, root, { ceuCor: 0xfff4e0, chaoCor: 0xc8b088, hemi: 1.2, solCor: 0xfff0d0, sol: 2.2, pos: [-5, 9, 10], area: 14 });
  const jesus = criar(THREE, kit, "jesus"), pai = criar(THREE, kit, "hebreu1"), filho = criar(THREE, kit, "menino");
  const povo = ["hebreu2", "hebreu3"].map((n, i) => { const p = criar(THREE, kit, n, { semente: 1930 + i }); p.root.position.set(-3.2 + i * 6.6, 0, -2.4); p.root.rotation.y = i ? -0.6 : 0.6; root.add(p.root); return p; });
  root.add(jesus.root, pai.root, filho.root);
  let C = { inicio: 0, fim: 10 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const clama = smooth(0.45, 0.6, u), toca = smooth(0.75, 0.88, u);
    jesus.root.position.set(-1.2, 0, 0.2); jesus.root.rotation.y = Math.PI / 2 - 0.2;
    jesus.pose(t, { lean: 0.15 * toca, bracos: { lx: -0.3, lz: 0.1, le: 0, rx: -0.3 - 0.9 * toca, rz: -0.1, re: 0.3 * toca }, cabeca: { pitch: 0.3 }, expr: { smile: 0.75 } });
    pai.root.position.set(1.7, -0.75, 0.4); pai.root.rotation.y = -Math.PI / 2 - 0.2;
    pai.pose(t, { sentado: true, lean: 0.2 - 0.2 * clama, bracos: { lx: -1.0 - 1.4 * clama, lz: -0.3, le: 0.6 * (1 - clama), rx: -1.0 - 1.4 * clama, rz: 0.3, re: 0.6 * (1 - clama) }, cabeca: { pitch: -0.3 * clama }, expr: { triste: 0.7, lagrima: 1, smile: 0.4 * toca } });
    filho.root.position.set(0.6, 0, 1.2); filho.root.rotation.y = -Math.PI / 2;
    filho.pose(t, { bracos: { lx: 0.05, lz: 0.1, le: 0, rx: 0.05, rz: -0.1, re: 0 }, cabeca: { pitch: 0.3 * (1 - toca) - 0.2 * toca }, expr: { fechados: 1 - toca, triste: 0.5 * (1 - toca), smile: 0.8 * toca } });
    povo.forEach((p, i) => p.pose(t + i, { expr: { smile: 0.2 } }));
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.6, 3.0, 8.6], [0.4, 2.9, 7.8], [0, 1.6, 0.4], [0, 1.6, 0.4], 44) },
      { de: 0.45, fn: plano(THREE, [-0.2, 2.4, 6.2], [0.0, 2.3, 5.6], [0.9, 1.5, 0.6], [0.9, 1.6, 0.6], 42) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
