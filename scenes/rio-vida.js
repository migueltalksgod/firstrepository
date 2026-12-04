// Ep20: "And a river of the water of life, clear as crystal, flowing from My throne, with trees on both sides..." (Ap 22:1-2)
// A câmera sobe o rio de cristal entre as árvores carregadas de frutas coloridas, rumo à luz do trono.
import { montarRio, planosProporcionais, plano } from "./_ceu.js";
export const perfil = { id: "rio-vida", nome: "O rio da água da vida", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) {
  const S = montarRio(THREE, kit);
  const root = S.root;
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  let C = { inicio: 0, fim: 8 };
  const SEGS = [];
  function atualizar(t, { inicio }) {
    if (inicio !== undefined && inicio !== C.inicio) C = SEGS.find((g) => Math.abs(g.inicio - inicio) < 0.01) || { ...C, inicio };
    S.agua.material.emissiveIntensity = 1 + Math.sin(t * 2) * 0.15;
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    C = { inicio, fim }; SEGS.push(C);
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [0, 2.4, 10.0], [0, 2.2, 0.0], [0, 1.6, -10], [0, 1.8, -24], 52) },
      { de: 0.5, fn: plano(THREE, [-0.8, 2.8, -1.0], [-0.6, 2.9, -3.0], [-4.6, 3.4, -14.0], [-4.6, 3.6, -16.0], 48) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 1, 0) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
