// ELAM 07 "A mão no escuro": O Elam segura a mão da mãe (quarto da mãe em scenes/_elam-casa.js, modo "mao")
import { quartoMae } from "./_elam-casa.js";
export const perfil = { id: "elam-mao", nome: "O Elam segura a mão da mãe", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "tristeza" }]; }
export function construir(THREE, kit) { return quartoMae(THREE, kit, "mao"); }
