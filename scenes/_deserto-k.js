// Acampamento no deserto ao amanhecer (maná) — base compartilhada das cenas k-mana / k-mana-2.
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
export { criar, planosProporcionais, plano };
export function montarDeserto(THREE, kit) {
  const { Batch, rng, jitter } = kit;
  const root = new THREE.Group(); const r = rng(616);
  const ceuM = ceu(THREE, { topo: 0x7ab0e8, horizonte: 0xffd8a8 }); root.add(ceuM);
  root.add(chao(kit, { de: -24, ate: 24, deZ: -30, ateZ: 14, s: 1, f: (x, z, rr) => (rr() < 0.1 ? 0xd8b47a : (Math.sin(x * 0.3) + Math.cos(z * 0.25)) > 0.8 ? 0xe8c890 : 0xe0bd84) }));
  const dunas = new Batch({ radius: 0.1 });
  for (let i = 0; i < 18; i++) { const x = -26 + i * 3 + (r() - 0.5) * 2, z = -22 - r() * 6, h = 1.5 + r() * 2.5; for (let k = 0; k < 3; k++) dunas.add(x, (h * (1 - k / 3)) / 2, z + k * 1.5, 3.5 - k * 0.6, h * (1 - k / 3), 2, jitter(0xdcb47c, r, 0.05)); }
  root.add(dunas.build());
  const tendas = new Batch({ radius: 0.04 }); const corT = [0xc8a878, 0xa86a4a, 0xe0d0b0, 0x8a6a8a];
  const TENDAS = [[-7, -6, 0], [-3.5, -9, 1], [2.5, -10, 2], [7, -7, 3], [-10, -2, 1], [10, -2, 0], [-6, -13, 2], [6, -14, 3]];
  for (const [x, z, i] of TENDAS) { for (let k = 0; k < 5; k++) tendas.add(x, 0.3 + k * 0.42, z, 3.2 - k * 0.62, 0.42, 2.6, jitter(corT[i], r, 0.04)); tendas.add(x, 0.5, z + 1.31, 0.7, 1.0, 0.05, 0x3a2a1a); }
  root.add(tendas.build());
  // maná caindo (duas camadas em loop) e no chão
  const mana = new THREE.Group();
  for (let c = 0; c < 2; c++) { const b = new Batch({ radius: 0.03, emissive: 0x333333 }); for (let i = 0; i < 260; i++) b.add((r() - 0.5) * 22, r() * 9, -10 + r() * 16, 0.16, 0.08, 0.16, r() < 0.5 ? 0xfffaf0 : 0xf4ead2, r() * 3); const m = b.build(); m.userData.off = c * 4.5; mana.add(m); }
  root.add(mana);
  const manaChao = new Batch({ radius: 0.02 }); for (let i = 0; i < 360; i++) manaChao.add((r() - 0.5) * 20, 0.04, -8 + r() * 14, 0.15, 0.06, 0.15, 0xfffaf0, r() * 3);
  const manaChaoM = manaChao.build(); root.add(manaChaoM);
  const L = luzes(THREE, root, { ceuCor: 0xfff0d8, chaoCor: 0xc8a070, hemi: 1.3, solCor: 0xffe0b8, sol: 2.4, pos: [-6, 10, 12], area: 18 });
  const nomes = ["hebreu1", "hebreu2", "hebreu3", "menino", "mae", "hebreu2", "hebreu1", "menina"];
  const povo = nomes.map((n, i) => { const b = criar(THREE, kit, n, { semente: 600 + i }); root.add(b.root); return b; });
  const cair = (t) => mana.children.forEach((m) => (m.position.y = 9 - ((t * 1.6 + m.userData.off) % 9)));
  return { root, mana, manaChaoM, povo, cair, L, TENDAS };
}
