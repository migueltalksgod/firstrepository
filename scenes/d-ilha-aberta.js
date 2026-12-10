// en22 (prévia de estilo): o Miguel na ilha pergunta "Pai… a minha mãe tá doente porque tem pouca fé?"
// Mesmo cenário da conversa, com o estilo novo: fundo desfocado (profundidade de campo) e luz mais quente.
import { construir as ilha } from "./ilha-flutuante.js";
import { planosProporcionais, plano } from "../engine/lib/cenario.js";
export const perfil = { id: "d-ilha-aberta", nome: "Ilha: vista aberta", tipo: "acao" };
export function sons() { return []; }
export function expressoes() { return [{ t: 0, expr: "preocupacao" }]; }
export function construir(THREE, kit) {
  const I = ilha(THREE, kit, { semLivros: true, redonda: true });
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
  return {
    ...I,
    atualizar(t) { I.atualizar(t); return { miguel: { pos: v3(0, 0.62, -0.42), rot: [0, -0.15, 0], olhar: { yaw: -0.25, pitch: 0.45 } } }; },
    planos(m, fim, inicio) {
      return planosProporcionais([{ de: 0, fn: plano(THREE, [-7.5, 5.5, 13.5], [-7.0, 5.3, 12.8], [0, 1.0, -0.4], [0, 1.0, -0.4], 46) }], inicio, fim);
    },
    estilo: { dof: { foco: 15, abertura: 0.002, max: 0.006 }, quente: 0.35 },
  };
}
