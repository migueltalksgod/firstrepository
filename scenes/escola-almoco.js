// Ep17: "Noah prayed before he ate, and Lucas laughed at him. Then Lucas turned to me. 'You don't believe that stuff, right?'"
// + "I said no. And I laughed with them. Noah looked at me, and I looked down at my tray."
// Mesa do almoço: o Noah ora de olhos fechados; o Lucas ri e aponta; o Lucas pergunta ao Miguel; o Miguel ri junto;
// o Noah olha para o Miguel; o Miguel abaixa a cabeça para a bandeja.
import { montarAlmoco, criar, planosProporcionais, plano } from "./_almoco.js";
export const perfil = { id: "escola-almoco", nome: "O almoço: Noah ora, Lucas ri", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons() { return []; }
export function expressoes(m, c) { return [{ t: c.inicio, expr: "curioso" }, { t: fr(c, 0.36), expr: "duvida", transicao: 0.3 }, { t: fr(c, 0.52), expr: "risada", transicao: 0.3 }, { t: fr(c, 0.74), expr: "tristeza", transicao: 0.4 }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const P = montarAlmoco(THREE, kit);
  const root = P.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const noah = criar(THREE, kit, "noah"), lucas = criar(THREE, kit, "lucas"); root.add(noah.root, lucas.root);
  let C = { inicio: 0, fim: 14 };
  const SEGS = []; // a mesma cena pode aparecer em mais de um trecho (teaser + história)
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    P.atualizarExtras(t);
    const ora = 1 - smooth(0.62, 0.68, u), ri = smooth(0.12, 0.2, u) * (1 - smooth(0.6, 0.7, u)), pergunta = smooth(0.3, 0.38, u), olha = smooth(0.66, 0.74, u);
    noah.root.position.set(1.5, 0.62, -1.15); noah.root.rotation.y = -0.6 * olha;
    noah.pose(t, { sentado: true, bracos: { lx: -1.25 * ora - 0.6 * (1 - ora), lz: -0.32 * ora, le: 0, rx: -1.25 * ora - 0.6 * (1 - ora), rz: 0.32 * ora, re: 0 }, cabeca: { pitch: 0.35 * ora, yaw: -0.3 * olha }, expr: { fechados: ora, smile: 0.3 * ora, triste: 0.7 * olha } });
    lucas.root.position.set(-1.5, 0.62, -1.15); lucas.root.rotation.y = 0.5 - 0.1 * pergunta;
    const gargalhada = Math.abs(Math.sin(t * 9)) * 0.08 * ri;
    lucas.pose(t, { sentado: true, lean: -0.1 * ri + gargalhada, bracos: { lx: -0.4, lz: 0.1, le: 0, rx: -1.4 * ri * (1 - pergunta), rz: -0.3, re: 0 }, cabeca: { yaw: 0.5 + 0.1 * pergunta, pitch: -0.1 * ri }, expr: { smile: 0.4 + 0.6 * ri, aberta: 0.6 * ri, bravo: 0.15 * ri } });
    const riM = smooth(0.5, 0.56, u) * (1 - smooth(0.68, 0.74, u)), baixa = smooth(0.74, 0.82, u);
    return { miguel: { pos: v3(0, 0.62, -1.15), rot: [0, 0, 0], pose: { bracos: { lx: -0.7, lz: 0.1, le: 0, rx: -0.7, rz: -0.1, re: 0 } },
      olhar: { yaw: u < 0.3 ? -0.6 : u < 0.66 ? 0.6 : u < 0.74 ? -0.55 : 0, pitch: baixa > 0.5 ? -0.55 : 0.05 + 0.1 * riM } } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.4, 3.4, 8.6], [0.3, 3.2, 7.8], [0, 2.0, -1.0], [0, 2.0, -1.0], 44) },
      { de: 0.34, fn: plano(THREE, [-3.6, 2.9, 5.4], [-3.2, 2.8, 4.8], [-0.3, 2.1, -1.1], [-0.2, 2.1, -1.1], 42) },
      { de: 0.66, fn: plano(THREE, [3.4, 2.9, 5.0], [3.0, 2.8, 4.4], [0.6, 2.0, -1.1], [0.5, 1.95, -1.1], 42) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, 0.62, -1.15], rotY: 0 } }, exposicao: 1.0 };
}
