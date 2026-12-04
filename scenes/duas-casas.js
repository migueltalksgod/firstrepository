// Ep18: "Every weekend. In both houses. I hear you there too."
// No apartamento do pai (parede verde): o Miguel e o pai no sofá jogando videogame e rindo; a luz paira perto deles.
import { montarSala, criar, planosProporcionais, plano } from "./_casa.js";
import { criarOrbe } from "./_luz.js";
export const perfil = { id: "duas-casas", nome: "Na casa do pai", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.4, vol: 0.2 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "alegria" }, { t: c.inicio + (c.fim - c.inicio) * 0.5, expr: "risada", transicao: 0.3 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const S = montarSala(THREE, kit, { parede: 0xa8c8a0, sofa: 0x3a5a8a });
  const root = S.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const pai = criar(THREE, kit, "pai"); root.add(pai.root);
  const ctrl = [box(0.4, 0.12, 0.25, 0x2a2a2a, { radius: 0.05 }), box(0.4, 0.12, 0.25, 0x2a2a2a, { radius: 0.05 })]; ctrl.forEach((c) => root.add(c));
  const orbe = criarOrbe(THREE, kit, { tamanho: 0.7, luz: 2.5, alcance: 5 }); root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 6 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const ri = Math.abs(Math.sin(t * 7)) * 0.05 * smooth(0.45, 0.55, u);
    pai.root.position.set(-2.8, 0.55, -3.9); pai.root.rotation.y = 0.15;
    pai.pose(t, { sentado: true, lean: -ri, bracos: { lx: -1.1, lz: -0.3, le: 0.4, rx: -1.1, rz: 0.3, re: 0.4 }, cabeca: { yaw: u > 0.5 ? 0.6 : 0 }, expr: { smile: 0.7 + 0.3 * (u > 0.5), aberta: 0.3 * (u > 0.5) } });
    ctrl[0].position.set(-2.75, 1.55, -3.15); ctrl[1].position.set(-0.75, 1.62, -3.25);
    orbe.mover(() => v3(-1.6 + Math.cos(t * 0.9) * 0.6, 3.4 + Math.sin(t * 2) * 0.12, -3.2), t, { visivel: smooth(0, 0.1, u) });
    return { miguel: { pos: v3(-0.8, 0.62, -3.95), rot: [0, -0.15, 0], pose: { bracos: { lx: -1.1, lz: -0.3, le: 0, rx: -1.1, rz: 0.3, re: 0 } }, olhar: { yaw: u > 0.5 ? -0.7 : 0, pitch: 0.05 } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-1.6, 3.0, 4.4], [-1.6, 2.9, 3.6], [-1.7, 2.0, -3.9], [-1.7, 2.1, -3.9], 48) },
      { de: 0.55, fn: plano(THREE, [1.4, 2.8, 2.0], [1.1, 2.7, 1.6], [-1.6, 2.2, -3.9], [-1.6, 2.3, -3.9], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.8, 0.62, -3.95], rotY: 0 } }, exposicao: 1.0 };
}
