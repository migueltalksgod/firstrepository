// Ep19: "And when they told him, he said, 'Except I shall see in his hands the print of the nails, I will not believe.'" (Jo 20:25)
// Os discípulos rodeiam Tomé, falando animados e gesticulando; Tomé cruza os braços e balança a cabeça.
import { montarCenaculo, discipulos, criar, planosProporcionais, plano } from "./_cenaculo.js";
export const perfil = { id: "tome-duvida", nome: "Tomé duvida", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01 } = kit;
  const S = montarCenaculo(THREE, kit);
  const root = S.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const ds = discipulos(THREE, kit).slice(0, 3); ds.forEach((d) => root.add(d.root));
  const tome = criar(THREE, kit, "tome"); root.add(tome.root);
  const pos = [[-1.6, 1.2], [1.6, 1.0], [0.2, -0.4]];
  let C = { inicio: 0, fim: 8 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const cruza = smooth(0.3, 0.42, u), nega = Math.sin(t * 5) * 0.35 * smooth(0.45, 0.55, u) * (1 - smooth(0.85, 0.95, u));
    tome.root.position.set(0, 0, 2.6); tome.root.rotation.y = 0;
    tome.pose(t, { bracos: { lx: -1.3 * cruza, lz: -0.6 * cruza, le: 1.6 * cruza, rx: -1.3 * cruza, rz: 0.6 * cruza, re: 1.6 * cruza }, cabeca: { yaw: nega, pitch: -0.05 }, expr: { bravo: 0.35 * cruza, smile: 0, triste: 0.2 } });
    ds.forEach((d, i) => {
      const [x, z] = pos[i]; d.root.position.set(x, 0, z); d.root.rotation.y = Math.atan2(0 - x, 2.6 - z);
      const g = Math.sin(t * 4 + i * 1.7);
      d.pose(t + i, { bracos: { lx: -0.4, lz: 0.2, le: 0, rx: -1.1 - 0.5 * Math.max(0, g), rz: -0.3, re: 0.3 }, expr: { smile: 0.9, aberta: 0.4 * Math.max(0, g) } });
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [2.6, 3.4, 9.6], [2.2, 3.2, 8.8], [0, 1.8, 1.2], [0, 1.9, 1.4], 46) },
      { de: 0.45, fn: plano(THREE, [0.8, 3.0, 7.6], [0.6, 3.0, 7.0], [0, 2.7, 2.6], [0, 2.75, 2.6], 38) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
