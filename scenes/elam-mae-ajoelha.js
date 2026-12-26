// ELAM 19: A mãe de joelhos orando
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-mae-ajoelha", nome: "A mãe de joelhos orando", tipo: "acao" };
export function sons(m, c) { return c ? [] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "mae"); }
