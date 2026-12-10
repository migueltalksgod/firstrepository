// "Once, My people crossed a desert with nothing to eat. Every morning, I sent bread down from the sky. Just enough for that day."
import { montarDeserto, planosProporcionais, plano } from "./_deserto-k.js";
export const perfil = { id: "k-mana", nome: "Maná caindo do céu", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + 0.6, vol: 0.25 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const D = montarDeserto(THREE, kit); const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  function atualizar(t) {
    D.cair(t);
    D.povo.forEach((b, i) => {
      const x = -6 + (i % 4) * 3.6 + Math.sin(i * 3) * 0.6, z = -0.5 - Math.floor(i / 4) * 3.2;
      b.root.position.set(x, 0, z); b.root.rotation.y = Math.sin(i * 2) * 0.7;
      const olha = 0.5 + 0.5 * Math.sin(t * 0.9 + i);
      b.pose(t + i, { bracos: { lx: -2.3 * olha - 0.3, lz: 0.25, le: 0, rx: -2.3 * olha - 0.3, rz: -0.25, re: 0 }, cabeca: { pitch: -0.55 * olha }, expr: { smile: 0.9, aberta: 0.4 * olha, susto: 0.2 } });
    });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [-8, 6, 13], [-6.5, 5, 11.5], [0, 2.5, -3], [0, 3.2, -3], 46) },
      { de: 0.5, fn: plano(THREE, [-1.5, 2.8, 9.0], [-1.0, 2.8, 8.2], [-1.0, 2.8, -1.5], [-1.0, 3.2, -1.5], 46) },
    ], inicio, fim);
  }
  return { root: D.root, atualizar, planos, ancoras: { centro: () => v3(0, 1, -3) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
