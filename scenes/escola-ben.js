// Ep19: "Ben. He said God's just a story grown-ups tell kids so they won't be scared of the dark."
// No banco do pátio: o Ben ri e fala gesticulando; o Miguel ao lado fica sério, olha para baixo, pensativo.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";
export const perfil = { id: "escola-ben", nome: "O Ben e a dúvida", tipo: "acao" };
export function sons() { return []; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "curioso" }, { t: c.inicio + (c.fim - c.inicio) * 0.35, expr: "pensativo", transicao: 0.4 }, { t: c.inicio + (c.fim - c.inicio) * 0.65, expr: "preocupacao", transicao: 0.4 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const P = montarPatio(THREE, kit, { tarde: true });
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ben = criar(THREE, kit, "ben"); root.add(ben.root);
  let C = { inicio: 0, fim: 12 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const fala = 1 - smooth(0.4, 0.5, u), g = Math.sin(t * 4);
    ben.root.position.set(1.05, 0.62, -1.05); ben.root.rotation.y = -0.4;
    ben.pose(t, { sentado: true, lean: -0.05 * fala, bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.6 - 0.5 * Math.max(0, g) * fala, rz: -0.4, re: 0.4 }, cabeca: { yaw: -0.4 }, expr: { smile: 0.7, aberta: 0.4 * Math.max(0, g) * fala } });
    return { miguel: { pos: v3(-0.2, 0.62, -1.15), rot: [0, 0.25, 0], pose: { bracos: { lx: -0.15, lz: 0.12, le: 0, rx: -0.15, rz: -0.12, re: 0 } }, olhar: { yaw: u < 0.4 ? 0.5 : 0, pitch: u < 0.4 ? 0.05 : u < 0.7 ? -0.3 : 0.3 } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.4, 2.8, 8.4], [0.4, 2.6, 7.0], [0.4, 1.8, -1.1], [0.4, 1.9, -1.1], 42) },
      { de: 0.45, fn: plano(THREE, [-2.8, 2.5, 4.8], [-2.5, 2.5, 4.3], [-0.1, 2.0, -1.1], [-0.1, 2.05, -1.1], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.2, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
