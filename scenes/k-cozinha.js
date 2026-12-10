// "…when you saw him at that kitchen table, buried in bills." Cozinha de madrugada: o pai sentado à mesa cheia de
// contas, sob a luminária, mãos na testa, chorando. Ao fundo, na escada, o Miguel espiando (boneco em pé).
import { montarCozinha, criar, planosProporcionais, plano } from "./_cozinha.js";
export const perfil = { id: "k-cozinha", nome: "Cozinha: o pai chorando", tipo: "acao" };
export function sons(m, c) { return [{ som: "grilos", t: c.inicio, vol: 0.18, dur: Math.max(1, c.fim - c.inicio) }]; }
export function expressoes() { return [{ t: 0, expr: "tristeza" }]; }
export function paiChorando(pai, t, k = 1) {
  pai.pose(t, { sentado: true, lean: 0.12, bracos: { lx: -1.2, lz: 0.15, le: 0.3, rx: -2.5, rz: -0.35, re: 1.7 },
    cabeca: { yaw: 0.1, pitch: 0.14 + Math.sin(t * 2.2) * 0.03 }, expr: { smile: 0, triste: 1, fechados: 0.55, lagrima: k } });
}
export function construir(THREE, kit) {
  const K = montarCozinha(THREE, kit, {});
  const root = K.root; const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  const pai = criar(THREE, kit, "pai"); root.add(pai.root); pai.root.position.set(0, 1.0, -3.05);
  const mig = criar(THREE, kit, "miguelPe"); root.add(mig.root);
  function atualizar(t) {
    paiChorando(pai, t);
    // Miguel agachado num degrau, espiando por trás do corrimão
    mig.root.position.set(-6.2, 1.5, 0.65); mig.root.rotation.y = 0.9;
    mig.pose(t, { lean: 0.25, bracos: { lx: -0.9, lz: 0.3, le: 0.6, rx: -1.0, rz: -0.2, re: 0.4 }, cabeca: { yaw: 0.25, pitch: 0.1 }, expr: { smile: 0, triste: 0.9, susto: 0.2 } });
    return { miguel: { visivel: false } };
  }
  function planos(marcos, fim, inicio) {
    return planosProporcionais([
      { de: 0, fn: plano(THREE, [2.6, 5.2, 8.6], [2.2, 4.8, 7.6], [-1.2, 2.4, -2.2], [-0.8, 2.4, -2.4], 50) },
      { de: 0.5, fn: plano(THREE, [1.8, 3.4, 4.4], [1.4, 3.35, 3.8], [0, 3.0, -3.0], [0, 3.0, -3.0], 46) },
    ], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, -2) }, lugares: { principal: { pos: [0, -50, 0], rotY: 0 } }, exposicao: 1.0 };
}
