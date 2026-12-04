// Ep19: "8 days later, I came back. For him. I said, 'Reach hither thy finger, and behold my hands.'" (Jo 20:27)
// Jesus de frente para Tomé estende as duas mãos abertas (com as marcas); Tomé se aproxima devagar e estende o dedo.
import { montarCenaculo, discipulos, criar, planosProporcionais, plano } from "./_cenaculo.js";
export const perfil = { id: "tome-maos", nome: "Tomé e as mãos de Jesus", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { smooth, clamp01, box } = kit;
  const S = montarCenaculo(THREE, kit);
  const root = S.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const jesus = criar(THREE, kit, "jesus"), tome = criar(THREE, kit, "tome"); root.add(jesus.root, tome.root);
  const ds = discipulos(THREE, kit).slice(0, 3); ds.forEach((d, i) => { d.root.position.set(-3 + i * 3, 0, -2.6); d.root.rotation.y = 0.2 - i * 0.2; root.add(d.root); });
  let C = { inicio: 0, fim: 8 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    const u = clamp01((t - C.inicio) / Math.max(0.5, C.fim - C.inicio));
    const abre = smooth(0.1, 0.3, u), vem = smooth(0.3, 0.75, u), toca = smooth(0.75, 0.9, u);
    jesus.root.position.set(-0.6, 0, 0.6); jesus.root.rotation.y = Math.PI / 2;
    jesus.pose(t, { bracos: { lx: -1.3 * abre, lz: 0.35 * abre, le: 0, rx: -1.3 * abre, rz: -0.35 * abre, re: 0 }, cabeca: { pitch: 0.05 }, expr: { smile: 0.8 } });
    tome.root.position.set(1.9 - 1.2 * vem, 0, 0.6); tome.root.rotation.y = -Math.PI / 2;
    tome.pose(t, { andar: vem > 0.02 && vem < 0.98 ? 0.5 : 0, fase: vem * 3, bracos: { lx: -0.2, lz: 0.1, le: 0, rx: -0.3 - 1.1 * toca, rz: -0.1, re: 0 }, cabeca: { pitch: 0.25 * (1 - toca) + 0.2 * toca }, expr: { susto: 0.4 * (1 - toca), triste: 0.3 * (1 - vem), lagrima: 0.6 * toca, smile: 0.4 * toca } });
    ds.forEach((d, i) => d.pose(t + i, { expr: { smile: 0.7 } }));
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0.4, 3.0, 9.6], [0.3, 2.9, 8.8], [0.4, 2.0, 0.6], [0.4, 2.1, 0.6], 46) },
      { de: 0.55, fn: plano(THREE, [0.3, 2.6, 4.6], [0.3, 2.6, 4.2], [0.3, 2.3, 0.6], [0.3, 2.3, 0.6], 40) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
