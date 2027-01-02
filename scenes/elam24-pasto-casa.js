// ELAM 24: Volta pra casa feliz ao amanhecer (scenes/_elam24.js)
import { pasto } from "./_elam24.js";
export const perfil = { id: "elam24-pasto-casa", nome: "Volta pra casa feliz ao amanhecer", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return pasto(THREE, kit, "casa"); }
