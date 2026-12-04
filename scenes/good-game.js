// Ep15: "Amanhã, vai até o Lucas e diz 'good game'. E fala de verdade."
// No pátio, o Lucas senta no banco ao lado do Miguel; o Miguel vira, levanta a mão e os dois batem um toca-aqui sorrindo.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "good-game", nome: "Good game: toca-aqui com o Lucas", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.62, vol: 0.25 }]; }
export function expressoes(m, c) {
  const D = c.fim - c.inicio;
  return [{ t: c.inicio, expr: "curioso" }, { t: c.inicio + D * 0.45, expr: "sorriso", transicao: 0.4 }, { t: c.inicio + D * 0.65, expr: "alegria", transicao: 0.4 }];
}
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const P = montarPatio(THREE, kit, { tarde: true });
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const lucas = criar(THREE, kit, "lucas"); root.add(lucas.root);
  let C = { inicio: 0, fim: 5 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const mao = smooth(0.4, 0.55, u), bate = smooth(0.58, 0.64, u) * (1 - smooth(0.8, 0.9, u));
    lucas.root.position.set(1.05, 0.62, -1.05); lucas.root.rotation.y = -0.35;
    lucas.pose(t, { sentado: true, bracos: { lx: -0.15 - 2.3 * smooth(0.5, 0.6, u) * (1 - smooth(0.8, 0.9, u)), lz: 0.1 + 0.25 * bate, le: 0, rx: -0.15, rz: -0.1, re: 0 }, cabeca: { yaw: -0.35, pitch: 0.2 * (1 - mao) }, expr: { triste: 0.6 * (1 - mao), smile: mao, aberta: 0.3 * bate } });
    return { miguel: { pos: v3(-0.2, 0.62, -1.15), rot: [0, 0.3, 0], pose: { bracos: { lx: -0.12, lz: 0.14, le: 0, rx: -0.12 - 2.4 * mao * (1 - smooth(0.8, 0.9, u)), rz: -0.14 - 0.3 * bate, re: 0 } }, olhar: { yaw: 0.45, pitch: 0.05 } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.4, 2.8, 8.4], [0.4, 2.6, 7.0], [0.4, 1.8, -1.1], [0.4, 1.9, -1.1], 42) },
      { de: 0.55, fn: plano(THREE, [-3.2, 2.7, 5.6], [-2.8, 2.6, 5.0], [0.3, 2.2, -1.1], [0.3, 2.3, -1.1], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
