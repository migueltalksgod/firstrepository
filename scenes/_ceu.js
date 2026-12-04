// Céu (ep20): a cidade com portões de pérola e rua de ouro (Ap 21), o rio da água da vida com árvores
// frutíferas (Ap 22), a nova terra (campo florido). Luz clara e dourada, sem sombras duras.
import { ceu, chao, luzes, criar, arvore, flores, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { textoGlow } from "./_luz.js";
export { criar, planosProporcionais, plano };

export function luzCeu(THREE, root) {
  luzes(THREE, root, { ceuCor: 0xfff8e8, chaoCor: 0xe8d8a8, hemi: 1.5, solCor: 0xfff4d8, sol: 2.0, pos: [-4, 12, 10], area: 20 });
}
export function brilho(THREE, cor0 = "rgba(255,250,235,1)", cor1 = "rgba(255,225,150,0.5)") {
  return new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, cor0, cor1), transparent: true, depthWrite: false, toneMapped: false }));
}

// cidade: rua de ouro em z (de +10 a -40), muralha de jaspe com portão de pérola em z=-6, casas douradas ao longo da rua
export function montarCidade(THREE, kit) {
  const { Batch, rng, jitter, box } = kit;
  const root = new THREE.Group();
  const r = rng(2020);
  root.add(ceu(THREE, { topo: 0x9ad0ff, horizonte: 0xfff4d8 }));
  root.add(chao(kit, { de: -24, ate: 24, deZ: -50, ateZ: 14, s: 1, f: (x, z, rr) => (Math.abs(x) < 2.6 ? 0xf2c84a : jitter(0x9ad868, rr, 0.06)) }));
  // rua de ouro "transparente": placas emissivas
  const rua = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.06, 64), new THREE.MeshStandardMaterial({ color: 0xffd860, emissive: 0x6a4a00, metalness: 0.6, roughness: 0.15, transparent: true, opacity: 0.92 }));
  rua.position.set(0, 0.42, -18); root.add(rua);
  const b = new Batch({ radius: 0.05 });
  // muralha (jaspe verde-claro) com o portão
  for (let x = -22; x <= 22; x++) for (let y = 0; y < 9; y++) { if (Math.abs(x) <= 2 && y < 6) continue; b.add(x, y + 0.5, -6, 1, 1, 1.4, jitter(0x9ad8c8, r, 0.05)); }
  for (let x = -22; x <= 22; x += 2) b.add(x, 9.4, -6, 1, 0.8, 1.6, 0xe8c860);
  // casas/torres douradas ao longo da rua, dentro da cidade
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const x = s * (5 + (i % 2)), z = -12 - i * 5, h = 4 + (i % 3) * 2; for (let y = 0; y < h; y++) b.add(x, y + 0.5, z, 2.4, 1, 2.4, y === h - 1 ? 0xe8c860 : jitter(0xfff0c8, r, 0.03)); }
  root.add(b.build());
  // portão de pérola: arco de esferas brancas brilhantes
  const perola = new THREE.MeshStandardMaterial({ color: 0xfaf6f0, emissive: 0x6a6460, roughness: 0.2, metalness: 0.1 });
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI;
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.55, 18, 14), perola);
    m.position.set(Math.cos(a) * 2.6, 3.6 + Math.sin(a) * 2.6, -5.4); root.add(m);
  }
  for (const s of [-1, 1]) for (let y = 0; y < 4; y++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.55, 18, 14), perola); m.position.set(s * 2.6, 0.5 + y * 1.0, -5.4); root.add(m); }
  const g = brilho(THREE); g.position.set(0, 4, -30); g.scale.setScalar(30); root.add(g);
  luzCeu(THREE, root);
  return { root };
}

// rio da vida: rio largo em x=0 vindo do fundo (trono de luz), árvores frutíferas nas duas margens
export function montarRio(THREE, kit) {
  const { Batch, rng, jitter } = kit;
  const root = new THREE.Group();
  const r = rng(2121);
  root.add(ceu(THREE, { topo: 0x8ac8ff, horizonte: 0xfff0d0 }));
  root.add(chao(kit, { de: -24, ate: 24, deZ: -50, ateZ: 14, s: 1, f: (x, z, rr) => jitter(rr() < 0.1 ? 0x7ac850 : 0x8ad860, rr, 0.06) }));
  const agua = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.08, 70), new THREE.MeshStandardMaterial({ color: 0x8ae0ff, emissive: 0x2a6a8a, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.85 }));
  agua.position.set(0, 0.45, -20); root.add(agua);
  root.add(flores(kit, 160, { x0: -16, x1: 16, z0: -30, z1: 10, evitar: (x) => Math.abs(x) < 3.2 }));
  const frutas = [0xe8302a, 0xf2a02a, 0xf2d84a, 0x8a3ab0, 0xe86a8a, 0x5ab0e8];
  for (let i = 0; i < 8; i++) for (const s of [-1, 1]) {
    const x = s * (4.2 + (i % 2) * 0.8), z = 4 - i * 4.5;
    const tr = arvore(kit, x, z, { esc: 1.2, semente: 90 + i * 2 + (s > 0 ? 1 : 0), folhas: [0x4fae3c, 0x5fc045, 0x43a033] }); root.add(tr);
    const b = new Batch({ radius: 0.05 });
    for (let k = 0; k < 10; k++) b.cube(x + (r() - 0.5) * 2.6, 3.4 + r() * 2.0, z + (r() - 0.5) * 2.6, 0.32, frutas[(i + k) % frutas.length]);
    root.add(b.build());
  }
  const trono = brilho(THREE); trono.position.set(0, 4, -45); trono.scale.setScalar(26); root.add(trono);
  luzCeu(THREE, root);
  return { root, agua };
}
