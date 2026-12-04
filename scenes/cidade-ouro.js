// Ep20: "John saw it, a city with 12 gates of pearl and a street of pure gold so clear that it looked like glass." (Ap 21:21)
// A câmera chega pelo campo, passa pelo portão de pérola e desliza sobre a rua de ouro brilhante.
import { montarCidade, criar, planosProporcionais, plano } from "./_ceu.js";
export const perfil = { id: "cidade-ouro", nome: "A cidade de ouro", tipo: "acao" };
export function sons(m, c) { return [{ som: "brilho", t: c.inicio + (c.fim - c.inicio) * 0.3, vol: 0.22 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const { clamp01 } = kit;
  const S = montarCidade(THREE, kit);
  const root = S.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const gente = ["ceuBranco1", "ceuBranco2", "menina", "menino"].map((n, i) => { const p = criar(THREE, kit, n, { semente: 2050 + i }); p.root.position.set(i % 2 ? 1.2 : -1.2, 0.45, -14 - i * 3); p.root.rotation.y = Math.PI + (i % 2 ? -0.3 : 0.3); root.add(p.root); return p; });
  let C = { inicio: 0, fim: 8 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    gente.forEach((p, i) => { p.root.position.z = -14 - i * 3 - ((t * 0.6) % 6); p.pose(t + i, { andar: 0.7, fase: t * 1.2 + i, expr: { smile: 0.9 } }); });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0, 3.0, 8.0], [0, 2.6, 0.0], [0, 3.8, -6], [0, 2.0, -20], 50) },
      { de: 0.55, fn: plano(THREE, [-1.6, 0.9, -8.0], [-1.0, 0.9, -12.0], [0.6, 0.5, -16], [0.6, 0.8, -26], 50) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
