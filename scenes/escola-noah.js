// Ep17: "Then tomorrow, you'll sit next to Noah at lunch."
// Dia seguinte: o Miguel senta ao lado do Noah; os dois oram de olhos fechados e depois sorriem um para o outro.
import { montarAlmoco, criar, planosProporcionais, plano } from "./_almoco.js";
export const perfil = { id: "escola-noah", nome: "Sentar com o Noah", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "brilho", t: fr(c, 0.7), vol: 0.2 }]; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "determinacao" }, { t: fr(c, 0.3), expr: "paz", transicao: 0.4 }, { t: fr(c, 0.7), expr: "alegria", transicao: 0.4 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const P = montarAlmoco(THREE, kit);
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const noah = criar(THREE, kit, "noah"); root.add(noah.root);
  let C = { inicio: 0, fim: 5 };
  const SEGS = []; // a mesma cena pode aparecer em mais de um trecho (teaser + história)
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const ora = smooth(0.25, 0.35, u) * (1 - smooth(0.62, 0.7, u)), sorri = smooth(0.68, 0.8, u);
    noah.root.position.set(0.75, 0.62, -1.15); noah.root.rotation.y = -0.35 * sorri;
    noah.pose(t, { sentado: true, bracos: { lx: -0.6 - 0.65 * ora, lz: -0.32 * ora, le: 0, rx: -0.6 - 0.65 * ora, rz: 0.32 * ora, re: 0 }, cabeca: { pitch: 0.35 * ora, yaw: -0.4 * (1 - ora) * (u < 0.25 ? 1 : 0) - 0.3 * sorri }, expr: { fechados: ora, smile: 0.5 + 0.5 * sorri } });
    return { miguel: { pos: v3(-0.75, 0.62, -1.15), rot: [0, 0.3 * sorri, 0], pose: { bracos: { lx: -0.6 - 0.65 * ora, lz: -0.32 * ora, le: 0, rx: -0.6 - 0.65 * ora, rz: 0.32 * ora, re: 0 } },
      olhar: { yaw: u < 0.25 ? 0.5 : 0.45 * sorri, pitch: ora > 0.5 ? -0.4 : 0.05 } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.2, 3.0, 7.0], [0.1, 2.9, 6.2], [0, 2.0, -1.1], [0, 2.0, -1.1], 42) },
      { de: 0.6, fn: plano(THREE, [-2.4, 2.7, 4.6], [-2.1, 2.6, 4.1], [0.1, 2.1, -1.1], [0.1, 2.15, -1.1], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [-0.75, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
