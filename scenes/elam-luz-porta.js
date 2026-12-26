// ELAM 19: A luz acesa no quarto da mãe
import { elam19 } from "./_elam19.js";
export const perfil = { id: "elam-luz-porta", nome: "A luz acesa no quarto da mãe", tipo: "acao" };
export function sons(m, c) { return c ? [] : []; }
export function expressoes(m, c) { return [{ t: 0, expr: "neutro" }]; }
export function construir(THREE, kit) { return elam19(THREE, kit, "luz"); }
