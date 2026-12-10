// "I'd never seen him cry before. I went down for water… and heard him whisper…" O Miguel desce a escada de
// pijama/moletom, para no meio e espia → o pai chorando de mãos juntas, orando.
import { montarCozinha, criar, planosProporcionais, plano } from "./_cozinha.js";
export const perfil = { id: "k-escada", nome: "Escada: Miguel vê o pai", tipo: "acao" };
const fr = (c, f) => c.inicio + (c.fim - c.inicio) * f;
export function sons(m, c) { return [{ som: "grilos", t: c.inicio, vol: 0.18, dur: Math.max(1, c.fim - c.inicio) }]; }
export function expressoes() { return [{ t: 0, expr: "tristeza" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const K = montarCozinha(THREE, kit, {});
  const root = K.root; const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const pai = criar(THREE, kit, "pai"); root.add(pai.root); pai.root.position.set(0, 1.0, -3.05);
  const mig = criar(THREE, kit, "miguelPe"); root.add(mig.root);
  let C = { inicio: 0, fim: 10 }; const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((s) => Math.abs(s.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    // desce 3 degraus (do 6º ao 3º) e para, agachando
    const d = smooth(0.0, 0.32, u), ag = smooth(0.3, 0.4, u);
    const step = 5 - 3 * d; // índice do degrau
    mig.root.position.set(-6.4, 0.5 * (step + 1), 3.2 - step * 0.85 + 0.1);
    mig.root.rotation.y = 1.3 * ag;
    mig.pose(t, { andar: d > 0.02 && d < 0.98 ? 0.6 : 0, fase: t * 1.4, lean: 0.3 * ag, bracos: { lx: -0.3 - 0.5 * ag, lz: 0.2, le: 0.4 * ag, rx: -0.2, rz: -0.15, re: 0 },
      cabeca: { yaw: 0.6 * ag, pitch: 0.15 * ag }, expr: { smile: 0, triste: 0.4 + 0.5 * ag, susto: 0.4 * ag } });
    // o pai: mãos juntas sobre a testa (orando, chorando)
    pai.pose(t, { sentado: true, lean: 0.12, bracos: { lx: -1.7, lz: -0.2, le: 1.3, rx: -1.7, rz: 0.2, re: 1.3 }, cabeca: { yaw: 0, pitch: 0.1 }, expr: { smile: 0, triste: 1, fechados: 0.9, lagrima: 1 } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      // o Miguel descendo a escada (visto da cozinha)
      { de: 0, fn: plano(THREE, [-0.2, 4.8, 8.8], [-0.8, 4.5, 8.0], [-6.2, 3.2, -0.4], [-6.2, 2.6, 0.6], 48) },
      // o pai orando à mesa (o que o Miguel vê)
      { de: 0.42, fn: plano(THREE, [-2.6, 3.9, 4.6], [-2.2, 3.7, 4.0], [0, 2.8, -3.0], [0, 2.8, -3.0], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, -2) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
