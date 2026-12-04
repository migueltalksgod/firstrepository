// Ep18: "Now Dad lives across town, and at home everything got so quiet that I can hear the kitchen clock at night."
// Sala à noite: o Miguel sozinho no sofá abraçando a almofada; um relógio de parede com o ponteiro andando.
import { montarSala, criar, planosProporcionais, plano } from "./_casa.js";
export const perfil = { id: "casa-quieta", nome: "A casa quieta", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "tristeza" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const S = montarSala(THREE, kit, { noite: true });
  const root = S.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const rel = new THREE.Group(); rel.position.set(5.4, 4.8, -5.75); root.add(rel);
  const aro = box(1.3, 1.3, 0.15, 0x3a3a3a, { radius: 0.3 }); rel.add(aro);
  const face = box(1.1, 1.1, 0.06, 0xf6f2ea, { radius: 0.25 }); face.position.z = 0.08; rel.add(face);
  for (let i = 0; i < 12; i++) { const m = box(0.05, 0.12, 0.03, 0x3a3a3a); const a = (i / 12) * Math.PI * 2; m.position.set(Math.sin(a) * 0.45, Math.cos(a) * 0.45, 0.12); m.rotation.z = -a; rel.add(m); }
  const pH = new THREE.Group(), pM = new THREE.Group(); pH.position.z = 0.13; pM.position.z = 0.14; rel.add(pH, pM);
  const h = box(0.06, 0.3, 0.02, 0x1a1a1a); h.position.y = 0.15; pH.add(h);
  const m = box(0.04, 0.44, 0.02, 0xd8302a); m.position.y = 0.22; pM.add(m);
  pH.rotation.z = -Math.PI * 0.75;
  const almofada = box(0.7, 0.7, 0.3, 0xf2c94a, { radius: 0.12 }); root.add(almofada);
  let C = { inicio: 0, fim: 8 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    pM.rotation.z = -Math.floor(t) * (Math.PI * 2 / 60);
    almofada.position.set(-1.5, 1.55, -3.35);
    return { miguel: { pos: v3(-1.5, 0.62, -3.95), rot: [0, 0.15, 0], pose: { bracos: { lx: -1.0, lz: -0.3, le: 0, rx: -1.0, rz: 0.3, re: 0 } }, olhar: { yaw: u < 0.55 ? 0 : 0.7, pitch: u < 0.55 ? -0.3 : 0.3 } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-1.0, 4.2, 7.0], [-1.2, 3.6, 5.6], [-0.4, 2.2, -3.8], [-1.2, 2.0, -3.9], 48) },
      { de: 0.55, fn: plano(THREE, [3.6, 4.2, 1.2], [4.0, 4.4, 0.4], [5.4, 4.8, -5.7], [5.4, 4.8, -5.7], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-1.5, 0.62, -3.95], rotY: 0 } }, exposicao: 1.0 };
}
