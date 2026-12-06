// Ep6: o jovem rico. Estrada de terra num campo, fim de tarde. O jovem (túnica roxa e dourada),
// com um camelo carregado de baús de ouro, ajoelha-se diante de Jesus: "Quero a vida eterna".
// [acao: recusa] -> Jesus aponta para os pobres à beira da estrada e estende a mão ("venha, siga-Me").
// O jovem olha para o ouro, balança a cabeça, vira as costas e vai embora, triste, puxando o camelo.
// Jesus o olha ir, com carinho.
import { ceu, chao, luzes, criar, arvore, plano } from "../engine/lib/cenario.js";

export const perfil = { id: "jovem-rico", nome: "O jovem rico", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + 0.4, vol: 0.15 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01, box, ease } = kit;
  const root = new THREE.Group();
  const r = rng(626);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x5a8ad8, horizonte: 0xffc890 }));
  root.add(chao(kit, { de: -22, ate: 22, deZ: -26, ateZ: 14, s: 1, f: (x, z, rr) => (Math.abs(x - Math.sin(z * 0.2) * 1.5) < 1.6 ? (rr() < 0.2 ? 0xc0a27a : 0xceb088) : rr() < 0.15 ? 0x8ab85a : 0x9ac868) }));
  // colinas, oliveiras e pedras
  const col = new Batch({ radius: 0.2 });
  for (let i = 0; i < 12; i++) { const x = -24 + i * 4.4, h = 2 + r() * 3; col.add(x, h / 2 - 0.3, -24, 6, h, 5, jitter(0x7aa850, r, 0.06)); }
  for (let i = 0; i < 14; i++) { const x = (r() < 0.5 ? -1 : 1) * (4 + r() * 12), z = -15 + r() * 22; col.add(x, 0.25, z, 0.7 + r() * 0.6, 0.5, 0.7, 0x9a9080); }
  root.add(col.build());
  for (const [x, z, s] of [[-8, -6, 21], [9, -9, 22], [-12, 3, 23], [12, 4, 24]]) root.add(arvore(kit, x, z, { esc: 0.9, semente: s, folhas: [0x7a9a4a, 0x6a8a40, 0x8aa858] }));
  // camelo carregado de baús de ouro
  const camelo = new THREE.Group();
  const bege = 0xd8b078;
  const partes = [[2.2, 1.1, 0.9, bege, 0, 2.1, 0], [0.7, 0.7, 0.7, bege, 0.6, 2.9, 0], [0.4, 1.2, 0.4, bege, 1.3, 2.7, 0], [0.7, 0.45, 0.5, bege, 1.6, 3.35, 0]];
  for (const [x, z] of [[-0.8, -0.3], [-0.8, 0.3], [0.8, -0.3], [0.8, 0.3]]) partes.push([0.25, 1.6, 0.25, 0xc8a068, x, 0.8, z]);
  partes.forEach(([sx, sy, sz, c, x, y, z]) => { const b = box(sx, sy, sz, c, { radius: 0.08 }); b.position.set(x, y, z); camelo.add(b); });
  for (const s of [-1, 1]) {
    const bau = box(0.8, 0.6, 0.5, 0x7a4a22, { radius: 0.04 }); bau.position.set(-0.3, 2.0, s * 0.72); camelo.add(bau);
    const ouro = box(0.7, 0.18, 0.42, 0xf2c94a, { radius: 0.03, emissive: 0x6a4a00 }); ouro.position.set(-0.3, 2.38, s * 0.72); camelo.add(ouro);
  }
  camelo.scale.setScalar(0.85);
  root.add(camelo);
  // pobres à beira da estrada
  const pobres = ["hebreu3", "menino", "mae"].map((n, i) => { const b = criar(THREE, kit, n, { semente: 640 + i }); root.add(b.root); return b; });
  const jesus = criar(THREE, kit, "jesus");
  const jovem = criar(THREE, kit, "jovemRico");
  const disc = ["hebreu1", "hebreu2"].map((n, i) => { const b = criar(THREE, kit, n, { semente: 650 + i }); root.add(b.root); return b; });
  root.add(jesus.root, jovem.root);
  const bolsa = box(0.4, 0.45, 0.3, 0xa87a2a, { radius: 0.08 });
  jovem.bracos[0].segura.add(bolsa);
  bolsa.position.set(0, -0.2, 0);
  luzes(THREE, root, { ceuCor: 0xfff0d8, chaoCor: 0x8a9a5a, hemi: 1.25, solCor: 0xffd8a0, sol: 2.4, pos: [-6, 8, 12], area: 16 });

  let M = { recusa: null };
  let C = { inicio: 0, fim: 10 };
  function atualizar(t, { marcos, inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const tr = marcos?.recusa ?? M.recusa ?? C.inicio + (C.fim - C.inicio) * 0.4;
    const D2 = Math.max(1, C.fim - tr);
    const q = clamp01((t - tr) / D2);
    const chega = ease.inOut(clamp01((t - C.inicio) / Math.max(0.5, (tr - C.inicio) * 0.55)));
    const ajoelha = smooth(C.inicio + (tr - C.inicio) * 0.55, C.inicio + (tr - C.inicio) * 0.75, t) * (1 - smooth(0.25, 0.35, q));
    const aponta = smooth(0.0, 0.12, q) * (1 - smooth(0.45, 0.55, q));
    const nega = smooth(0.3, 0.38, q) * (1 - smooth(0.5, 0.55, q));
    const vai = ease.inOut(smooth(0.5, 1, q));

    jesus.root.position.set(0, 0, -1);
    jesus.root.rotation.y = 0.15 - 0.3 * vai;
    jesus.pose(t, {
      bracos: { lx: -0.1 - 1.3 * aponta, lz: 0.15 + 0.6 * aponta, le: 0, rx: -0.15 - 1.1 * smooth(0.12, 0.25, q) * (1 - smooth(0.45, 0.55, q)), rz: -0.12, re: 0 },
      cabeca: { pitch: 0.2 * ajoelha, yaw: -0.3 * vai },
      expr: { smile: 0.6 - 0.3 * vai, triste: 0.5 * vai },
    });
    disc.forEach((b, i) => { b.root.position.set(-2.8 - i * 0.5, 0, -2.0 - i * 0.6); b.root.rotation.y = 0.5; b.pose(t + i, { expr: { smile: 0.5 } }); });
    // o jovem: chega andando, ajoelha; depois balança a cabeça, vira e vai embora (triste)
    const z0 = 7 - 4.6 * chega;
    jovem.root.position.set(0.3 + vai * 1.5, -0.55 * ajoelha, z0 + vai * 9);
    jovem.root.rotation.y = vai > 0.02 ? 0.15 : Math.PI + 0.1;
    jovem.pose(t, {
      andar: (chega > 0.01 && chega < 0.99) || (vai > 0.02 && vai < 0.98) ? 0.8 : 0, fase: t * 1.0,
      lean: 0.3 * ajoelha,
      bracos: { lx: -0.4 - 0.6 * ajoelha, lz: 0.1, le: 0, rx: -0.2 - 0.9 * ajoelha, rz: -0.1, re: 0 },
      cabeca: { yaw: Math.sin(t * 9) * 0.3 * nega, pitch: -0.25 * ajoelha + 0.35 * vai },
      expr: { smile: 0.6 * (1 - q), triste: smooth(0.3, 0.45, q), bravo: 0 },
    });
    camelo.position.set(1.2 + vai * 1.5, 0, z0 + 2.6 + vai * 9);
    camelo.rotation.y = vai > 0.02 ? -Math.PI / 2 + 0.15 : Math.PI / 2;
    // pobres sentados à beira da estrada
    pobres.forEach((b, i) => {
      b.root.position.set(-3.2 - i * 0.9, 0, 1.0 + i * 0.7);
      b.root.rotation.y = 1.2;
      b.pose(t + i, { sentado: true, bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.2 - 0.9 * aponta, rz: -0.1, re: 0 }, cabeca: { pitch: -0.1 }, expr: { smile: 0.2 + 0.4 * aponta, triste: 0.3 } });
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    M = { recusa: marcos?.recusa ?? null };
    const tr = M.recusa ?? inicio + (fim - inicio) * 0.4;
    const D2 = fim - tr;
    return [
      // aberto: a estrada, o jovem com o camelo chegando até Jesus
      { inicio, fim: inicio + (tr - inicio) * 0.5, fn: plano(THREE, [-6.5, 4.2, 10], [-5.6, 3.8, 9], [0.5, 1.8, 2], [0.5, 1.9, 1.2], 44) },
      // ajoelhado diante de Jesus
      { inicio: inicio + (tr - inicio) * 0.5, fim: tr, fn: plano(THREE, [5.6, 5.2, 8.2], [5.1, 5.0, 7.6], [-0.1, 2.2, 0.2], [-0.1, 2.3, 0.2], 40) },
      // Jesus aponta para os pobres; o jovem balança a cabeça
      { inicio: tr, fim: tr + D2 * 0.5, fn: plano(THREE, [-5.0, 3.2, 6.0], [-4.5, 3.1, 5.4], [-0.8, 1.8, 0.8], [-0.8, 1.9, 0.8], 44) },
      // ele vai embora; Jesus olha
      { inicio: tr + D2 * 0.5, fim, fn: plano(THREE, [2.6, 3.6, -6.4], [2.4, 3.5, -6.0], [0.6, 1.6, 5], [1.2, 1.6, 7], 46) },
    ];
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
