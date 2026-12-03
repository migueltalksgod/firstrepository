// Ep13: "mas Eu… Eu vejo o coração. E foi por isso que Eu escolhi Davi."
// No campo, fim de tarde: Davi, um menino ruivo de túnica simples, com o cajado, cuidando das ovelhas.
// Ele afaga uma ovelhinha e sorri; no "coração", um coração dourado acende no peito dele.
import { ceu, chao, luzes, criar, arvore, flores, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { textoGlow } from "./_luz.js";

export const perfil = { id: "davi-pastor", nome: "Davi, o pastorzinho", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.4, vol: 0.3 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function ovelha(THREE, kit, r) {
  const g = new THREE.Group();
  const corpo = new kit.Batch({ radius: 0.1 });
  for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) corpo.add(x * 0.3, 0.75 + (r() - 0.5) * 0.08, z * 0.38, 0.42, 0.55, 0.48, kit.jitter(0xf4f0e6, r, 0.04));
  for (const [x, z] of [[-0.3, -0.35], [0.3, -0.35], [-0.3, 0.35], [0.3, 0.35]]) corpo.add(x, 0.25, z, 0.14, 0.5, 0.14, 0x3a3030);
  g.add(corpo.build());
  const cab = kit.box(0.42, 0.4, 0.45, 0x3a3030, { radius: 0.08 }); cab.position.set(0, 0.95, 0.68); g.add(cab);
  for (const s of [-1, 1]) { const o = kit.box(0.2, 0.08, 0.1, 0x3a3030); o.position.set(s * 0.28, 1.0, 0.6); g.add(o); }
  g.userData.cab = cab;
  return g;
}
export function cajado(THREE, kit) {
  const g = new THREE.Group();
  const v = kit.box(0.08, 2.6, 0.08, 0x7a4a26); v.position.y = 1.3; g.add(v);
  const c1 = kit.box(0.08, 0.08, 0.4, 0x7a4a26); c1.position.set(0, 2.6, 0.16); g.add(c1);
  const c2 = kit.box(0.08, 0.3, 0.08, 0x7a4a26); c2.position.set(0, 2.47, 0.36); g.add(c2);
  return g;
}
export function construir(THREE, kit) {
  const { rng, smooth, clamp01, Batch, jitter } = kit;
  const root = new THREE.Group();
  const r = rng(1616);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x6a8ad8, horizonte: 0xffc88a }));
  root.add(chao(kit, { de: -26, ate: 26, deZ: -30, ateZ: 16, s: 1, f: (x, z, rr) => (rr() < 0.15 ? 0x8ac05a : 0x9ad068) }));
  root.add(flores(kit, 50, { x0: -12, x1: 12, z0: -8, z1: 8, evitar: (x, z) => Math.abs(x) < 2.5 && Math.abs(z) < 2.5 }));
  // colinas ao fundo
  const col = new Batch({ radius: 0.3 });
  for (const [x, z, w] of [[-12, -18, 16], [8, -20, 20], [22, -14, 12]]) for (let i = 0; i < 4; i++) col.add(x, i * 0.8 + 0.4, z, w - i * 3.5, 0.8, w * 0.5 - i * 1.5, jitter(0x7aa850, r, 0.04));
  root.add(col.build());
  for (const [x, z, s] of [[-7, -5, 71], [8, -7, 72], [-11, 3, 73]]) root.add(arvore(kit, x, z, { esc: 1.1, semente: s, folhas: [0x7a9a4a, 0x6a8a40] }));
  // pedra onde ele se apoia
  const pedra = kit.box(1.4, 0.7, 1.0, 0x9a948a, { radius: 0.15 }); pedra.position.set(-1.4, 0.35, -0.4); root.add(pedra);
  const davi = criar(THREE, kit, "davi"); root.add(davi.root);
  const caj = cajado(THREE, kit); root.add(caj);
  const ovelhas = [];
  for (const [x, z, ry] of [[1.5, 0.6, -1.2], [-2.8, 2.0, 0.6], [3.2, -1.8, -0.4], [0.2, -2.6, 0.2], [-4.4, -1.2, 1.2], [2.6, 3.0, -2.6]]) {
    const o = ovelha(THREE, kit, r); o.position.set(x, 0, z); o.rotation.y = ry; root.add(o); ovelhas.push(o);
  }
  const coracao = new THREE.Group();
  const cb = new Batch({ radius: 0.02 });
  for (const [x, y] of [[-2, 1], [-1, 2], [1, 2], [2, 1], [-2, 0], [-1, 1], [0, 1], [1, 1], [2, 0], [-1, 0], [0, 0], [1, 0], [-1, -1], [0, -1], [1, -1], [0, -2]])
    cb.add(x * 0.07, y * 0.07, 0, 0.07, 0.07, 0.04, 0xffd060);
  const cMesh = cb.build(); cMesh.traverse((m) => { if (m.material) { m.material = m.material.clone(); m.material.emissive = new THREE.Color(0xffa020); m.material.emissiveIntensity = 1.4; } });
  coracao.add(cMesh);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,240,200,1)", "rgba(255,180,60,0.5)"), transparent: true, depthWrite: false, toneMapped: false }));
  coracao.add(halo); root.add(coracao);
  luzes(THREE, root, { ceuCor: 0xffe8c8, chaoCor: 0x8a9a5a, hemi: 1.2, solCor: 0xffd0a0, sol: 2.3, pos: [-6, 7, 10], area: 14 });
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    davi.root.position.set(0, 0, 0); davi.root.rotation.y = 0.35;
    const afaga = smooth(0.05, 0.2, u) * (1 - smooth(0.32, 0.42, u));
    const olhaCima = smooth(0.62, 0.8, u);
    davi.pose(t, {
      bracos: { lx: -0.35, lz: 0.12, le: 0.4, rx: -0.9 * afaga - 0.1, rz: -0.2 - 0.3 * afaga, re: 0 },
      cabeca: { pitch: 0.3 * afaga - 0.3 * olhaCima, yaw: 0.25 * afaga },
      expr: { smile: 0.8 + 0.2 * olhaCima },
    });
    caj.position.copy(davi.root.position).add(v3(0.55, 0, 0.35)); caj.rotation.set(0, 0.35, -0.08);
    ovelhas.forEach((o, i) => { o.userData.cab.position.y = 0.95 + Math.sin(t * 1.4 + i) * 0.05; });
    const brilha = smooth(0.3, 0.45, u);
    const peito = davi.ancoras.peito();
    coracao.position.copy(peito).add(v3(0.08, 0, 0.32));
    coracao.rotation.y = 0.35;
    coracao.scale.setScalar(Math.max(0.001, brilha) * (1 + Math.sin(t * 5) * 0.06));
    halo.scale.setScalar(1.6 * brilha); halo.material.opacity = 0.8 * brilha;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-3.5, 3.4, 11], [-2.8, 3.0, 9.2], [0, 1.4, 0], [0, 1.5, 0], 44) },
      // o coração dourado no peito do Davi
      { de: 0.4, fn: plano(THREE, [-1.1, 2.1, 5.2], [-0.9, 2.15, 4.5], [0.1, 1.75, 0.2], [0.1, 1.85, 0.2], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
