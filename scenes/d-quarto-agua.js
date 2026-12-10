// en22: "Não tem força nem pra beber água sozinha."
// Quarto da mãe à tarde (luz dourada pela janela). A mãe sentada na cama, sem força; o Miguel ao lado da cama
// segura o copo d'água junto da boca dela, com as duas mãos. Ela apoia a mão no copo.
import { criar, planosProporcionais, plano } from "../engine/lib/cenario.js";
import { montarQuartoMae } from "./d-quarto-mae.js";
export const perfil = { id: "d-quarto-agua", nome: "O Miguel dá água pra mãe", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "tristeza" }]; }
export function construir(THREE, kit) {
  const Q = montarQuartoMae(THREE, kit, { dia: true });
  const E = 1.7, root = new THREE.Group(); Q.root.scale.setScalar(E); root.add(Q.root);
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  Q.lua.color.set(0xffc880); Q.lua.intensity = 2.6; Q.lua.position.set(2, 5, -1);
  const mae = criar(THREE, kit, "mae2"); Q.root.add(mae.root); mae.root.scale.setScalar(1 / E);
  const mig = criar(THREE, kit, "miguelPe"); Q.root.add(mig.root); mig.root.scale.setScalar(1 / E);
  const copo = Q.copo; Q.root.add(copo);
  function atualizar(t) {
    mae.root.position.set(0.55, 1.22, -3.1); mae.root.rotation.y = -0.75;
    mae.pose(t, { sentado: true, vivo: true, lean: 0.12, bracos: { lx: -0.9, lz: 0.2, le: 0.9, rx: -0.3, rz: -0.2, re: 0.6 }, cabeca: { yaw: -0.2, pitch: 0.18 }, expr: { smile: 0.05, triste: 0.85, fechados: 0.3 } });
    mig.root.position.set(-0.75, 0, -1.85); mig.root.rotation.y = 2.15;
    mig.pose(t, { vivo: true, bracos: { lx: -1.55, lz: -0.2, le: 0.15, rx: -1.55, rz: 0.2, re: 0.15 }, cabeca: { yaw: 0.05, pitch: -0.15 }, expr: { smile: 0.15, triste: 0.5 } });
    copo.position.set(-0.08, 1.55, -2.45); copo.visible = true;
    return { miguel: { visivel: false } };
  }
  function planos(m, fim, inicio) {
    const W = (a) => a.map((v) => v * E);
    return planosProporcionais([{ de: 0, fn: plano(THREE, W([-2.5, 2.5, 0.9]), W([-2.3, 2.4, 0.6]), W([0.0, 1.5, -2.5]), W([0.0, 1.5, -2.5]), 44) }], inicio, fim);
  }
  return { root, atualizar, planos, ancoras: { centro: () => v3(0, 2, 0) }, lugares: { principal: { pos: [0, 0, 0], rotY: 0 } }, exposicao: 1.0,
    estilo: { dof: { foco: 8.0, abertura: 0.005, max: 0.012 }, quente: 0.45 } };
}
