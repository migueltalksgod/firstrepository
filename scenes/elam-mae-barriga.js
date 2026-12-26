// ELAM 18 (v3): A mãe grávida
import { maeBarriga } from "./_elam18.js";
export const perfil = { id: "elam-mae-barriga", nome: "A mãe grávida", tipo: "acao" };
export function sons(m, c) { return []; }
export function expressoes() { return [{ t: 0, expr: "sorriso" }]; }
export function construir(THREE, kit) { return maeBarriga(THREE, kit); }
