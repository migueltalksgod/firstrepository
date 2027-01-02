// ELAM 24: Chega em casa e a ovelha volta pro rebanho (scenes/_elam24.js)
import { pasto } from "./_elam24.js";
export const perfil = { id: "elam24-pasto-chega", nome: "Chega em casa e a ovelha volta pro rebanho", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return pasto(THREE, kit, "chega"); }
