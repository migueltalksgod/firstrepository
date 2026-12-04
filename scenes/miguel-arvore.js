// Ep16: "I'm calling you, the same way I called Adam. Where are you, Miguel?" / "Here, Father. Behind the tree."
// O Miguel sentado no chão atrás da árvore grande do jardim, (pernas esticadas, regra do canal);
// a luz chega devagar e para ao lado dele; ele se inclina para fora e olha para a luz.
import { montarJardim, planosProporcionais, plano } from "./_jardim.js";
import { criarOrbe } from "./_luz.js";

export const perfil = { id: "miguel-arvore", nome: "O Miguel atrás da árvore", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.45, vol: 0.22 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "preocupacao" }, { t: c.inicio + (c.fim - c.inicio) * 0.5, expr: "comovido", transicao: 0.6 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const J = montarJardim(THREE, kit);
  const root = J.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const orbe = criarOrbe(THREE, kit, { tamanho: 1.0, luz: 4, alcance: 6 }); root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 8 };
  const SEGS = []; // a mesma cena pode aparecer em mais de um trecho (teaser + história)
  const caminho = (t) => {
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const k = ease.inOut(Math.min(1, u / 0.45));
    return v3(-6 + 4.4 * k, 2.9 + Math.sin(t * 2) * 0.12, 3.2 - 1.4 * k);
  };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    orbe.mover(caminho, t, { visivel: smooth(0, 0.06, u) });
    const sai = smooth(0.45, 0.65, u);
    return { miguel: { pos: v3(0.6 - 0.9 * sai, 0.05, -0.35 + 0.4 * sai), rot: [0, -0.2 - 0.4 * sai, 0],
      pose: { bracos: { lx: -0.2, lz: 0.12, le: 0, rx: -0.2, rz: -0.12, re: 0 } },
      olhar: { yaw: 0, pitch: 0.05 + 0.3 * smooth(0.25, 0.5, u) } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [3.6, 2.6, 5.6], [3.2, 2.5, 5.0], [-0.2, 1.7, -0.6], [-0.3, 1.7, -0.6], 46) },
      { de: 0.5, fn: plano(THREE, [-1.6, 2.9, 7.0], [-1.4, 2.8, 6.3], [-0.3, 1.7, -0.1], [-0.4, 1.8, -0.1], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0.6, 0.05, -0.35], rotY: 0 } }, exposicao: 1.0 };
}
