// Cenáculo (ep19): sala de pedra à noite, lamparinas, mesa baixa, janela pequena, porta de madeira trancada (tranca).
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { textoGlow } from "./_luz.js";
export { criar, planosProporcionais, plano };
export function montarCenaculo(THREE, kit) {
  const { Batch, rng, jitter, box } = kit;
  const root = new THREE.Group();
  const r = rng(1919);
  const b = new Batch({ radius: 0.04 });
  for (let x = -8; x <= 8; x++) for (let z = -6; z <= 9; z++) b.add(x, -0.1, z, 1, 0.2, 1, jitter(0x8a7a64, r, 0.06));
  for (let x = -8; x <= 8; x++) for (let y = 0; y < 7; y++) { const jan = x >= 3 && x <= 4 && y >= 3 && y <= 4; if (!jan) b.add(x, y + 0.5, -6, 1, 1, 0.6, jitter(0xb8a488, r, 0.05)); }
  for (let z = -6; z <= 9; z++) for (let y = 0; y < 7; y++) { b.add(-8, y + 0.5, z, 0.6, 1, 1, jitter(0xb09c80, r, 0.05)); const porta = z >= -1 && z <= 0 && y < 3; b.add(8, y + 0.5, z, 0.6, 1, 1, porta ? 0x6a4024 : jitter(0xb09c80, r, 0.05)); }
  for (let x = -8; x <= 8; x++) for (let y = 0; y < 7; y++) b.add(x, y + 0.5, 9.6, 1, 1, 0.6, jitter(0xb0a088, r, 0.05));
  b.add(7.6, 1.5, -0.5, 0.2, 0.2, 2.4, 0x3a2a1a); // tranca da porta
  for (let x = -8; x <= 8; x += 2) for (let z = -6; z <= 9; z += 2) b.add(x, 7.1, z, 2, 0.2, 2, 0x6a5a4a);
  for (let x = -7; x <= 7; x += 3.5) b.add(x, 6.8, 1.5, 0.6, 0.4, 15, 0x5a4030); // vigas
  b.add(0, 0.6, -2.4, 5.0, 0.15, 1.6, 0x7a5434); for (const x of [-2.2, 2.2]) b.add(x, 0.3, -2.4, 0.3, 0.6, 1.2, 0x5a3a20); // mesa baixa
  b.cube(-1.2, 0.75, -2.4, 0.3, 0xd8a050); b.cube(0.8, 0.75, -2.3, 0.25, 0x8a3a5a);
  for (let i = 0; i < 6; i++) b.add(-5 + i * 2, 0.15, 1.5 + (i % 2) * 0.3, 1.2, 0.3, 1.2, [0xa83a3a, 0x3a6aa8, 0xb89a3a][i % 3]); // almofadas
  for (let x = 3; x <= 4; x++) for (let y = 3; y <= 4; y++) b.add(x, y + 0.5, -6.2, 1, 1, 0.1, 0x1a2350);
  root.add(b.build());
  const tex = textoGlow(THREE, "rgba(255,210,130,1)", "rgba(255,150,60,0.45)");
  for (const [x, z] of [[-6, -5], [5.5, -5], [-6, 6]]) {
    const l = box(0.4, 0.2, 0.3, 0xa87a4a, { radius: 0.05 }); l.position.set(x, 3.2, z); root.add(l);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false })); s.position.set(x, 3.45, z); s.scale.setScalar(0.7); root.add(s);
    const p = new THREE.PointLight(0xffb060, 5, 9, 1.5); p.position.set(x, 3.4, z + 0.4); root.add(p);
  }
  root.add(new THREE.HemisphereLight(0xffe0c0, 0x5a4a3a, 0.9));
  const f = new THREE.PointLight(0xffd8a8, 6, 16, 1.2); f.position.set(0, 5, 6); root.add(f);
  return { root };
}
// discípulos sentados/de pé
export function discipulos(THREE, kit) {
  return ["pedro", "hebreu3", "eliabe", "irmao2", "irmao3"].map((n, i) => criar(THREE, kit, n, { semente: 1900 + i }));
}
