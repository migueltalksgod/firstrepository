// ELAM 19: O abraço da mãe
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-abraco", nome: "O abraço da mãe", tipo: "acao" };
export function sons(m, c) { return c ? [] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "el_triste_rosto" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "abraco"); }
