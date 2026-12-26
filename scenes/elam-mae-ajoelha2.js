// ELAM 19: A mãe orando (perto)
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-mae-ajoelha2", nome: "A mãe orando (perto)", tipo: "acao" };
export function sons(m, c) { return c ? [] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "mae2"); }
