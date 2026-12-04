// Lago com píer de madeira (ep20): água azul, margem com árvores, píer onde o Miguel e o avô sentam para pescar.
import { ceu, chao, luzes, criar, arvore, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { textoGlow } from "./_luz.js";
export { criar, planosProporcionais, plano };
export function montarLagoAvo(THREE, kit, { tarde = false } = {}) {
  const { Batch, rng, jitter, box } = kit;
  const root = new THREE.Group();
  const r = rng(2003);
  root.add(ceu(THREE, tarde ? { topo: 0x6a6ad0, horizonte: 0xffa060 } : { topo: 0x6ab0f0, horizonte: 0xeef6ff }));
  root.add(chao(kit, { de: -20, ate: 20, deZ: 4, ateZ: 16, s: 1, f: (x, z, rr) => jitter(0x7cc25a, rr, 0.06) }));
  const agua = new THREE.Mesh(new THREE.PlaneGeometry(120, 80), new THREE.MeshStandardMaterial({ color: tarde ? 0x3a5a9a : 0x3a8ac8, roughness: 0.2, metalness: 0.2 })); agua.rotation.x = -Math.PI / 2; agua.position.set(0, -0.05, -36); root.add(agua);
  const b = new Batch({ radius: 0.03 });
  for (let z = 6; z >= -6; z -= 0.8) b.add(0, 0.5, z, 3.2, 0.2, 0.75, jitter(0x9a6a3a, r, 0.06));
  for (const x of [-1.5, 1.5]) for (let z = 5; z >= -6; z -= 3) b.add(x, 0.0, z, 0.3, 1.2, 0.3, 0x6a4024);
  for (let i = 0; i < 12; i++) b.add(-24 + i * 4.5, 1.5 + r() * 2, -40 - r() * 5, 6, 3 + r() * 4, 4, tarde ? 0x3a4a5a : 0x5a8a5a);
  root.add(b.build());
  for (const [x, z, s] of [[-6, 7, 81], [6, 8, 82], [-11, 9, 83], [10, 6, 84]]) root.add(arvore(kit, x, z, { esc: 1.1, semente: s }));
  const balde = new THREE.Group(); const bb = box(0.6, 0.6, 0.6, 0x4a6a9a, { radius: 0.08 }); bb.position.y = 0.3; balde.add(bb);
  for (let i = 0; i < 4; i++) { const p = box(0.15, 0.12, 0.4, [0xc8c8d0, 0xe8a04a, 0xc8c8d0, 0xa8b8c8][i], { radius: 0.04 }); p.position.set(-0.15 + (i % 2) * 0.3, 0.62, -0.1 + (i > 1 ? 0.2 : 0)); p.rotation.y = i; balde.add(p); }
  balde.position.set(1.0, 0.6, 0.8); root.add(balde);
  if (tarde) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,220,160,1)", "rgba(255,140,60,0.5)"), transparent: true, depthWrite: false, toneMapped: false })); s.position.set(-4, 4, -60); s.scale.setScalar(18); root.add(s); }
  luzes(THREE, root, tarde ? { ceuCor: 0xffd8b0, chaoCor: 0x8a7a5a, hemi: 1.1, solCor: 0xffb070, sol: 2.2, pos: [-4, 6, -10], area: 14 } : { ceuCor: 0xfff4e0, chaoCor: 0x8aa060, hemi: 1.25, solCor: 0xfff0d0, sol: 2.4, pos: [-5, 10, 10], area: 14 });
  const frente = new THREE.PointLight(0xffe0c0, 3, 14, 1.2); frente.position.set(0, 4, 4); root.add(frente);
  return { root, agua };
}
export function vara(THREE, kit) {
  const g = new THREE.Group();
  const v = kit.box(0.06, 0.06, 3.2, 0x5a3a20); v.position.z = -1.6; g.add(v);
  const linha = kit.box(0.015, 2.2, 0.015, 0xeeeeee); linha.position.set(0, -1.0, -3.2); g.add(linha);
  return g;
}
