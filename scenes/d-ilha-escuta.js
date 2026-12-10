// en22 (prévia de estilo): o Miguel ouve "O que a sua mãe tem não é pecado… tem nome: depressão."
import { construir as ilha } from "./ilha-flutuante.js";
import { planosProporcionais, plano } from "../engine/lib/cenario.js";
export const perfil = { id: "d-ilha-escuta", nome: "Ilha: o Miguel ouve", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "tristeza" }]; }
export function construir(THREE, kit) {
  const I = ilha(THREE, kit, { semLivros: true, redonda: true });
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  return {
    ...I,
    atualizar(t) { I.atualizar(t); return { miguel: { pos: v3(0, 0.62, -0.42), rot: [0, -0.35, 0], olhar: { yaw: -0.15, pitch: -0.15 } } }; },
    planos(m, fim, inicio) {
      return planosProporcionais([{ de: 0, fn: plano(THREE, [-5.4, 3.4, 3.6], [-5.0, 3.3, 3.2], [0, 1.7, -0.4], [0, 1.7, -0.4], 42) }], inicio, fim);
    },
    estilo: { dof: { foco: 6.6, abertura: 0.006, max: 0.014 }, quente: 0.35 },
  };
}
