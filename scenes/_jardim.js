// Jardim do Éden (ep16), sem a queda: gramado, rio, árvores frutíferas grandes, flores, luz de fim de tarde
// ("in the cool of the day"). Uma árvore grande no centro (x=0, z=-2) serve de esconderijo para o Adão.
import { ceu, chao, luzes, criar, arvore, flores, planosProporcionais, plano } from "../engine/lib/cenario.js";
export { criar, planosProporcionais, plano };

export function montarJardim(THREE, kit) {
  const { Batch, rng, jitter } = kit;
  const root = new THREE.Group();
  const r = rng(1717);
  root.add(ceu(THREE, { topo: 0x6a9ae0, horizonte: 0xffd0a0 }));
  const rio = (x, z) => Math.abs(z + 9 + Math.sin(x * 0.3) * 1.5) < 1.3;
  root.add(chao(kit, { de: -22, ate: 22, deZ: -26, ateZ: 14, s: 1, f: (x, z, rr) => (rio(x, z) ? 0x4aa8e0 : jitter(rr() < 0.12 ? 0x5aae42 : 0x6cc050, rr, 0.06)) }));
  root.add(flores(kit, 120, { x0: -14, x1: 14, z0: -16, z1: 8, evitar: (x, z) => rio(x, z) || (Math.abs(x) < 2.2 && Math.abs(z + 2) < 2.2) }));
  // árvore grande do esconderijo: tronco grosso + copa larga com frutas
  const b = new Batch({ radius: 0.05 });
  for (let y = 0; y < 7; y++) b.add(0, y * 0.6 + 0.3, -2, 1.5, 0.6, 1.5, jitter(0x7a4a2a, r, 0.06));
  for (let a = -4; a <= 4; a++) for (let c = -3; c <= 4; c++) for (let d = -4; d <= 4; d++) {
    if (Math.hypot(a, c * 1.3, d) > 4.3 || r() < 0.1) continue;
    const fruta = r() < 0.06;
    b.cube(a * 0.6, 5.8 + c * 0.6, -2 + d * 0.6, fruta ? 0.45 : 0.62, fruta ? 0xe0302a : jitter([0x4f9a3c, 0x5fae45, 0x438a33][(a + d + 9) % 3], r, 0.06));
  }
  // arbustos baixos ao lado da árvore
  for (const [x, z] of [[-2.4, -1.2], [2.2, -1.0], [-1.4, 0.2]]) for (let k = 0; k < 7; k++) b.cube(x + (r() - 0.5) * 1.2, 0.4 + r() * 0.6, z + (r() - 0.5) * 0.9, 0.7, jitter(0x3f8a33, r, 0.08));
  root.add(b.build());
  for (const [x, z, s] of [[-8, -6, 41], [7, -7, 42], [-12, -2, 43], [11, -1, 44], [-4, -15, 45], [9, -15, 46], [14, -10, 47], [-15, -11, 48]]) root.add(arvore(kit, x, z, { esc: 1.1, semente: s }));
  luzes(THREE, root, { ceuCor: 0xfff0d8, chaoCor: 0x6a8a50, hemi: 1.25, solCor: 0xffd8a8, sol: 2.2, pos: [-7, 8, 10], area: 18 });
  return { root };
}

// folhas costuradas por cima da túnica do Adão (Gn 3:7)
export function vestirFolhas(kit, b) {
  const cores = [0x4f9a3c, 0x5fae45, 0x3f8a33];
  for (let i = 0; i < 7; i++) {
    const f = kit.box(0.42, 0.5, 0.12, cores[i % 3], { radius: 0.06 });
    const a = (i / 7) * Math.PI * 2;
    f.position.set(Math.sin(a) * 0.5, 0.15, Math.cos(a) * 0.32); f.rotation.y = a;
    b.tronco.add(f);
  }
}
