// Ep16: "He'll forgive you before you finish the sentence. So will I." / Pv 28:13
// À noite, na sala: o Miguel senta no sofá ao lado da mãe e conta; ela sorri e o abraça;
// o gato pula no colo dele.
import { montarSala, gato, criar, planosProporcionais, plano } from "./_casa.js";

export const perfil = { id: "miguel-conta", nome: "O Miguel conta para a mãe", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.55), vol: 0.22 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "preocupacao" }, { t: fr(c, 0.35), expr: "aliviado", transicao: 0.4 }, { t: fr(c, 0.6), expr: "alegria", transicao: 0.4 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const S = montarSala(THREE, kit, { noite: true });
  const root = S.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const mae = criar(THREE, kit, "mae2"); root.add(mae.root);
  const G = gato(THREE, kit); root.add(G.g);
  let C = { inicio: 0, fim: 6 };
  const SEGS = []; // a mesma cena pode aparecer em mais de um trecho (teaser + história)
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    G.mexer(t);
    const abraca = smooth(0.3, 0.45, u), pula = smooth(0.6, 0.72, u);
    mae.root.position.set(-2.6 + 0.35 * abraca, 0.55, -3.9); mae.root.rotation.y = 0.5 + 0.3 * abraca;
    mae.pose(t, { sentado: true, bracos: { lx: -0.2 - 0.6 * abraca, lz: -0.1 - 0.9 * abraca, le: 0.4 * abraca, rx: -0.2 - 0.6 * abraca, rz: 0.1 + 0.9 * abraca, re: 0.4 * abraca }, cabeca: { yaw: 0.25, pitch: 0.15 }, expr: { smile: 0.4 + 0.5 * abraca, fechados: 0.6 * abraca * (1 - pula) } });
    // gato: do chão (frente do sofá) pula para o colo do Miguel
    const arco = Math.sin(pula * Math.PI) * 0.9;
    G.g.position.set(0.9 - 0.75 * pula, 0 + 1.05 * pula + arco, -1.9 - 1.05 * pula); G.g.rotation.y = -0.6 + 0.9 * pula;
    return { miguel: { pos: v3(-0.6, 0.62, -3.95), rot: [0, -0.2, 0],
      pose: { bracos: { lx: -0.3 - 0.6 * pula, lz: 0.1, le: 0, rx: -0.3 - 0.6 * pula, rz: -0.1, re: 0 } },
      olhar: { yaw: u < 0.55 ? -0.7 : -0.1, pitch: u < 0.55 ? 0.05 : 0.35 } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.6, 2.9, 3.4], [0.4, 2.8, 2.8], [-1.5, 1.9, -3.9], [-1.4, 1.9, -3.9], 44) },
      { de: 0.55, fn: plano(THREE, [-3.6, 2.8, 2.6], [-3.2, 2.7, 2.2], [-0.8, 1.7, -3.8], [-0.7, 1.6, -3.8], 42) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.6, 0.62, -3.95], rotY: 0 } }, exposicao: 1.0 };
}
