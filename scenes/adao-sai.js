// Ep16: "He came out scared, covered in leaves, blaming Eve. But he came out."
// O Adão, vestido de folhas, sai de trás da árvore devagar, de cabeça baixa, e para diante da luz.
import { montarJardim, vestirFolhas, criar, planosProporcionais, plano } from "./_jardim.js";
import { criarOrbe } from "./_luz.js";

export const perfil = { id: "adao-sai", nome: "Adão sai de trás da árvore", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.8, vol: 0.2 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const J = montarJardim(THREE, kit);
  const root = J.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const adao = criar(THREE, kit, "adao"); vestirFolhas(kit, adao); root.add(adao.root);
  const orbe = criarOrbe(THREE, kit, { tamanho: 1.0, luz: 4, alcance: 6 }); root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 8 };
  const SEGS = []; // a mesma cena pode aparecer em mais de um trecho (teaser + história)
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    orbe.mover(() => v3(1.9, 3.4 + Math.sin(t * 2) * 0.12, 2.4), t, { visivel: 1 });
    const sai = smooth(0.1, 0.65, u), levanta = smooth(0.7, 0.95, u);
    adao.root.position.set(1.3 - 1.6 * sai, 0, -3.0 + 3.2 * sai); adao.root.rotation.y = 0.9 - 1.6 * sai;
    adao.pose(t, { andar: sai > 0.02 && sai < 0.98 ? 0.6 : 0, fase: sai * 4, lean: 0.15 * (1 - levanta), bracos: { lx: -0.5, lz: -0.2, le: 1.4, rx: -0.5, rz: 0.2, re: 1.4 },
      cabeca: { yaw: -0.2 * sai, pitch: 0.45 - 0.5 * levanta }, expr: { triste: 0.6 * (1 - levanta), susto: 0.3 * (1 - levanta), smile: 0.2 * levanta } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-3.2, 3.0, 9.2], [-2.8, 2.8, 8.2], [0.4, 1.9, -1.6], [0.0, 1.9, -0.4], 44) },
      { de: 0.6, fn: plano(THREE, [-4.6, 2.9, 5.2], [-4.2, 2.8, 4.6], [-0.3, 2.3, 0.2], [-0.3, 2.3, 0.2], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
