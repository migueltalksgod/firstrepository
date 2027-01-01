// ELAM 21: O cego: pede (scenes/_elam21.js)
import { cego } from "./_elam21.js";
export const perfil = { id: "elam21-cego-pede", nome: "O cego: pede", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return cego(THREE, kit, "pede"); }
