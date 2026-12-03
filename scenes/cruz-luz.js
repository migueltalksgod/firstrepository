// Ep7: "E foi exatamente isso que Jesus fez por você, Miguel… e pelo James também."
// Colina ao amanhecer com a cruz vazia (sem ninguém), raios de luz atrás dela.
// O Miguel e o James sentados lado a lado na grama, olhando para a cruz; uma luz suave os envolve.
import { ceu, chao, luzes, criar, flores, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { textoGlow } from "./_luz.js";

export const perfil = { id: "cruz-luz", nome: "A cruz vazia, Miguel e James", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + 0.4, vol: 0.25 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "admirado" }, { t: c.inicio + (c.fim - c.inicio) * 0.55, expr: "comovido", transicao: 0.6 }]; }
export function construir(THREE, kit) {
  const { Batch, rng, jitter, smooth, clamp01 } = kit;
  const root = new THREE.Group();
  const r = rng(733);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x6a8ad8, horizonte: 0xffd09a }));
  root.add(chao(kit, { de: -22, ate: 22, deZ: -26, ateZ: 14, s: 1, alt: 0, f: (x, z, rr) => (rr() < 0.15 ? 0x8ac05a : 0x9ad068) }));
  root.add(flores(kit, 60, { x0: -10, x1: 10, z0: -6, z1: 6, evitar: (x, z) => Math.abs(x) < 2 && z > -1 }));
  // colina
  const col = new Batch({ radius: 0.2 });
  for (let i = 0; i < 6; i++) { const w = 12 - i * 1.8; col.add(0, i * 0.4 + 0.2, -9, w, 0.4, w * 0.6, jitter(0x8ab85a, r, 0.05)); }
  root.add(col.build());
  // cruz vazia de madeira no topo
  const cz = new Batch({ radius: 0.05 });
  cz.add(0, 2.4 + 4.2, -9, 0.55, 7.5, 0.55, 0x7a4a26); cz.add(0, 2.4 + 6.4, -9, 3.6, 0.5, 0.5, 0x7a4a26);
  root.add(cz.build());
  // raios de luz atrás da cruz
  const tex = textoGlow(THREE, "rgba(255,250,230,1)", "rgba(255,220,150,0.5)");
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.85 }));
  halo.position.set(0, 8.6, -9.6); halo.scale.setScalar(9); root.add(halo);
  const raios = new THREE.Group();
  for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 16), new THREE.MeshBasicMaterial({ color: 0xfff0c0, transparent: true, opacity: 0.18, depthWrite: false, toneMapped: false })); m.position.y = 8; m.rotation.z = i * 0.52; const g = new THREE.Group(); g.add(m); raios.add(g); }
  raios.position.set(0, 8.6, -10); root.add(raios);
  const james = criar(THREE, kit, "james"); root.add(james.root);
  const glow = [0, 1].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,240,220,1)", "rgba(255,140,160,0.5)"), transparent: true, depthWrite: false, toneMapped: false })); root.add(s); return s; });
  luzes(THREE, root, { ceuCor: 0xfff0d8, chaoCor: 0x8a9a5a, hemi: 1.2, solCor: 0xffe0b0, sol: 2.0, pos: [-4, 8, 10], area: 14 });
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    raios.rotation.z = t * 0.05;
    const ac = smooth(0.35, 0.6, u), pulso = 1 + Math.sin(t * 5) * 0.1;
    james.root.position.set(0.75, 0.05, 1.0); james.root.rotation.y = Math.PI + 0.1;
    james.pose(t, { sentado: true, bracos: { lx: -0.1, lz: 0.15, le: 0, rx: -0.1, rz: -0.15, re: 0 }, cabeca: { pitch: -0.35 + 0.15 * smooth(0.6, 0.8, u) * 0, yaw: -0.05 }, expr: { smile: 0.4 + 0.5 * ac } });
    [v3(-0.7, 1.0, 0.75), v3(0.75, 1.0, 0.75)].forEach((p, i) => { glow[i].position.copy(p); glow[i].scale.setScalar(0.6 * ac * pulso); glow[i].material.opacity = 0.8 * ac; });
    return { miguel: { pos: v3(-0.7, 0.05, 1.0), rot: [0, Math.PI - 0.1, 0], olhar: { yaw: 0.05, pitch: 0.4 } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      // de trás dos dois, olhando a cruz vazia na colina
      { de: 0, fn: plano(THREE, [-3.0, 3.6, 10.5], [-2.4, 3.8, 9.4], [0, 4.0, -9], [0, 4.4, -9], 44) },
      // a cruz brilhando ao amanhecer
      { de: 0.55, fn: plano(THREE, [2.2, 3.4, 3.2], [1.8, 3.8, 2.6], [0, 7.2, -9], [0, 7.6, -9], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
