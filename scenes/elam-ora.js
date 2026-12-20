// ELAM 07 "A mão no escuro": a mãe desliga, deita no escuro, ora e estende a mão; a porta abre, o Elam entra e segura a mão
// dela; a luz de Deus envolve as duas mãos (quarto da mãe, modo "ora"; marcos: desliga2, deita, reza, pede, abre, mao, luz)
import { quartoMae } from "./_elam-casa.js";
export const perfil = { id: "elam-ora", nome: "A mãe ora no escuro; a mão do Elam; a luz de Deus", tipo: "acao" };
export function sons(m, c) {
  const l = [];
  if (m.abre != null) l.push({ som: "porta", t: m.abre, vol: 0.4 }, { som: "passos", t: m.abre + 0.4, vol: 0.35 });
  if (m.luz != null) l.push({ som: "brilho", t: m.luz + 0.1, vol: 0.18 });
  return l;
}
export function expressoes(m, c) { return [{ t: 0, expr: "tristeza" }, { t: (m.mao ?? c.inicio) + 0.4, expr: "comovido" }]; }
export function construir(THREE, kit) { return quartoMae(THREE, kit, "ora"); }
