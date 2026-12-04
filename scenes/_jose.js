// Base das cenas de José do Egito (ep15): túnica colorida, deserto com o poço, palácio no Egito.
import { ceu, chao, luzes, criar, plano, arvore } from "../engine/lib/cenario.js";
import { planosProporcionais } from "../engine/lib/cenario.js";
export { criar, plano, planosProporcionais };

export const IRMAOS = ["eliabe", "irmao2", "irmao3", "irmao4", "irmao5"];

// listras coloridas por cima da túnica (corpo do adulto: 1.0 x 1.3 x 0.58; túnica desce 0.86*1.25 abaixo)
export function tunicaColorida(kit, b) {
  const cores = [0xc8302a, 0x2a6ab8, 0x3f9a4a, 0xe8b830, 0x8a3ab0, 0xe86a2a];
  const g = [];
  for (let i = 0; i < 9; i++) {
    const y = 1.22 - i * 0.26;
    const s = kit.box(1.04, 0.13, 0.64, cores[i % cores.length], { radius: 0.03 });
    s.position.set(0, y, 0);
    b.tronco.add(s); g.push(s);
  }
  return g;
}

export function sacoMoedas(THREE, kit) {
  const g = new THREE.Group();
  const s = kit.box(0.42, 0.4, 0.36, 0x8a6a3a, { radius: 0.1 }); s.position.y = 0.2; g.add(s);
  const n = kit.box(0.2, 0.12, 0.2, 0x6a4a2a, { radius: 0.04 }); n.position.y = 0.45; g.add(n);
  return g;
}

// deserto de Dotã com o poço (cisterna seca) no centro
export function montarDeserto(THREE, kit, { tarde = false } = {}) {
  const { Batch, rng, jitter } = kit;
  const root = new THREE.Group();
  const r = rng(1515);
  root.add(ceu(THREE, tarde ? { topo: 0x6a7ad0, horizonte: 0xffb070 } : { topo: 0x5aa0e8, horizonte: 0xffe2b0 }));
  root.add(chao(kit, { de: -26, ate: 26, deZ: -30, ateZ: 24, s: 1, f: (x, z, rr) => (Math.hypot(x, z) < 1.6 ? 0x3a2a1e : jitter(rr() < 0.15 ? 0xc89a5a : 0xd8b070, rr, 0.05)) }));
  const b = new Batch({ radius: 0.05 });
  // borda de pedras do poço
  for (let a = 0; a < 16; a++) { const ang = (a / 16) * Math.PI * 2; b.add(Math.cos(ang) * 1.7, 0.3, Math.sin(ang) * 1.7, 0.6, 0.6, 0.6, jitter(0x9a8a72, r, 0.08)); }
  // paredes internas (escuras) do poço
  for (let a = 0; a < 16; a++) { const ang = (a / 16) * Math.PI * 2; for (let y = 0; y < 4; y++) b.add(Math.cos(ang) * 1.45, -0.4 - y, Math.sin(ang) * 1.45, 0.5, 1, 0.5, jitter(0x6a5a48, r, 0.08)); }
  // dunas e pedras ao fundo
  for (let i = 0; i < 14; i++) { const x = -22 + i * 3.4 + r() * 2, z = -14 - r() * 10, h = 1 + r() * 2.5; b.add(x, h / 2, z, 4 + r() * 3, h, 3, jitter(0xd0a868, r, 0.05)); }
  for (let i = 0; i < 6; i++) b.add(-10 + i * 4 + r() * 2, 0.4, 6 + r() * 6, 0.9, 0.8, 0.8, jitter(0xa08a70, r, 0.08));
  root.add(b.build());
  // fundo do poço (José fica a y = -2.6, para o rosto aparecer)
  const fundo = kit.box(2.8, 0.2, 2.8, 0x4a3a2a, { radius: 0.02 }); fundo.position.y = -2.7; root.add(fundo);
  for (const [x, z] of [[-9, -6], [10, -4], [-12, 5]]) root.add(arvore(kit, x, z, { esc: 0.8, semente: 40 + x, folhas: [0x8a9a4a, 0x7a8a40] }));
  luzes(THREE, root, tarde ? { ceuCor: 0xffe0c0, chaoCor: 0xb89a6a, hemi: 1.2, solCor: 0xffc890, sol: 2.4, pos: [-6, 7, 12], area: 18 }
    : { ceuCor: 0xfff0d8, chaoCor: 0xb89a6a, hemi: 1.25, solCor: 0xfff0d0, sol: 2.5, pos: [-6, 10, 12], area: 18 });
  const fill = new THREE.PointLight(0xffe0b0, 14, 7, 1.2); fill.position.set(0, -1.2, 0.8); root.add(fill);
  return { root };
}

