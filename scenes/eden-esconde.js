// Ep16: "when he heard Me walking in the garden in the cool of the day, he ran and hid behind the trees" /
// "I called him. 'Where art thou?'". O Adão agachado atrás da árvore grande, espiando com medo;
// a bola de luz (Deus) anda devagar pelo jardim, procurando, e para perto da árvore.
import { montarJardim, criar, planosProporcionais, plano } from "./_jardim.js";
import { criarOrbe } from "./_luz.js";

export const perfil = { id: "eden-esconde", nome: "Adão se esconde no jardim", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.55, vol: 0.2 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, ease } = kit;
  const J = montarJardim(THREE, kit);
  const root = J.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const adao = criar(THREE, kit, "adao"); root.add(adao.root);
  const orbe = criarOrbe(THREE, kit, { tamanho: 1.0, luz: 4, alcance: 6 }); root.add(orbe.root, orbe.trilha);
  let C = { inicio: 0, fim: 8 };
  const SEGS = []; // a mesma cena pode aparecer em mais de um trecho (teaser + história)
  const caminho = (t) => {
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const k = ease.inOut(Math.min(1, u / 0.85));
    return v3(-9 + 8.2 * k, 2.2 + Math.sin(t * 2) * 0.15, 4 - 1.5 * k);
  };
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    orbe.mover(caminho, t, { visivel: smooth(0, 0.08, u) });
    // agachado (sentado no chão, encolhido) atrás do tronco, espiando pela direita
    const espia = 0.5 + 0.5 * Math.sin(t * 1.3);
    adao.root.position.set(1.0, 0.0, -3.3); adao.root.rotation.y = 1.5;
    adao.pose(t, { sentado: true, lean: 0.35, bracos: { lx: -1.3, lz: -0.3, le: 1.3, rx: -1.3, rz: 0.3, re: 1.3 }, cabeca: { yaw: 0.35 - 0.5 * espia, pitch: 0.1 }, expr: { susto: 0.6, triste: 0.4, smile: 0 } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // por trás/lado da árvore: o Adão escondido em primeiro plano, a luz chegando ao fundo
      { de: 0, fn: plano(THREE, [6.4, 2.4, -1.4], [5.6, 2.3, -1.8], [0.6, 1.5, -3.0], [0.8, 1.5, -3.2], 46) },
      // de frente: a luz parada perto da árvore
      { de: 0.55, fn: plano(THREE, [-4.6, 3.2, 8.6], [-4.0, 3.0, 7.6], [-0.4, 2.0, -1.2], [-0.2, 2.0, -1.6], 44) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
