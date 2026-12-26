// ELAM 19: A mãe levanta e apaga o abajur
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-mae-levanta", nome: "A mãe levanta e apaga o abajur", tipo: "acao" };
export function sons(m, c) { return c ? [] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "maeLevanta"); }
