// ELAM 19: Pedindo perdão de joelhos
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-ora-cinco", nome: "Pedindo perdão de joelhos", tipo: "acao" };
export function sons(m, c) { return c ? [] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "el_triste_rosto" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "ora"); }
