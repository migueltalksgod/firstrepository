// Base da sala da casa do Miguel (ep16): piso de madeira, tapete, sofá, janela, estante com o vaso azul,
// abajur e o gato. Tudo em coordenadas do mundo (o Miguel sentado tem ~2,5 de altura).
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
export { criar, planosProporcionais, plano };

export function montarSala(THREE, kit, { noite = false, parede: corParede = null, sofa: corSofa = null } = {}) {
  const { Batch, box, rng, jitter } = kit;
  const root = new THREE.Group();
  const r = rng(1616);
  const c = new Batch({ radius: 0.03, roughness: 0.9 });
  // piso de tábuas
  for (let x = -8; x <= 8; x += 1) for (let z = -6; z <= 9; z += 1) c.add(x, -0.1, z, 1, 0.2, 1, jitter(0xa8784a, r, 0.05));
  // tapete
  for (let x = -3; x <= 3; x += 0.5) for (let z = -2; z <= 2.5; z += 0.5) c.add(x, 0.01, z, 0.5, 0.03, 0.5, (Math.round(x * 2 + z * 2) % 4 === 0) ? 0xe8c060 : 0x5a7ab8);
  // paredes: fundo (z=-6), esquerda (x=-8), direita (x=8)
  const parede = corParede ?? (noite ? 0x6a7aa0 : 0xe8d8b8), rodape = 0xf4f0e8;
  for (let x = -8; x <= 8; x += 1) for (let y = 0; y < 8; y++) {
    const jan = x >= -5 && x <= -2 && y >= 3 && y <= 5;
    if (!jan) c.add(x, y + 0.5, -6, 1, 1, 0.3, y === 0 ? rodape : jitter(parede, r, 0.02));
  }
  for (let z = -6; z <= 9; z += 1) for (let y = 0; y < 8; y++) {
    c.add(-8, y + 0.5, z, 0.3, 1, 1, y === 0 ? rodape : jitter(parede, r, 0.02));
    c.add(8, y + 0.5, z, 0.3, 1, 1, y === 0 ? rodape : jitter(parede, r, 0.02));
  }
  // vidro da janela (céu) e moldura
  const ceuJ = noite ? 0x1a2350 : 0x9ad0f0;
  for (let x = -5; x <= -2; x++) for (let y = 3; y <= 5; y++) c.add(x, y + 0.5, -6.1, 1, 1, 0.1, ceuJ);
  c.add(-3.5, 2.95, -5.8, 4.4, 0.2, 0.5, 0xffffff); c.add(-3.5, 6.05, -5.8, 4.4, 0.2, 0.5, 0xffffff);
  c.add(-5.6, 4.5, -5.8, 0.2, 3.2, 0.5, 0xffffff); c.add(-1.4, 4.5, -5.8, 0.2, 3.2, 0.5, 0xffffff); c.add(-3.5, 4.5, -5.8, 0.12, 3.0, 0.4, 0xffffff);
  // quadro na parede
  c.add(2.5, 4.6, -5.8, 2.2, 1.6, 0.15, 0x7a4a2a); c.add(2.5, 4.6, -5.7, 1.9, 1.3, 0.1, 0x8ac06a); c.cube(2.2, 4.8, -5.62, 0.5, 0xf2c94a);
  // sofá (fundo, centro-esquerda): assento a 0,62
  const sf = corSofa ?? 0xb8503a;
  c.add(-1.5, 0.31, -4.0, 5.2, 0.62, 1.8, sf); c.add(-1.5, 1.2, -4.85, 5.2, 1.4, 0.5, 0xa8452f);
  c.add(-4.35, 0.75, -4.0, 0.5, 1.5, 1.8, 0xa8452f); c.add(1.35, 0.75, -4.0, 0.5, 1.5, 1.8, 0xa8452f);
  c.add(-2.8, 0.7, -4.0, 2.4, 0.18, 1.6, 0xc8604a); c.add(-0.2, 0.7, -4.0, 2.4, 0.18, 1.6, 0xc8604a);
  // almofadas
  c.add(-3.7, 1.15, -4.45, 0.7, 0.7, 0.3, 0xf2c94a); c.add(0.7, 1.15, -4.45, 0.7, 0.7, 0.3, 0x5a9ad8);
  // estante/aparador com o vaso (direita)
  c.add(4.6, 0.75, -4.6, 2.6, 1.5, 1.0, 0x8a5a34); c.add(4.6, 1.52, -4.6, 2.8, 0.08, 1.1, 0x6a4024);
  c.add(3.9, 0.45, -4.08, 0.9, 0.5, 0.05, 0x6a4024); c.add(5.3, 0.45, -4.08, 0.9, 0.5, 0.05, 0x6a4024);
  // livros no aparador
  for (let i = 0; i < 4; i++) c.add(5.4 + i * 0.16, 1.85, -4.7, 0.14, 0.6 + (i % 2) * 0.1, 0.5, [0xd84a3a, 0x3a7ad8, 0xf2c94a, 0x4a9a5a][i]);
  // abajur (esquerda do sofá)
  c.add(-5.5, 0.6, -4.3, 0.8, 1.2, 0.8, 0x6a4024); c.add(-5.5, 1.8, -4.3, 0.12, 1.2, 0.12, 0x3a3a3a);
  c.add(-5.5, 2.6, -4.3, 0.9, 0.6, 0.9, noite ? 0xffe0a0 : 0xf0e6d0);
  // plantas
  c.add(6.6, 0.4, -2.0, 0.8, 0.8, 0.8, 0xc8743e); for (let k = 0; k < 6; k++) c.add(6.6 + Math.cos(k) * 0.3, 1.2 + k * 0.15, -2.0 + Math.sin(k) * 0.3, 0.5, 0.5, 0.5, jitter(0x4a9a3c, r, 0.08));
  // parede da frente (atrás das câmeras), longe
  for (let x = -8; x <= 8; x += 1) for (let y = 0; y < 8; y++) c.add(x, y + 0.5, 9.5, 1, 1, 0.3, jitter(parede, r, 0.02));
  // teto
  for (let x = -8; x <= 8; x += 2) for (let z = -6; z <= 9; z += 2) c.add(x, 8.1, z, 2, 0.2, 2, 0xf6f2ea);
  root.add(c.build());

  // luzes
  const hemi = new THREE.HemisphereLight(noite ? 0x8a9ad8 : 0xfff4e0, 0x8a6a4a, noite ? 0.8 : 1.15); root.add(hemi);
  const sol = new THREE.DirectionalLight(noite ? 0x9aaad8 : 0xfff0d0, noite ? 0.4 : 1.6); sol.position.set(-6, 9, 8); sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024); Object.assign(sol.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 }); root.add(sol, sol.target);
  const lamp = new THREE.PointLight(0xffc070, noite ? 9 : 1.5, 12, 1.4); lamp.position.set(-5.5, 2.6, -3.6); root.add(lamp);
  const frente = new THREE.PointLight(0xffe8c8, noite ? 9 : 2.5, 14, 1.3); frente.position.set(0, 4.5, 4); root.add(frente);
  return { root };
}

