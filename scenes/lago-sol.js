// Ep20: "Because he was there. Nobody was in a hurry. And I didn't want it to end." / "The lake was the trailer..."
// Pôr do sol no píer: o Miguel e o avô sentados lado a lado, o avô com o braço no ombro dele, olhando o lago.
import { montarLagoAvo, criar, planosProporcionais, plano } from "./_lagoavo.js";
export const perfil = { id: "lago-sol", nome: "Pôr do sol com o avô", tipo: "acao" };
export function sons() { return []; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "paz" }, { t: c.inicio + (c.fim - c.inicio) * 0.5, expr: "comovido", transicao: 0.6 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const L = montarLagoAvo(THREE, kit, { tarde: true });
  const root = L.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const avo = criar(THREE, kit, "avo"); root.add(avo.root);
  let C = { inicio: 0, fim: 7 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const braco = smooth(0.15, 0.35, u);
    avo.root.position.set(0.9, 0.6, -6.2); avo.root.rotation.y = Math.PI;
    avo.pose(t, { sentado: true, bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.6 * braco - 0.1, rz: -1.2 * braco, re: 0.6 * braco }, cabeca: { yaw: -0.3 * braco }, expr: { smile: 0.8 } });
    return { miguel: { pos: v3(-0.4, 0.62, -6.0), rot: [0, Math.PI, 0], pose: { bracos: { lx: -0.2, lz: 0.12, le: 0, rx: -0.2, rz: -0.12, re: 0 } }, olhar: { yaw: u > 0.5 ? 0.45 : 0, pitch: 0.05 } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // por trás, os dois contra o pôr do sol
      { de: 0, fn: plano(THREE, [0.2, 2.6, 0.6], [0.2, 2.4, -1.4], [0.2, 1.6, -10], [0.2, 1.8, -10], 46) },
      { de: 0.5, fn: plano(THREE, [0.4, 2.6, -14.2], [0.3, 2.5, -13.4], [0.2, 1.7, -6.1], [0.2, 1.7, -6.1], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.4, 0.62, -6.0], rotY: 0 } }, exposicao: 1.0 };
}
