// Ep18: "No. Because I heard him. 'God heard the voice of the lad.' Not the mother. The boy." (Gn 21:17)
// A luz (Deus) desce do céu e para junto do menino debaixo do arbusto; ele levanta a cabeça e olha para a luz.
import { montarBerseba, arbusto, odre, criar, planosProporcionais, plano } from "./_agar.js";
import { criarOrbe } from "./_luz.js";
export const perfil = { id: "agar-ouvi", nome: "Deus ouviu o menino", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.4, vol: 0.25 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const D = montarBerseba(THREE, kit);
  const root = D.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const arb = arbusto(THREE, kit, 1); arb.position.set(0, 0, -1.2); arb.scale.setScalar(1.4); root.add(arb);
  const ismael = criar(THREE, kit, "ismael"); root.add(ismael.root);
  const od = odre(THREE, kit, 0.1); od.position.set(1.0, 0, 0.6); od.rotation.z = 1.4; root.add(od);
  const orbe = criarOrbe(THREE, kit, { tamanho: 1.0, luz: 5, alcance: 6 }); root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 8 };
  const SEGS = [];
  const caminho = (t) => {
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const k = ease.inOut(Math.min(1, u / 0.45));
    const alvo = v3(1.5 + Math.cos(t * 1.5) * 0.3 * k, 2.9, 0.2 + Math.sin(t * 1.5) * 0.3 * k);
    return v3(-3, 9, -4).lerp(alvo, k);
  };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    orbe.mover(caminho, t, { visivel: smooth(0, 0.08, u) });
    const ergue = smooth(0.4, 0.6, u);
    ismael.root.position.set(0.1, 0, -0.2); ismael.root.rotation.y = 0.2 + 0.4 * ergue;
    ismael.pose(t, { sentado: true, lean: 0.25 * (1 - ergue), bracos: { lx: -0.2 - 0.6 * ergue, lz: 0.2, le: 0, rx: -0.2, rz: -0.2, re: 0 }, cabeca: { pitch: 0.45 - 0.75 * ergue, yaw: 0.2 * ergue }, expr: { triste: 0.9 * (1 - ergue), fechados: 0.6 * (1 - ergue), smile: 0.8 * ergue, susto: 0.2 * ergue } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-2.0, 2.2, 6.4], [-1.6, 2.2, 5.6], [0.0, 2.6, -0.6], [0.3, 1.6, -0.2], 46) },
      { de: 0.5, fn: plano(THREE, [1.8, 1.9, 4.0], [1.5, 1.9, 3.5], [0.3, 1.3, -0.2], [0.3, 1.35, -0.2], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
