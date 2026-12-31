// ELAM 21: Jesus passa as mãos nos olhos do cego (scenes/_elam21.js)
import { cego } from "./_elam21.js";
export const perfil = { id: "elam21-cego-cura", nome: "Jesus passa as mãos nos olhos do cego", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return cego(THREE, kit, "cura"); }
