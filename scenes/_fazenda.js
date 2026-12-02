// Base da casa do pai (ep8): fazenda antiga — casa de pedra com telhado de palha, cerca,
// oliveiras, ovelhas, estrada de terra que vai até o horizonte.
import { ceu, chao, luzes, criar, arvore, plano } from "../engine/lib/cenario.js";
export function montarFazenda(THREE, kit, { tarde = false } = {}) {
  const { Batch, rng, jitter, box } = kit;
  const root = new THREE.Group();
  const r = rng(808);
  root.add(ceu(THREE, tarde ? { topo: 0x6a7ad0, horizonte: 0xffb878 } : { topo: 0x6aa8ea, horizonte: 0xffe6c0 }));
  root.add(chao(kit, { de: -24, ate: 24, deZ: -30, ateZ: 30, s: 1, f: (x, z, rr) => (Math.abs(x + Math.sin(z * 0.15) * 2) < 1.4 ? (rr() < 0.2 ? 0xbfa27a : 0xceb088) : rr() < 0.12 ? 0x8ab85a : 0x9ac868) }));
  const b = new Batch({ radius: 0.05 });
  // casa
  const hx = 5, hz = -1;
  for (let x = 0; x < 5; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) {
    if (x > 0 && x < 4 && z > 0 && z < 3) continue;
    const porta = z === 3 && x === 2 && y < 2, jan = y === 2 && z === 3 && (x === 1 || x === 3);
    if (porta) continue;
    b.add(hx - 2 + x, y + 0.5, hz - 1.5 + z, 1, 1, 1, jan ? 0x4a3a2a : jitter(0xe0cfae, r, 0.05));
  }
  for (let k = 0; k < 3; k++) b.add(hx, 4.2 + k * 0.5, hz, 5.6 - k * 1.6, 0.5, 4.6, jitter(0xc8a050, r, 0.05));
  // cerca
  for (let z = -10; z <= 8; z += 1.2) b.add(-3.5, 0.6, z, 0.15, 1.2, 0.15, 0x8a5a34);
  b.add(-3.5, 0.95, -1, 0.1, 0.12, 18, 0x8a5a34);
  b.add(-3.5, 0.5, -1, 0.1, 0.12, 18, 0x8a5a34);
  root.add(b.build());
  for (const [x, z, s] of [[9, -6, 61], [-8, -8, 62], [10, 4, 63], [-10, 4, 64]]) root.add(arvore(kit, x, z, { esc: 1, semente: s, folhas: [0x7a9a4a, 0x6a8a40] }));
  // ovelhas
  for (const [x, z] of [[-6, -3], [-7, 0], [-5.5, 2]]) {
    const o = box(0.9, 0.6, 1.2, 0xf4f0e8, { radius: 0.14 }); o.position.set(x, 0.7, z); root.add(o);
    const c = box(0.4, 0.4, 0.4, 0x3a3030, { radius: 0.08 }); c.position.set(x, 0.9, z + 0.7); root.add(c);
  }
  const L = luzes(THREE, root, tarde ? { ceuCor: 0xffe0c0, chaoCor: 0x8a9a5a, hemi: 1.2, solCor: 0xffc890, sol: 2.4, pos: [-6, 6, 12], area: 18 } : { ceuCor: 0xfff0d8, chaoCor: 0x8a9a5a, hemi: 1.25, solCor: 0xfff0d0, sol: 2.4, pos: [-6, 9, 12], area: 18 });
  return { root, L, casa: { x: hx, z: hz + 2.5 } };
}
export { criar, plano };
