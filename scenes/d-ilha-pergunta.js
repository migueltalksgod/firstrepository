// en22 (prévia de estilo): o Miguel na ilha pergunta "Pai… a minha mãe tá doente porque tem pouca fé?"
// Mesmo cenário da conversa, com o estilo novo: fundo desfocado (profundidade de campo) e luz mais quente.
import { construir as ilha } from "./ilha-flutuante.js";
import { planosProporcionais, plano } from "../engine/lib/cenario.js";
export const perfil = { id: "d-ilha-pergunta", nome: "Ilha: a pergunta", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "preocupacao" }]; }
export function construir(THREE, kit) {
  const I = ilha(THREE, kit, { semLivros: true, redonda: true });
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  return {
    ...I,
    atualizar(t) { I.atualizar(t); return { miguel: { pos: v3(0, 0.62, -0.42), rot: [0, -0.15, 0], olhar: { yaw: -0.25, pitch: 0.45 } } }; },
    planos(m, fim, inicio) {
      return planosProporcionais([{ de: 0, fn: plano(THREE, [-4.6, 2.5, 6.2], [-4.2, 2.4, 5.6], [0, 1.6, -0.4], [0, 1.6, -0.4], 44) }], inicio, fim);
    },
    estilo: { dof: { foco: 7.2, abertura: 0.006, max: 0.014 }, quente: 0.35 },
  };
}
