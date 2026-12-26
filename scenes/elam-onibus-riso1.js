// ELAM 15 (v8): 1º dia: o Theo vem e senta do lado
import { onibus } from "./_elam15.js";
export const perfil = { id: "elam-onibus-riso1", nome: "1º dia: o Theo vem e senta do lado", tipo: "acao" };
export function sons() { return []; }
export function expressoes(marcos, c0) { return [{ t: 0, expr: "sorriso" }]; }
export function construir(THREE, kit) { return onibus(THREE, kit, "riso1"); }
