// ELAM 07 "A mão no escuro": A mãe desliga, ora e olha pra porta (quarto da mãe, modo "desliga"; marcos: desliga, reza1, olhaporta)
import { quartoMae } from "./_elam-casa.js";
export const perfil = { id: "elam-telefone2", nome: "A mãe desliga, ora e olha pra porta", tipo: "acao" };
export function sons(m, c) { return [{ som: "telefone", t: (m.desliga ?? c.inicio + 0.5) + 0.3, vol: 0.5 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return quartoMae(THREE, kit, "desliga"); }
