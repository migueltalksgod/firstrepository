// Mar da Galileia (ep17): praia de areia, água, barco de pesca, fogueira de brasas com peixes, ovelhas.
// noite: céu escuro azul, lua; amanhecer: céu laranja (como pedro-praia).
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { textoGlow } from "./_luz.js";
export { criar, planosProporcionais, plano };

export function montarLago(THREE, kit, { noite = false, fogo = true } = {}) {
  const { Batch, box, rng, jitter } = kit;
  const root = new THREE.Group();
  const r = rng(1771);
  root.add(ceu(THREE, noite ? { topo: 0x0e1638, horizonte: 0x2a3a6a } : { topo: 0x6a8ad8, horizonte: 0xffb878 }));
  root.add(chao(kit, { de: -20, ate: 20, deZ: -4, ateZ: 14, s: 1, f: (x, z, rr) => jitter(noite ? 0x9a8a6a : 0xe8d0a0, rr, 0.05) }));
  const mar = new THREE.Mesh(new THREE.PlaneGeometry(140, 70), new THREE.MeshStandardMaterial({ color: noite ? 0x1a2e5a : 0x3a7ab8, roughness: 0.35, metalness: 0.1 }));
  mar.rotation.x = -Math.PI / 2; mar.position.set(0, -0.05, -39); root.add(mar);
  const ondas = [];
  for (let i = 0; i < 8; i++) { const o = box(4 + (i % 3), 0.06, 0.25, noite ? 0x8aa0c8 : 0xe8f4ff, { castShadow: false }); o.position.set(-14 + i * 4, 0.02, -4.6 - (i % 2) * 0.6); root.add(o); ondas.push(o); }
  const astro = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, noite ? "rgba(240,245,255,1)" : "rgba(255,240,200,1)", noite ? "rgba(160,180,255,0.35)" : "rgba(255,170,90,0.5)"), transparent: true, depthWrite: false, toneMapped: false }));
  astro.position.set(noite ? 8 : -6, noite ? 16 : 3.5, -55); astro.scale.setScalar(noite ? 7 : 16); root.add(astro);
  // colinas ao fundo
  const b = new Batch({ radius: 0.06 });
  for (let i = 0; i < 9; i++) b.add(-40 + i * 10, 1.5, -68, 12, 3 + (i % 3) * 2, 6, noite ? 0x1e2a44 : 0x8a7a5a);
  root.add(b.build());
  // barco (grupo móvel)
  const barco = new THREE.Group();
  const bb = new Batch({ radius: 0.06 });
  bb.add(0, 0.35, 0, 4.6, 0.7, 1.8, 0x8a5a34); bb.add(0, 0.75, 0, 4.8, 0.15, 2.0, 0x6a4024); bb.add(0.8, 2.6, 0, 0.15, 3.6, 0.15, 0x6a4024);
  bb.add(-1.4, 0.85, 0.4, 1.0, 0.2, 0.8, 0x7a6a5a); // rede dobrada
  barco.add(bb.build()); root.add(barco);
  // fogueira
  const fogueira = new THREE.Group();
  const f = new Batch({ radius: 0.04 });
  for (let a = 0; a < 8; a++) f.add(Math.cos(a * 0.785) * 0.6, 0.12, Math.sin(a * 0.785) * 0.6, 0.26, 0.24, 0.26, 0x6a6058);
  for (let i = 0; i < 6; i++) f.add((r() - 0.5) * 0.6, 0.1, (r() - 0.5) * 0.6, 0.22, 0.14, 0.22, 0xff6a20);
  for (const x of [-0.2, 0.2]) { f.add(x, 0.32, 0, 0.14, 0.12, 0.6, 0x9aa6b0); f.add(x, 0.32, 0.32, 0.2, 0.12, 0.12, 0x9aa6b0); }
  fogueira.add(f.build());
  const chama = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,210,120,1)", "rgba(255,120,40,0.5)"), transparent: true, depthWrite: false, toneMapped: false }));
  chama.position.y = 0.45; chama.scale.setScalar(1.1); fogueira.add(chama);
  const brasa = new THREE.PointLight(0xff8a40, 6, 7, 1.5); brasa.position.y = 0.8; fogueira.add(brasa);
  fogueira.visible = fogo; root.add(fogueira);
  luzes(THREE, root, noite ? { ceuCor: 0x8aa0d8, chaoCor: 0x4a4a5a, hemi: 0.75, solCor: 0xb8c8ff, sol: 1.0, pos: [6, 10, 8], area: 14 }
    : { ceuCor: 0xffe0c0, chaoCor: 0xc8b088, hemi: 1.15, solCor: 0xffc890, sol: 2.2, pos: [-5, 6, 10], area: 14 });
  const frente = new THREE.PointLight(noite ? 0x9ab0e8 : 0xffe0c0, noite ? 6 : 2, 18, 1.2); frente.position.set(0, 5, 8); root.add(frente);
  return { root, barco, fogueira, mexer: (t) => { ondas.forEach((o, i) => { o.position.z = -4.6 - (i % 2) * 0.6 + Math.sin(t * 1.2 + i) * 0.25; }); barco.position.y = Math.sin(t * 1.4) * 0.06; barco.rotation.z = Math.sin(t * 1.1) * 0.03; chama.scale.setScalar(1.0 + Math.sin(t * 9) * 0.12); } };
}

export function ovelha(THREE, kit, semente = 0) {
  const { box } = kit;
  const g = new THREE.Group();
  const corpo = box(0.9, 0.6, 1.2, 0xf4f0e8, { radius: 0.14 }); corpo.position.y = 0.7;
  const cab = box(0.42, 0.42, 0.42, 0x3a3030, { radius: 0.08 }); cab.position.set(0, 0.95, 0.7);
  g.add(corpo, cab);
  const pernas = [];
  for (const [px, pz] of [[0.3, 0.4], [-0.3, 0.4], [0.3, -0.4], [-0.3, -0.4]]) { const p = box(0.14, 0.4, 0.14, 0x3a3030, { radius: 0.03 }); p.position.set(px, 0.2, pz); g.add(p); pernas.push(p); }
  return { g, andar: (t, a) => pernas.forEach((p, i) => (p.rotation.x = Math.sin(t * 8 + i * Math.PI) * 0.4 * a)) };
}
