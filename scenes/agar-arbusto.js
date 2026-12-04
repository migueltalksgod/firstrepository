// Ep18: "And it ran out. Hagar laid the boy under a bush, sat down far away, and cried." (Gn 21:15-16)
// Sol forte: o menino sentado à sombra do arbusto, de cabeça baixa; o odre vazio no chão; Agar sentada longe, de costas, chorando.
import { montarBerseba, arbusto, odre, criar, planosProporcionais, plano } from "./_agar.js";
export const perfil = { id: "agar-arbusto", nome: "O menino debaixo do arbusto", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const D = montarBerseba(THREE, kit);
  const root = D.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const arb = arbusto(THREE, kit, 1); arb.position.set(0, 0, -1.2); arb.scale.setScalar(1.4); root.add(arb);
  const agar = criar(THREE, kit, "agar"), ismael = criar(THREE, kit, "ismael"); root.add(agar.root, ismael.root);
  const od = odre(THREE, kit, 0.1); od.position.set(1.0, 0, 0.6); od.rotation.z = 1.4; root.add(od);
  let C = { inicio: 0, fim: 8 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    ismael.root.position.set(0.1, 0, -0.2); ismael.root.rotation.y = 0.2;
    ismael.pose(t, { sentado: true, lean: 0.25, bracos: { lx: -0.2, lz: 0.2, le: 0, rx: -0.2, rz: -0.2, re: 0 }, cabeca: { pitch: 0.45 }, expr: { triste: 0.9, fechados: 0.6, smile: 0 } });
    const chora = Math.sin(t * 5) * 0.04;
    agar.root.position.set(3.2, 0, -4.6); agar.root.rotation.y = 2.4;
    agar.pose(t, { sentado: true, lean: 0.45 + chora, bracos: { lx: -2.4, lz: -0.3, le: 1.4, rx: -2.4, rz: 0.3, re: 1.4 }, cabeca: { pitch: 0.4 }, expr: { triste: 1, lagrima: 1, smile: 0 } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.6, 2.2, 5.4], [0.5, 2.0, 4.6], [0.1, 1.0, -0.2], [0.1, 1.0, -0.2], 42) },
      { de: 0.5, fn: plano(THREE, [0.6, 2.8, 9.4], [0.8, 2.7, 8.8], [1.4, 1.2, -1.8], [1.4, 1.2, -1.8], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