// salão do palácio no Egito: colunas, trono num degrau, sacos de grãos
export function montarPalacio(THREE, kit) {
  const { Batch, rng, jitter } = kit;
  const root = new THREE.Group();
  const r = rng(1616);
  root.add(ceu(THREE, { topo: 0x6aa0e0, horizonte: 0xffe6b8 }));
  root.add(chao(kit, { de: -16, ate: 16, deZ: -16, ateZ: 16, s: 1, f: (x, z, rr) => ((Math.round(x) + Math.round(z)) % 2 ? 0xe8dcc0 : 0xd8c8a4) }));
  const b = new Batch({ radius: 0.05 });
  // degraus e trono (fundo, z = -4)
  b.add(0, 0.25, -4.2, 6, 0.5, 3, 0xc8b48a); b.add(0, 0.75, -4.6, 4, 0.5, 2.2, 0xd8c49a);
  b.add(0, 1.5, -5.2, 1.6, 0.2, 1.2, 0xe8b84a); b.add(0, 2.4, -5.75, 1.6, 2.0, 0.2, 0xe8b84a);
  // colunas com capitel colorido
  for (const x of [-6, -3.2, 3.2, 6]) for (const z of [-6, 1, 8]) {
    for (let y = 0; y < 7; y++) b.add(x, y + 0.5, z, 1, 1, 1, jitter(0xe6d6b0, r, 0.03));
    b.add(x, 7.3, z, 1.4, 0.6, 1.4, 0x2a8a8a); b.add(x, 7.8, z, 1.6, 0.3, 1.6, 0xe8b84a);
  }
  // parede do fundo com faixa azul/ouro
  for (let x = -9; x <= 9; x++) for (let y = 0; y < 8; y++) b.add(x, y + 0.5, -7, 1, 1, 0.5, y === 5 ? 0x2a5aa8 : y === 6 ? 0xe8b84a : jitter(0xe0cfa4, r, 0.03));
  // sacos de grãos e cestos de pão nas laterais
  for (let i = 0; i < 8; i++) b.add(-7 + (i % 2) * 0.9, 0.45, -2 + i * 0.9, 0.8, 0.9, 0.7, jitter(0xc8a870, r, 0.06));
  for (let i = 0; i < 6; i++) b.add(7.2, 0.3, -1 + i * 1.1, 0.9, 0.6, 0.9, 0xb8864a);
  root.add(b.build());
  // tochas
  for (const x of [-2.2, 2.2]) { const t = new THREE.PointLight(0xffb060, 3, 7, 1.5); t.position.set(x, 3, -3.4); root.add(t); }
  luzes(THREE, root, { ceuCor: 0xfff4e0, chaoCor: 0xc8b088, hemi: 1.3, solCor: 0xfff0d0, sol: 2.0, pos: [-4, 10, 10], area: 16 });
  return { root };
}

// colar de ouro de governador
export function colarOuro(kit, b) {
  const c = kit.box(1.08, 0.18, 0.66, 0xe8b84a, { radius: 0.05, emissive: 0x4a3000 });
  c.position.set(0, 1.22, 0); b.tronco.add(c);
  return c;
}
