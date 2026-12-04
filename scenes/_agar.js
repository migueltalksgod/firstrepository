// Deserto de Berseba (ep18): areia, dunas, arbustos secos, sol forte; poço opcional (Gn 21:19).
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
export { criar, planosProporcionais, plano };
export function montarBerseba(THREE, kit, { tarde = false } = {}) {
  const { Batch, rng, jitter, box } = kit;
  const root = new THREE.Group();
  const r = rng(1818);
  root.add(ceu(THREE, tarde ? { topo: 0x6a7ad0, horizonte: 0xffa870 } : { topo: 0x6aa8e8, horizonte: 0xfff0c8 }));
  root.add(chao(kit, { de: -26, ate: 26, deZ: -30, ateZ: 16, s: 1, f: (x, z, rr) => jitter(rr() < 0.12 ? 0xd0a060 : 0xe2bc7c, rr, 0.05) }));
  const b = new Batch({ radius: 0.06 });
  for (let i = 0; i < 16; i++) { const x = -26 + i * 3.5 + r() * 2, z = -12 - r() * 12, h = 1 + r() * 3; b.add(x, h / 2, z, 4 + r() * 3, h, 3, jitter(0xd8b070, r, 0.05)); }
  for (let i = 0; i < 10; i++) b.add(-14 + r() * 28, 0.25, -6 + r() * 14, 0.6 + r() * 0.5, 0.5, 0.6, jitter(0xa8906a, r, 0.08));
  root.add(b.build());
  luzes(THREE, root, tarde ? { ceuCor: 0xffe0c0, chaoCor: 0xc8a070, hemi: 1.2, solCor: 0xffc080, sol: 2.4, pos: [-7, 7, 10], area: 18 }
    : { ceuCor: 0xfff4e0, chaoCor: 0xc8a070, hemi: 1.25, solCor: 0xfff0d0, sol: 2.6, pos: [-6, 10, 10], area: 18 });
  return { root };
}
// arbusto seco (y=0): galhos marrons + algumas folhas verde-acinzentadas
export function arbusto(THREE, kit, semente = 1) {
  const { Batch, rng, jitter } = kit;
  const r = rng(300 + semente);
  const b = new Batch({ radius: 0.04 });
  for (let k = 0; k < 14; k++) { const a = r() * 6.28, d = r() * 0.9; b.add(Math.cos(a) * d, 0.5 + r() * 1.3, Math.sin(a) * d, 0.6, 0.5, 0.6, jitter(k % 3 ? 0x7a8a50 : 0x8a6a40, r, 0.1)); }
  for (let k = 0; k < 5; k++) b.add((r() - 0.5) * 0.6, 0.35, (r() - 0.5) * 0.6, 0.15, 0.7, 0.15, 0x6a4a2a, r());
  return b.build();
}
export function odre(THREE, kit, cheio = 1) {
  const g = new THREE.Group();
  const c = kit.box(0.5, 0.42 * (0.4 + 0.6 * cheio), 0.34, 0x8a5a34, { radius: 0.12 }); c.position.y = 0.2; g.add(c);
  const bico = kit.box(0.12, 0.16, 0.12, 0x6a4024, { radius: 0.03 }); bico.position.set(0.22, 0.32, 0); g.add(bico);
  return g;
}
export function poco(THREE, kit) {
  const { Batch } = kit;
  const g = new THREE.Group();
  const b = new Batch({ radius: 0.05 });
  for (let a = 0; a < 14; a++) { const ang = (a / 14) * Math.PI * 2; b.add(Math.cos(ang) * 1.1, 0.4, Math.sin(ang) * 1.1, 0.5, 0.8, 0.5, a % 2 ? 0x9a8a72 : 0xaa9a80); }
  g.add(b.build());
  const agua = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.1, 20), new THREE.MeshStandardMaterial({ color: 0x3a9ad8, emissive: 0x0a3a6a, roughness: 0.2 }));
  agua.position.y = 0.6; g.add(agua);
  return g;
}
