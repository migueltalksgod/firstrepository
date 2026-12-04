// Ep17: "And Jesus turned and looked at him. Peter went out and wept bitterly." (Lc 22:61-62)
// Pátio de pedra à noite: o galo canta em cima do muro; do outro lado, Jesus (levado por um soldado) vira e olha;
// Pedro, junto à fogueira, se encolhe, senta no chão encostado no muro e cobre o rosto chorando.
import { ceu, chao, luzes, criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { textoGlow } from "./_luz.js";
export const perfil = { id: "pedro-chora", nome: "Pedro chora amargamente", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { Batch, box, rng, jitter, smooth, clamp01 } = kit;
  const root = new THREE.Group();
  const r = rng(1772);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  root.add(ceu(THREE, { topo: 0x0c1430, horizonte: 0x2a3460 }));
  root.add(chao(kit, { de: -14, ate: 14, deZ: -10, ateZ: 12, s: 1, f: (x, z, rr) => jitter(0x6a6460, rr, 0.06) }));
  const b = new Batch({ radius: 0.04 });
  for (let x = -12; x <= 12; x++) for (let y = 0; y < 4; y++) b.add(x, y + 0.5, -4, 1, 1, 0.8, jitter(0x8a8076, r, 0.06));
  for (let z = -4; z <= 6; z++) for (let y = 0; y < 4; y++) b.add(-6, y + 0.5, z, 0.8, 1, 1, jitter(0x8a8076, r, 0.06));
  // fogueira
  for (let a = 0; a < 8; a++) b.add(1.5 + Math.cos(a * 0.785) * 0.6, 0.12, 1.5 + Math.sin(a * 0.785) * 0.6, 0.26, 0.24, 0.26, 0x5a5048);
  for (let i = 0; i < 6; i++) b.add(1.5 + (r() - 0.5) * 0.6, 0.12, 1.5 + (r() - 0.5) * 0.6, 0.22, 0.14, 0.22, 0xff6a20);
  root.add(b.build());
  const chama = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(255,210,120,1)", "rgba(255,120,40,0.5)"), transparent: true, depthWrite: false, toneMapped: false }));
  chama.position.set(1.5, 0.6, 1.5); root.add(chama);
  const fogo = new THREE.PointLight(0xff8a40, 10, 9, 1.4); fogo.position.set(1.5, 1.0, 1.5); root.add(fogo);
  const lua = new THREE.Sprite(new THREE.SpriteMaterial({ map: textoGlow(THREE, "rgba(240,245,255,1)", "rgba(160,180,255,0.35)"), transparent: true, depthWrite: false, toneMapped: false }));
  lua.position.set(-8, 14, -30); lua.scale.setScalar(6); root.add(lua);
  // galo no muro
  const galo = new THREE.Group();
  const gc = box(0.5, 0.45, 0.7, 0xe8e0d0, { radius: 0.12 }); gc.position.y = 0.3;
  const cab = box(0.3, 0.32, 0.3, 0xe8e0d0, { radius: 0.06 }); cab.position.set(0, 0.7, 0.3);
  const crista = box(0.08, 0.18, 0.24, 0xd8302a); crista.position.set(0, 0.92, 0.3);
  const bico = box(0.1, 0.08, 0.14, 0xf2b030); bico.position.set(0, 0.68, 0.5);
  const rabo = box(0.12, 0.5, 0.3, 0x2a3a2a, { radius: 0.05 }); rabo.position.set(0, 0.6, -0.4); rabo.rotation.x = -0.4;
  galo.add(gc, cab, crista, bico, rabo); galo.position.set(-2.0, 4.0, -4.0); galo.rotation.y = 0.4; root.add(galo);
  luzes(THREE, root, { ceuCor: 0x8aa0d8, chaoCor: 0x4a4a5a, hemi: 0.8, solCor: 0xb8c8ff, sol: 1.0, pos: [6, 10, 8], area: 14 });
  const frente = new THREE.PointLight(0x9ab0e8, 5, 16, 1.2); frente.position.set(0, 5, 8); root.add(frente);
  const pedro = criar(THREE, kit, "pedro"), jesus = criar(THREE, kit, "jesus"), soldado = criar(THREE, kit, "soldado");
  root.add(pedro.root, jesus.root, soldado.root);
  let C = { inicio: 0, fim: 6 };
  const SEGS = []; // a mesma cena pode aparecer em mais de um trecho (teaser + história)
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const canta = smooth(0.0, 0.08, u) * (1 - smooth(0.25, 0.32, u));
    cab.rotation.x = -0.5 * canta; galo.position.y = 4.0 + Math.abs(Math.sin(t * 6)) * 0.05 * canta;
    const vira = smooth(0.05, 0.15, u), senta = smooth(0.3, 0.45, u);
    jesus.root.position.set(3.7, 0, -2.0); jesus.root.rotation.y = -Math.PI / 2 + 0.8 * vira;
    jesus.pose(t, { bracos: { lx: -0.6, lz: -0.3, le: 0.5, rx: -0.6, rz: 0.3, re: 0.5 }, cabeca: { yaw: 0 }, expr: { smile: 0, triste: 0.5 } });
    soldado.root.position.set(4.9, 0, -2.4); soldado.root.rotation.y = -Math.PI / 2;
    soldado.pose(t, { bracos: { lx: -0.8, lz: 0.1, le: 0.4, rx: 0.05, rz: -0.1, re: 0 } });
    pedro.root.position.set(1.4 - 3.0 * senta, 0.0, 0.4 - 3.2 * senta); pedro.root.rotation.y = 1.1 - 0.9 * senta;
    pedro.pose(t, { sentado: senta > 0.9, andar: senta > 0.02 && senta < 0.9 ? 0.6 : 0, fase: senta * 4, lean: 0.3 * senta, bracos: { lx: -2.3 * senta, lz: -0.3 * senta, le: 1.4 * senta, rx: -2.3 * senta, rz: 0.3 * senta, re: 1.4 * senta }, cabeca: { yaw: 0.5 * (1 - senta) * vira, pitch: 0.4 * senta }, expr: { triste: 0.4 + 0.6 * vira, lagrima: senta, susto: 0.4 * vira * (1 - senta) } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [2.4, 2.8, 8.4], [2.3, 2.7, 7.6], [2.5, 2.0, -0.8], [2.4, 2.0, -0.8], 48) },
      { de: 0.4, fn: plano(THREE, [0.2, 2.4, 3.4], [-0.2, 2.3, 2.8], [-1.6, 1.3, -2.8], [-1.6, 1.3, -2.8], 42) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
