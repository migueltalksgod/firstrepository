// ELAM 24: De noite, com a lanterna, procurando a perdida (scenes/_elam24.js)
import { pasto } from "./_elam24.js";
export const perfil = { id: "elam24-pasto-busca", nome: "De noite, com a lanterna, procurando a perdida", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return pasto(THREE, kit, "busca"); }