// vaso azul (y = base); pedaços para quando quebrar
export function vasoAzul(THREE, kit) {
  const { box } = kit;
  const g = new THREE.Group();
  const corpo = box(0.55, 0.6, 0.55, 0x2a5ac8, { radius: 0.12 }); corpo.position.y = 0.3;
  const gargalo = box(0.3, 0.3, 0.3, 0x2a5ac8, { radius: 0.06 }); gargalo.position.y = 0.72;
  const faixa = box(0.58, 0.1, 0.58, 0xf2f2f2, { radius: 0.03 }); faixa.position.y = 0.4;
  g.add(corpo, gargalo, faixa);
  const cacos = [];
  for (let i = 0; i < 7; i++) { const k = box(0.18 + (i % 3) * 0.05, 0.08, 0.16, i % 3 === 2 ? 0xf2f2f2 : 0x2a5ac8, { radius: 0.02 }); k.visible = false; cacos.push(k); }
  return { g, cacos };
}

// gato laranja sentado (frente = +z). Retorna o grupo e uma função de "rabo balançando"
export function gato(THREE, kit) {
  const { box } = kit;
  const g = new THREE.Group();
  const laranja = 0xe8933a, claro = 0xf6d0a0;
  const corpo = box(0.55, 0.5, 0.8, laranja, { radius: 0.15 }); corpo.position.set(0, 0.3, -0.05);
  const peito = box(0.4, 0.35, 0.1, claro, { radius: 0.06 }); peito.position.set(0, 0.35, 0.36);
  const cab = box(0.5, 0.45, 0.45, laranja, { radius: 0.12 }); cab.position.set(0, 0.72, 0.25);
  const focinho = box(0.26, 0.16, 0.08, claro, { radius: 0.04 }); focinho.position.set(0, 0.64, 0.48);
  const nariz = box(0.07, 0.05, 0.03, 0xe86a8a); nariz.position.set(0, 0.7, 0.53);
  g.add(corpo, peito, cab, focinho, nariz);
  for (const s of [-1, 1]) {
    const o = box(0.13, 0.17, 0.08, laranja, { radius: 0.02 }); o.position.set(0.15 * s, 1.0, 0.22); o.rotation.z = -0.25 * s; g.add(o);
    const olho = box(0.07, 0.1, 0.03, 0x1a1a1a); olho.position.set(0.11 * s, 0.77, 0.48); g.add(olho);
    const pata = box(0.14, 0.12, 0.2, claro, { radius: 0.04 }); pata.position.set(0.14 * s, 0.06, 0.32); g.add(pata);
  }
  const rabo = new THREE.Group(); rabo.position.set(0, 0.2, -0.45);
  const rb = box(0.12, 0.12, 0.6, laranja, { radius: 0.05 }); rb.position.z = -0.3; rabo.add(rb); g.add(rabo);
  return { g, mexer: (t) => { rabo.rotation.y = Math.sin(t * 2.2) * 0.5; rabo.rotation.x = -0.4; } };
}
