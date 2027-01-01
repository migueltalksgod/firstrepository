// ELAM 21: O navio de Paulo na tempestade: marinheiros desesperados (scenes/_elam21.js)
import { paulo } from "./_elam21.js";
export const perfil = { id: "elam21-paulo", nome: "O navio de Paulo na tempestade: marinheiros desesperados", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return paulo(THREE, kit, "navio"); }
