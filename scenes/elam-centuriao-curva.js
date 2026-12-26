// ELAM 18 (v3): Centurião: curva
import { centuriao } from "./_elam18.js";
export const perfil = { id: "elam-centuriao-curva", nome: "Centurião: curva", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "sorriso" }]; }
export function construir(THREE, kit) { return centuriao(THREE, kit, "curva"); }
