// ELAM 18 (v3): Centurião: chega
import { centuriao } from "./_elam18.js";
export const perfil = { id: "elam-centuriao-chega", nome: "Centurião: chega", tipo: "acao", biblica: true };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "sorriso" }]; }
export function construir(THREE, kit) { return centuriao(THREE, kit, "chega"); }
