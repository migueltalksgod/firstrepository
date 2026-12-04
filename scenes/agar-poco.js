// Ep18: "Then I opened her eyes, and there was a well of water, right there." (Gn 21:19)
// Agar levanta o rosto e vê o poço (que aparece brilhando); corre, enche o odre e dá água ao menino, que sorri.
import { montarBerseba, arbusto, odre, poco, criar, planosProporcionais, plano } from "./_agar.js";
export const perfil = { id: "agar-poco", nome: "O poço no deserto", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.15, vol: 0.25 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const D = montarBerseba(THREE, kit);
  const root = D.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const arb = arbusto(THREE, kit, 1); arb.position.set(0, 0, -1.2); arb.scale.setScalar(1.4); root.add(arb);
  const P = poco(THREE, kit); P.position.set(3.4, 0, 0.6); root.add(P);
  const agar = criar(THREE, kit, "agar"), ismael = criar(THREE, kit, "ismael"); root.add(agar.root, ismael.root);
  const od = odre(THREE, kit, 1); root.add(od);
  let C = { inicio: 0, fim: 8 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const surge = smooth(0.05, 0.25, u), vai = smooth(0.28, 0.45, u), volta = smooth(0.55, 0.72, u), bebe = smooth(0.74, 0.82, u);
    P.position.y = -1.0 * (1 - surge); P.scale.setScalar(0.4 + 0.6 * surge);
    // Agar: de onde estava (longe) até o poço, depois até o menino
    const pA = v3(3.2, 0, -4.6), pP = v3(4.6, 0, 1.3), pM = v3(1.1, 0, 0.5);
    const pos = vai < 1 ? pA.clone().lerp(pP, vai) : pP.clone().lerp(pM, volta);
    agar.root.position.copy(pos);
    agar.root.rotation.y = vai < 1 ? -1.6 : volta < 1 ? -1.5 : -1.2;
    const andando = (vai > 0.02 && vai < 0.98) || (volta > 0.02 && volta < 0.98);
    agar.pose(t, { andar: andando ? 1 : 0, fase: (vai + volta) * 5, bracos: { lx: -0.9 * bebe - 0.2, lz: 0.1, le: 0.3, rx: -0.9 * bebe - 0.2, rz: -0.1, re: 0.3 }, cabeca: { pitch: 0.2 * bebe }, expr: { smile: 0.9 * surge, susto: 0.4 * surge * (1 - vai), lagrima: 0.4 * (1 - surge) } });
    od.position.copy(pos).add(v3(-0.45 - 0.2 * bebe, 1.5 - 0.2 * bebe, 0.2)); od.rotation.z = 0.4 + 0.8 * bebe;
    ismael.root.position.set(0.1, 0, -0.2); ismael.root.rotation.y = 0.6;
    ismael.pose(t, { sentado: true, bracos: { lx: -0.9 * bebe - 0.2, lz: 0.2, le: 0.4 * bebe, rx: -0.2, rz: -0.2, re: 0 }, cabeca: { pitch: -0.1 }, expr: { smile: 0.3 + 0.6 * bebe, triste: 0.5 * (1 - volta) } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.8, 3.0, 7.8], [1.2, 2.9, 7.2], [3.8, 1.3, 1.0], [3.6, 1.3, 1.0], 48) },
      { de: 0.55, fn: plano(THREE, [-2.4, 2.8, 7.0], [-2.0, 2.7, 6.4], [0.8, 1.5, 0.2], [0.7, 1.5, 0.2], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
