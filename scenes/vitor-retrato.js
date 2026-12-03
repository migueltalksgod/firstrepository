// Ep2: quando Deus diz "Vitor", o Vitor aparece (pedido do usuário): sozinho no banco do pátio,
// sorrindo e acenando, com a câmera se aproximando devagar do rosto dele.
import { montarPatio, criar, planosProporcionais, plano } from "./_escola.js";

export const perfil = { id: "vitor-retrato", nome: "Vitor sorrindo no pátio", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }

export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const P = montarPatio(THREE, kit);
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const vitor = criar(THREE, kit, "vitor");
  vitor.root.position.set(0.2, 0.62, -1.05);
  vitor.root.rotation.y = -0.35;
  root.add(vitor.root);
  let C = { inicio: 0, fim: 3 };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const acena = smooth(0.15, 0.35, u) * (1 - smooth(0.8, 0.95, u));
    vitor.pose(t, {
      sentado: true,
      bracos: { lx: -0.15, lz: 0.08, le: 0, rx: -0.2 - 2.4 * acena, rz: -0.25 - 0.35 * acena + Math.sin(t * 9) * 0.25 * acena, re: 0 },
      cabeca: { yaw: 0.1 + Math.sin(t * 1.1) * 0.05, pitch: 0.05 },
      expr: { smile: 0.95, aberta: 0.25 * acena },
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim };
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-1.6, 2.4, 5.4], [-1.25, 2.2, 4.1], [0.15, 1.65, -1.0], [0.15, 1.85, -1.0], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0.2, 0.62, -1.05], rotY: 0 } }, exposicao: 1.0 };
}
