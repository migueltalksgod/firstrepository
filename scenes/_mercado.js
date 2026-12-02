// Base do mercado antigo (ep7): rua de pedra, barracas com toldos, frutas, jarros, pães.
import { ceu, chao, luzes, criar, plano } from "../engine/lib/cenario.js";
export function montarMercado(THREE, kit) {
  const { Batch, rng, jitter, box } = kit;
  const root = new THREE.Group();
  const r = rng(717);
  root.add(ceu(THREE, { topo: 0x6aa0e0, horizonte: 0xffe0b8 }));
  root.add(chao(kit, { de: -18, ate: 18, deZ: -18, ateZ: 14, s: 1, f: (x, z, rr) => (rr() < 0.3 ? 0xb8a488 : 0xc8b496) }));
  const b = new Batch({ radius: 0.04 });
  const toldos = [0xd8584a, 0x4a8ad8, 0xe8b84a, 0x6ab86a, 0xb86ad8];
  const barracas = [[-4, -3], [0, -4], [4, -3]];
  barracas.forEach(([x, z], i) => {
    b.add(x, 0.5, z, 2.4, 1, 1.2, 0x8a5a34);
    for (const dx of [-1.1, 1.1]) b.add(x + dx, 1.4, z - 0.5, 0.12, 2.8, 0.12, 0x6a4a2a);
    for (let k = -2; k <= 2; k++) b.add(x + k * 0.5, 2.8, z - 0.1, 0.5, 0.12, 1.6, k % 2 ? toldos[i] : 0xf2ece2);
    for (let k = 0; k < 6; k++) b.cube(x - 0.9 + k * 0.36, 1.15, z + (k % 2) * 0.3 - 0.15, 0.28, [0xe0602a, 0x8ac83a, 0xf2c94a, 0x9a3a8a, 0xe8b46a][(k + i) % 5]);
  });
  for (let i = 0; i < 6; i++) b.add(-9 + i * 3.6, 0.45, -8, 0.6, 0.9, 0.6, 0xc8743a);
  // casas ao fundo
  for (let i = 0; i < 7; i++) { const h = 3 + (i % 3); for (let y = 0; y < h; y++) b.add(-12 + i * 4, y + 0.5, -11, 3.8, 1, 3, jitter(0xe8d8b8, r, 0.04)); }
  root.add(b.build());
  luzes(THREE, root, { ceuCor: 0xfff0d8, chaoCor: 0x9a8a6a, hemi: 1.25, solCor: 0xffe8c8, sol: 2.3, pos: [-5, 9, 12], area: 14 });
  return { root };
}
export { criar, plano };
