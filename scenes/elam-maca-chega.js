// ELAM 19: A maca levada até Jesus
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-maca-chega", nome: "A maca levada até Jesus", tipo: "acao", biblica: true };
export function sons(m, c) { return c ? [] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "maca"); }
