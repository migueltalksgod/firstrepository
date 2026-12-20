// ELAM 07 "A mão no escuro": A mãe desliga e olha pra porta (quarto da mãe em scenes/_elam-casa.js, modo "desliga")
import { quartoMae } from "./_elam-casa.js";
export const perfil = { id: "elam-telefone2", nome: "A mãe desliga e olha pra porta", tipo: "acao" };
export function sons(m, c) { return [{ som: "telefone", t: c.inicio + (c.fim - c.inicio) * 0.12, vol: 0.5 }]; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return quartoMae(THREE, kit, "desliga"); }
